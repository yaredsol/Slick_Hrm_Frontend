import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/rtgsActions";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  notification,
  Dropdown,
  Modal,
  Tag,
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
import CreateRTGS from "../Create";
import Recovery from "../Recovery";
import DetailRTGS from "../Detail";
import type { MenuProps } from "antd";
import { RTGS } from "../../../state/actions/actionRtgs";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface RTGSEntity extends RTGS {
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

interface RTGSProps {
  entities: Record<string, RTGS>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllRTGS: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  Delete: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteRTGS: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const RTGSView: React.FC<RTGSProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllRTGS,
  Delete,
  multiSoftDeleteRTGS,
}) => {
  const navigate = useNavigate();
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedRTGS, setSelectedRTGS] = useState<RTGSEntity | null>(null);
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
    .filter((rtgs) => {
      if (!searchQuery) return true;
      return (
        rtgs.fromCompanyAccountName
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        rtgs.toCompanyAccountName
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        rtgs.amount.toString().includes(searchQuery) ||
        (rtgs.status === true
          ? "approved"
          : rtgs.status === false
          ? "rejected"
          : "pending"
        ).includes(searchQuery.toLowerCase())
      );
    });

  const refreshData = () => {
    fetchAllRTGS(onFetchAllSuccess, onFetchAllError, request);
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
    doc.text("RTGS List", 14, 15);
    const headers = [["From Account", "To Account", "Amount", "Status"]];
    const data = dataSource.map((item) => [
      item.fromCompanyAccountName || "",
      item.toCompanyAccountName || "",
      `${item.amount?.toLocaleString()}`,
      item.status === true
        ? "Approved"
        : item.status === false
        ? "Rejected"
        : "Pending",
    ]);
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
        3: { cellWidth: "auto" },
      },
    });
    doc.save("rtgs-list.pdf");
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
      .status-Approved { color: green; font-weight: bold; }
      .status-Rejected { color: red; font-weight: bold; }
      .status-Pending { color: orange; font-weight: bold; }
    </style>
  `;
    const currentData = dataSource.map((item) => [
      item.fromCompanyAccountName || "",
      item.toCompanyAccountName || "",
      `${item.amount?.toLocaleString()}`,
      item.status === true
        ? "Approved"
        : item.status === false
        ? "Rejected"
        : "Pending",
    ]);
    const printContent = `
    <html>
      <head>
        <title>RTGS List</title>
        ${printStyles}
      </head>
      <body>
        <h1>RTGS List</h1>
        <table>
          <thead>
            <tr>
              <th>From Account</th>
              <th>To Account</th>
              <th>Amount</th>
              <th>Status</th>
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
                <td class="status-${row[3]}">${row[3].toUpperCase()}</td>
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
    fromCompanyAccount: item.fromCompanyAccountName,
    toCompanyAccount: item.toCompanyAccountName,
    amount: item.amount,
    status:
      item.status === true
        ? "Approved"
        : item.status === false
        ? "Rejected"
        : "Pending",
    daysUntilHardDelete: item.daysUntilHardDelete,
  }));

  const csvHeaders = [
    { label: "From Company Account", key: "fromCompanyAccount" },
    { label: "To Company Account", key: "toCompanyAccount" },
    { label: "Amount", key: "amount" },
    { label: "Status", key: "status" },
    { label: "Days Until Hard Delete", key: "daysUntilHardDelete" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
  };

  const DeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Success Alert: RTGS is successfully Deleted!",
      type: "success",
    });
  };

  const DeleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete RTGS",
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
    multiSoftDeleteRTGS(selectedRowKeys, DeleteSuccess, DeleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this RTGS?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected RTGS?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch RTGS",
      type: "error",
    });
  };

  const columns = [
    {
      title: "From Company Account",
      dataIndex: "fromCompanyAccountName",
      key: "fromCompanyAccountName",
      sorter: (a: RTGSEntity, b: RTGSEntity) =>
        (a.fromCompanyAccountName || "").localeCompare(
          b.fromCompanyAccountName || ""
        ),
    },
    {
      title: "To Company Account",
      dataIndex: "toCompanyAccountName",
      key: "toCompanyAccountName",
      sorter: (a: RTGSEntity, b: RTGSEntity) =>
        (a.toCompanyAccountName || "").localeCompare(
          b.toCompanyAccountName || ""
        ),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount: number) => `${amount?.toLocaleString()}`,
      sorter: (a: RTGSEntity, b: RTGSEntity) =>
        (a.amount || 0) - (b.amount || 0),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: boolean | null) => {
        let color = "orange";
        let text = "Pending";

        if (status === true) {
          color = "green";
          text = "Approved";
        } else if (status === false) {
          color = "red";
          text = "Rejected";
        }

        return <Tag color={color}>{text.toUpperCase()}</Tag>;
      },
      sorter: (a: RTGSEntity, b: RTGSEntity) => {
        const statusA = a.status === true ? 2 : a.status === false ? 1 : 0;
        const statusB = b.status === true ? 2 : b.status === false ? 1 : 0;
        return statusA - statusB;
      },
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: RTGSEntity) => (
        <Space size="middle">
          {record.status == null && (
            <Tooltip title="Edit">
              <Button
                type="text"
                icon={<EditOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedRTGS(record);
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
                setSelectedRTGS(record);
                setViewMode("detail");
              }}
            />
          </Tooltip>
          {record.status == null && (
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

  // Dynamic breadcrumb based on view mode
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
        title: "RTGS",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New RTGS",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit RTGS`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `RTGS Details`,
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
      <Breadcrumb items={getBreadcrumbItems()} style={{ cursor: "pointer" }} />
      {contextHolder}

      <CSVLink
        ref={csvLinkRef}
        data={csvData}
        headers={csvHeaders}
        filename="rtgs-list.csv"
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
        title={
          <div>
            <div
              style={{
                fontSize: "16px",
                fontWeight: "bold",
                marginBottom: "8px",
              }}
            >
              RTGS TRANSFER
            </div>
          </div>
        }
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
                  setSelectedRTGS(null);
                  setViewMode("new");
                }}
              >
                Create RTGS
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
              placeholder="Search by account names, amount, or status"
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
                    `${range[0]}-${range[1]} of ${total} RTGS transactions`,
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
                locale={{ emptyText: "No RTGS transactions found" }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateRTGS
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "RTGS created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedRTGS && (
          <CreateRTGS
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedRTGS={selectedRTGS}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "RTGS updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedRTGS && (
          <DetailRTGS
            closeedit={() => setViewMode("list")}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "RTGS updated successfully!",
                type: "success",
              });
            }}
            selectedRTGS={selectedRTGS}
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
  entities: state.RTGS_REDUCER.entities,
  activeIds: state.RTGS_REDUCER.activeIds,
  loading: state.RTGS_REDUCER.loading,
  totalCount: state.RTGS_REDUCER.totalCount,
  trashCount: state.RTGS_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllRTGS: actionCreators.fetchAllRTGS,
  Delete: actionCreators.deleteRTGS,
  multiSoftDeleteRTGS: actionCreators.multiSoftDeleteRTGS,
  fetchCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(RTGSView);
