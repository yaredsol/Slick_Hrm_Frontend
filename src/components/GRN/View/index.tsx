import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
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
  HomeOutlined,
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
  companyName: string;
  branchName: string;
  transportInvoiceNo: string;
  grnNumber: string;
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
  entities: Record<string, GRNItem>;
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
  const navigate = useNavigate();

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((grn) => {
      if (!searchQuery) return true;
      return (
        grn.companyName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        grn.branchName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        grn.transportInvoiceNo
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        grn.grnNumber?.toLowerCase().includes(searchQuery.toLowerCase())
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
    const headers = [
      ["Company Name", "Branch Name", "Transport Invoice No", "GRN Number"],
    ];
    const data = dataSource.map((item) => [
      item.companyName,
      item.branchName,
      item.transportInvoiceNo,
      item.grnNumber,
    ]);
    autoTable(doc, { head: headers, body: data, startY: 25, theme: "grid" });
    doc.save("grn-list.pdf");
  };

  const handleExportCsv = () => csvLinkRef.current?.link.click();

  const handlePrint = () => {
    const printContent = `
      <html>
        <head><title>GRN List</title></head>
        <body>
          <h1>GRN List</h1>
          <table border="1" style="border-collapse: collapse; width: 100%;">
            <thead>
              <tr>
                <th>Company Name</th>
                <th>Branch Name</th>
                <th>Transport Invoice No</th>
                <th>GRN Number</th>
              </tr>
            </thead>
            <tbody>
              ${dataSource
                .map(
                  (item) => `<tr>
                <td>${item.companyName}</td>
                <td>${item.branchName}</td>
                <td>${item.transportInvoiceNo}</td>
                <td>${item.grnNumber}</td>
              </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </body>
      </html>`;
    const w = window.open("", "_blank");
    w?.document.write(printContent);
    w?.document.close();
    w?.focus();
    w?.print();
  };

  const csvData = dataSource.map((item) => ({
    companyName: item.companyName,
    branchName: item.branchName,
    transportInvoiceNo: item.transportInvoiceNo,
    grnNumber: item.grnNumber,
  }));

  const csvHeaders = [
    { label: "Company Name", key: "companyName" },
    { label: "Branch Name", key: "branchName" },
    { label: "Transport Invoice No", key: "transportInvoiceNo" },
    { label: "GRN Number", key: "grnNumber" },
  ];

  const onSearch = (query: string) => setSearchQuery(query);

  const DeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "GRN deleted successfully!",
      type: "success",
    });
  };

  const DeleteError = (action: any) =>
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete GRN",
      type: "error",
    });

  const onDelete = (id: string) => {
    setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
    Delete(id, DeleteSuccess, DeleteError);
  };

  const onBulkDelete = () => {
    if (!selectedRowKeys.length) return;
    setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
    multiSoftDeleteGRNs(selectedRowKeys, DeleteSuccess, DeleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this GRN?",
      subTitle: "Data will be in trash for 45 days.",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (!selectedRowKeys.length) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected GRNs?`,
      subTitle: "Data will be in trash for 45 days.",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};
  const onFetchAllError = (error: any) =>
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch GRNs",
      type: "error",
    });

  const columns = [
    {
      title: "Company Name",
      dataIndex: "companyName",
      key: "companyName",
      sorter: (a: GRNItem, b: GRNItem) =>
        a.companyName.localeCompare(b.companyName),
    },
    {
      title: "Branch Name",
      dataIndex: "branchName",
      key: "branchName",
      sorter: (a: GRNItem, b: GRNItem) =>
        a.branchName.localeCompare(b.branchName),
    },
    {
      title: "Transport Invoice No",
      dataIndex: "transportInvoiceNo",
      key: "transportInvoiceNo",
      sorter: (a: GRNItem, b: GRNItem) =>
        a.transportInvoiceNo.localeCompare(b.transportInvoiceNo),
    },
    {
      title: "GRN Number",
      dataIndex: "grnNumber",
      key: "grnNumber",
      sorter: (a: GRNItem, b: GRNItem) =>
        a.grnNumber.localeCompare(b.grnNumber),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: GRNItem) => (
        <Space size="middle">
          {record.status == null && (
            <Tooltip title="Edit">
              <Button
                type="text"
                icon={<EditOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedGRN(record);
                  setViewMode("edit");
                }}
              />
            </Tooltip>
          )}
          <Tooltip title="Detail">
            <Button
              type="text"
              icon={<InfoCircleOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedGRN(record);
                setViewMode("detail");
              }}
            />
          </Tooltip>
          {(record.status === false || record.status == null) && (
            <Tooltip title="Delete">
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  showDeleteConfirm(record.id);
                }}
              />
            </Tooltip>
          )}
        </Space>
      ),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: (keys: React.Key[]) => {
      // Filter out any keys that belong to rows with status === true
      const validKeys = keys.filter((key) => {
        const item = dataSource.find((item) => item.id === key);
        return item?.status !== true;
      });
      setSelectedRowKeys(validKeys.map(String));
    },
    getCheckboxProps: (record: GRNItem) => ({
      disabled: record.status === true, // Disable checkbox if status is true
    }),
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

  const getBreadcrumbItems = () => {
    const baseItems = [
      {
        title: (
          <>
            <HomeOutlined />
            <span>Home</span>
          </>
        ),
        onClick: () => navigate("/dashboard"),
      },
      {
        title: "Car GRN",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New GRN",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit GRN`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `GRN Details`,
          },
        ];
      case "recover":
        return [
          ...baseItems,
          {
            title: "Trash Recovery",
          },
        ];
      default:
        return baseItems;
    }
  };

  return (
    <div className="appcontainer">
      {contextHolder}
      <Breadcrumb
        items={getBreadcrumbItems() as any}
        style={{ cursor: "pointer" }}
      />
      <CSVLink
        ref={csvLinkRef}
        data={csvData}
        headers={csvHeaders}
        filename="grn-list.csv"
        style={{ display: "none" }}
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
        title="Car GRNs"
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
                onClick={() => setViewMode("recover")}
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
              placeholder="Search by company, branch, invoice or GRN number"
              prefix={<SearchOutlined />}
              onChange={(e) => onSearch(e.target.value)}
              style={{ marginBottom: 16, width: 400 }}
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
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "GRN updated successfully!",
                type: "success",
              });
            }}
            selectedGRN={selectedGRN}
          />
        )}
        {viewMode === "recover" && (
          <GRNRecovery
            closeedit={() => setViewMode("list")}
            viewMode="recover"
            onSuccess={() => refreshData()}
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
