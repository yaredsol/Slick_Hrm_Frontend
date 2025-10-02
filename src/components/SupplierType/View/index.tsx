import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/supplierTypeActions";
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
import CreateSupplierType from "../Create";
import Recovery from "../Recovery";
import DetailSupplierType from "../Detail";
import type { MenuProps } from "antd";
import { SUPPLIERTYPE } from "../../../state/actions/actionSupplierType";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";
interface SupplierType extends SUPPLIERTYPE {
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

interface SupplierTypeProps {
  entities: Record<string, SUPPLIERTYPE>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllSupplierTypes: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  Delete: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteSuplierTypes: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const Campus: React.FC<SupplierTypeProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllSupplierTypes,
  Delete,
  multiSoftDeleteSuplierTypes,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedSupplierType, setSelectedSupplierType] =
    useState<SupplierType | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 10,
    filters: [],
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
    .filter((SupplierType) => {
      if (!searchQuery) return true;
      return SupplierType.typeName
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    });

  const refreshData = () => {
    fetchAllSupplierTypes(onFetchAllSuccess, onFetchAllError, request);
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
    doc.text("Supplier Types List", 14, 15);
    const headers = [["Type Name"]];
    const data = dataSource.map((item) => [item.typeName]);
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
      },
    });
    doc.save("suppliertype-list.pdf");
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
    const currentData = dataSource.map((item) => [item.typeName]);
    const printContent = `
    <html>
      <head>
        <title>Supplier Type List</title>
        ${printStyles}
      </head>
      <body>
        <h1>Supplier Type List</h1>
        <table>
          <thead>
            <tr>
              <th>Type Name</th>
            </tr>
          </thead>
          <tbody>
            ${currentData
              .map(
                (row) => `
              <tr>
                <td>${row[0]}</td>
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
        document.body.removeChild(iframe);
      }, 300);
    };
    document.body.appendChild(iframe);
    iframe.contentDocument?.open();
    iframe.contentDocument?.write(printContent);
    iframe.contentDocument?.close();
  };

  const csvData = dataSource.map((item) => ({
    typeName: item.typeName,
  }));

  const csvHeaders = [{ label: "Type Name", key: "typeName" }];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setRequest((prev) => ({
      ...prev,
      pageNumber: 1,
    }));
  };

  const DeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Success Alert: SUpplier Type is successfully Deleted!",
      type: "success",
    });
  };

  const DeleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete Supplier Type",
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
    multiSoftDeleteSuplierTypes(selectedRowKeys, DeleteSuccess, DeleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this supplier Type?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected supplier Type?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch Supplier Types",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Supplier Type",
      dataIndex: "typeName",
      key: "typeName",
      sorter: (a: SupplierType, b: SupplierType) =>
        a.typeName.localeCompare(b.typeName),
    },

    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: SupplierType) => (
       <Space size="middle">
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedSupplierType(record);
                setViewMode("edit");
              }}
            />
          </Tooltip>
          
          <Tooltip title="Detail">
            <Button
              type="text"
              icon={<InfoCircleOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedSupplierType(record);
                setViewMode("detail");
              }}
            />
          </Tooltip>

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
        title: "Supplier Type",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New Supplier Type",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit Supplier Type`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `Supplier Type Details`,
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
        style={{ cursor: 'pointer' }}
      />
      <CSVLink
        ref={csvLinkRef}
        data={csvData}
        headers={csvHeaders}
        filename="campuses-list.csv"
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
        title="Campuses"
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
                  setSelectedSupplierType(null);
                  setViewMode("new");
                }}
              >
                Create Campus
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
              placeholder="Search by Type Name"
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
                    `${range[0]}-${range[1]} of ${total} campuses`,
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
                locale={{ emptyText: "No campuses found" }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateSupplierType
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Campus created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedSupplierType && (
          <CreateSupplierType
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedSupplierType={selectedSupplierType}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Supplier Type updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedSupplierType && (
          <DetailSupplierType
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedSupplierType={selectedSupplierType}
          />
        )}
        {viewMode === "recover" && (
          <Recovery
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
  entities: state.SUPPLIERTYPE_REDUCER.entities,
  activeIds: state.SUPPLIERTYPE_REDUCER.activeIds,
  loading: state.SUPPLIERTYPE_REDUCER.loading,
  totalCount: state.SUPPLIERTYPE_REDUCER.totalCount,
  trashCount: state.SUPPLIERTYPE_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllSupplierTypes: actionCreators.fetchAllSupplierTypes,
  Delete: actionCreators.deleteSupplierType,
  multiHardDeleteSupplierTypes: actionCreators.multiHardDeleteSupplierTypes,
  fetchCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(Campus);
