import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/grnActions";
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  notification,
  Dropdown,
  Modal,
} from "antd";
import {
  CloseCircleOutlined,
  SearchOutlined,
  DownOutlined,
  FilePdfOutlined,
  FileExcelOutlined,
  PlusOutlined,
  EditOutlined,
  InfoCircleOutlined,
  DeleteOutlined,
  PrinterOutlined,
  RestOutlined,
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import CreateGRN from "../Create";
import GRNRecovery from "../Recovery";
import DetailGRN from "../Detail";
import type { MenuProps } from "antd";
import { GRN } from "../../../state/actions/actionGRN";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface GRNItem extends GRN {
  id: string;
}

interface NotifyState {
  isOpen: boolean;
  message: string;
  type: "success" | "error" | "info" | "warning";
}

interface ConfirmDialog {
  isOpen: boolean;
  title: string;
  subTitle: string;
  onConfirm?: () => void;
}

interface GRNProps {
  entities: Record<string, GRN>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllGRNs: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  Delete: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteGRNs: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const GRNView: React.FC<GRNProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllGRNs,
  Delete,
  multiSoftDeleteGRNs,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedGRN, setSelectedGRN] = useState<GRNItem | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 10,
  });
  const [notify, setNotify] = useState<NotifyState>({
    isOpen: false,
    message: "",
    type: "info",
  });
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialog>({
    isOpen: false,
    title: "",
    subTitle: "",
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [api, contextHolder] = notification.useNotification();
  const csvLinkRef = useRef<any>(null);

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((grn) => {
      if (!searchQuery) return true;
      return (
        grn.carId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        grn.motorNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        grn.chancyNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        grn.modelNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        grn.approvedBy.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });

  const refreshData = () => {
    fetchAllGRNs(onFetchAllSuccess, onFetchAllError, request);
    fetchCount(
      () => {},
      (error) => {
        setNotify({
          isOpen: true,
          message: error || "Failed to fetch trash count",
          type: "error",
        });
      }
    );
  };

  useEffect(() => {
    refreshData();
  }, [request, fetchCount]);

  useEffect(() => {
    if (notify.isOpen) {
      api[notify.type]({
        message: notify.message,
        placement: "topRight",
        duration: 4.5,
      });
      setNotify((prev) => ({ ...prev, isOpen: false }));
    }
  }, [notify, api]);

  const handleExportPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("GRN List", 14, 15);
    const headers = [["Car ID", "Motor No", "Approved By"]];
    const data = dataSource.map((item) => [item.carId, item.motorNo, item.approvedBy]);
    autoTable(doc, {
      head: headers,
      body: data,
      startY: 25,
      theme: "grid",
      headStyles: {
        fillColor: [22, 160, 133],
        textColor: 255,
        fontStyle: "bold",
      },
      styles: {
        fontSize: 10,
        cellPadding: 3,
        overflow: "linebreak",
      },
      columnStyles: {
        0: { cellWidth: "auto" },
        1: { cellWidth: "auto" },
        2: { cellWidth: "auto" },
      },
    });
    doc.save("grn-list.pdf");
  };

  const handleExportCsv = () => {
    if (csvLinkRef.current) {
      csvLinkRef.current.link.click();
    }
  };

  const handlePrint = () => {
    const printStyles = `
    <style>
      @page { size: auto; margin: 5mm; }
      body { margin: 0; padding: 20px; }
      h1 { text-align: center; margin-bottom: 20px; }
      table { width: 100%; border-collapse: collapse; }
      th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
      th { background-color: #f2f2f2; font-weight: bold; }
      .no-print { display: none; }
    </style>
  `;
    const currentData = dataSource.map((item) => [
      item.carId,
      item.motorNo,
      item.approvedBy,
    ]);
    const printContent = `
    <html>
      <head>
        <title>GRN List</title>
        ${printStyles}
      </head>
      <body>
        <h1>GRN List</h1>
        <table>
          <thead>
            <tr>
              <th>Car ID</th>
              <th>Motor No</th>
              <th>Approved By</th>
            </tr>
          </thead>
          <tbody>
            ${currentData
              .map(
                (row) => `
              <tr>
                <td>${row[0]}</td>
                <td>${row[1]}</td>
                <td>${row[2]}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </body>
    </html>
  `;
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    iframe.onload = () => {
      setTimeout(() => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        if (document.body.contains(iframe)) {
          document.body.removeChild(iframe);
        }
      }, 300);
    };
    document.body.appendChild(iframe);
    iframe.contentDocument?.open();
    iframe.contentDocument?.write(printContent);
    iframe.contentDocument?.close();
  };

  const csvData = dataSource.map((item) => ({
    carId: item.carId,
    motorNo: item.motorNo,
    chancyNo: item.chancyNo,
    modelNo: item.modelNo,
    approvedBy: item.approvedBy,
  }));

  const csvHeaders = [
    { label: "Car ID", key: "carId" },
    { label: "Motor No", key: "motorNo" },
    { label: "Chancy No", key: "chancyNo" },
    { label: "Model No", key: "modelNo" },
    { label: "Approved By", key: "approvedBy" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
  };

  const DeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Success Alert: GRN is successfully Deleted!",
      type: "success",
    });
  };

  const DeleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete GRN",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    Delete(id, DeleteSuccess, DeleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeleteGRNs(selectedRowKeys, DeleteSuccess, DeleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this GRN?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected GRNs?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch GRNs",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Car ID",
      dataIndex: "carId",
      key: "carId",
      sorter: (a: GRNItem, b: GRNItem) => a.carId.localeCompare(b.carId),
    },
    {
      title: "Motor No",
      dataIndex: "motorNo",
      key: "motorNo",
      sorter: (a: GRNItem, b: GRNItem) => a.motorNo.localeCompare(b.motorNo),
    },
    // {
    //   title: "Approved By",
    //   dataIndex: "approvedBy",
    //   key: "approvedBy",
    //   sorter: (a: GRNItem, b: GRNItem) => a.approvedBy.localeCompare(b.approvedBy),
    // },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: GRNItem) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedGRN(record);
              setViewMode("edit");
            }}
          />
          <Button
            type="text"
            icon={<InfoCircleOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedGRN(record);
              setViewMode("detail");
            }}
          />
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              showDeleteConfirm(record.id);
            }}
          />
        </Space>
      ),
    },
  ];

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys.map(String));
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  const exportMenuItems: MenuProps["items"] = [
    {
      key: "pdf",
      label: "Export as PDF",
      icon: <FilePdfOutlined />,
      onClick: handleExportPdf,
    },
    {
      key: "csv",
      label: "Export as CSV",
      icon: <FileExcelOutlined />,
      onClick: handleExportCsv,
    },
    {
      key: "print",
      label: "Print",
      icon: <PrinterOutlined />,
      onClick: handlePrint,
    },
  ];

  return (
    <div className="appcontainer">
      {contextHolder}

      <CSVLink
        ref={csvLinkRef}
        data={csvData}
        headers={csvHeaders}
        filename="grn-list.csv"
        className="hidden-csv-link"
        style={{ display: "none" }}
        target="_blank"
      />

      <Modal
        title={confirmDialog.title}
        open={confirmDialog.isOpen}
        onOk={confirmDialog.onConfirm}
        onCancel={() =>
          setConfirmDialog({ isOpen: false, title: "", subTitle: "" })
        }
        okText="Yes, delete it"
        okType="danger"
        cancelText="No, cancel"
      >
        <p>{confirmDialog.subTitle}</p>
      </Modal>

      <Card
        title="GRNs"
        extra={
          viewMode !== "list" ? (
            <Button
              type="text"
              icon={<CloseCircleOutlined />}
              onClick={() => setViewMode("list")}
            />
          ) : (
            <Space>
              <Dropdown menu={{ items: exportMenuItems }} trigger={["click"]}>
                <Button>
                  Export <DownOutlined />
                </Button>
              </Dropdown>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => {
                  setSelectedGRN(null);
                  setViewMode("new");
                }}
              >
                Create GRN
              </Button>
              {selectedRowKeys.length > 0 && (
                <Button type="primary" danger onClick={showBulkDeleteConfirm}>
                  Delete Selected ({selectedRowKeys.length})
                </Button>
              )}
              <Button
                type="primary"
                icon={<RestOutlined />}
                onClick={() => {
                  setViewMode("recover");
                }}
              >
                Trash({trashCount ?? 0})
              </Button>
            </Space>
          )
        }
      >
        {viewMode === "list" && (
          <>
            <Input
              placeholder="Search by car ID, motor no, or approved by"
              prefix={<SearchOutlined />}
              onChange={(e) => onSearch(e.target.value)}
              style={{ marginBottom: 16, width: 300 }}
              allowClear
            />
            <div ref={tableRef}>
              <Table
                loading={loading}
                rowKey="id"
                size="small"
                dataSource={dataSource}
                columns={columns}
                pagination={{
                  current: pageNumber,
                  pageSize: pageSize,
                  total: totalCount,
                  showTotal: (total, range) =>
                    `${range[0]}-${range[1]} of ${total} GRNs`,
                  onChange: (page, size) => {
                    setPageNumber(page);
                    setPageSize(size);
                    setRequest((prev) => ({
                      ...prev,
                      pageNumber: page,
                      pageSize: size,
                    }));
                  },
                  showSizeChanger: true,
                  pageSizeOptions: ["10", "20", "50", "100"],
                }}
                rowSelection={rowSelection}
                locale={{ emptyText: "No GRNs found" }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateGRN
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "GRN created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedGRN && (
          <CreateGRN
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedGRN={selectedGRN}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "GRN updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedGRN && (
          <DetailGRN
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedGRN={selectedGRN}
          />
        )}
        {viewMode === "recover" && (
          <GRNRecovery
            closeedit={() => setViewMode("list")}
            viewMode="recover"
            onSuccess={() => {
              refreshData();
            }}
          />
        )}
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  entities: state.GRN_REDUCER.entities,
  activeIds: state.GRN_REDUCER.activeIds,
  loading: state.GRN_REDUCER.loading,
  totalCount: state.GRN_REDUCER.totalCount,
  trashCount: state.GRN_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllGRNs: actionCreators.fetchAllGRNs,
  Delete: actionCreators.deleteGRN,
  multiSoftDeleteGRNs: actionCreators.multiSoftDeleteGRNs,
  fetchCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(GRNView);