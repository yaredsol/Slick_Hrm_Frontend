import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb, Tag } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/paymentrequestActions";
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
import CreatePaymentRequest from "../Create";
import EditPaymentRequest from "../Edit";
import PaymentRequestRecovery from "../Recovery";
import DetailPaymentRequest from "../Detail";
import type { MenuProps } from "antd";
import { PAYMENT_REQUEST } from "../../../state/actions/actionPaymentRequest";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface PaymentRequest extends PAYMENT_REQUEST {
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

interface PaymentRequestProps {
  entities: Record<string, PAYMENT_REQUEST>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllPaymentRequests: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  deletePaymentRequest: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeletePaymentRequests: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const PaymentRequestView: React.FC<PaymentRequestProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllPaymentRequests,
  deletePaymentRequest,
  multiSoftDeletePaymentRequests,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedPaymentRequest, setSelectedPaymentRequest] =
    useState<PaymentRequest | null>(null);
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
    .filter((paymentRequest) => {
      if (!searchQuery) return true;
      return (
        paymentRequest.requestName
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        (paymentRequest.transportPerformaId &&
          paymentRequest.transportPerformaId
            .toLowerCase()
            .includes(searchQuery.toLowerCase())) ||
        (paymentRequest.reason &&
          paymentRequest.reason
            .toLowerCase()
            .includes(searchQuery.toLowerCase())) ||
        (paymentRequest.companyName &&
          paymentRequest.companyName
            .toLowerCase()
            .includes(searchQuery.toLowerCase()))
      );
    });

  const refreshData = () => {
    fetchAllPaymentRequests(onFetchAllSuccess, onFetchAllError, request);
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
    doc.text("Payment Requests List", 14, 15);
    const headers = [
      ["Request Name", "Company", "Transport Performa ID", "Amount", "Status"],
    ];
    const data = dataSource.map((item) => [
      item.requestName || "N/A",
      item.companyName || "N/A",
      item.invoiceNumber || "N/A",
      `$${item.amount?.toFixed(2) || "0.00"}`,
      item.settlementStatus || "Pending",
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
        4: { cellWidth: "auto" },
      },
    });
    doc.save("payment-requests-list.pdf");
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
      item.requestName,
      item.companyName || "N/A",
      item.transportPerformaId,
      `$${item.amount?.toFixed(2) || "0.00"}`,
      item.settlementStatus || "Pending",
    ]);
    const printContent = `
    <html>
      <head>
        <title>Payment Requests List</title>
        ${printStyles}
      </head>
      <body>
        <h1>Payment Requests List</h1>
        <table>
          <thead>
            <tr>
              <th>Request Name</th>
              <th>Company</th>
              <th>Transport Performa ID</th>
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
                <td>${row[3]}</td>
                <td>${row[4]}</td>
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
    requestName: item.requestName,
    companyName: item.companyName || "N/A",
    transportPerformaId: item.transportPerformaId,
    amount: `$${item.amount?.toFixed(2) || "0.00"}`,
    reason: item.reason,
    checkedStatus: item.checkedStatus,
    approvedStatus: item.approvedStatus,
    authorizedStatus: item.authorizedStatus,
    settlementStatus: item.settlementStatus || "Pending",
    settledAmount: `$${item.settledAmount?.toFixed(2) || "0.00"}`,
    remainingAmount: `$${item.remainingAmount?.toFixed(2) || "0.00"}`,
  }));

  const csvHeaders = [
    { label: "Request Name", key: "requestName" },
    { label: "Company", key: "companyName" },
    { label: "Transport Performa ID", key: "transportPerformaId" },
    { label: "Amount", key: "amount" },
    { label: "Reason", key: "reason" },
    { label: "Checked Status", key: "checkedStatus" },
    { label: "Approved Status", key: "approvedStatus" },
    { label: "Authorized Status", key: "authorizedStatus" },
    { label: "Settlement Status", key: "settlementStatus" },
    { label: "Settled Amount", key: "settledAmount" },
    { label: "Remaining Amount", key: "remainingAmount" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
  };

  const deleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Success Alert: Payment request is successfully deleted!",
      type: "success",
    });
  };

  const deleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete payment request",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    deletePaymentRequest(id, deleteSuccess, deleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeletePaymentRequests(selectedRowKeys, deleteSuccess, deleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this payment request?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected payment requests?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch payment requests",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Request Name",
      dataIndex: "requestName",
      key: "requestName",
      sorter: (a: PaymentRequest, b: PaymentRequest) =>
        a.requestName.localeCompare(b.requestName),
    },
    {
      title: "Company Account",
      dataIndex: "companyAccountName",
      key: "companyAccountName",
      render: (companyAccountName: string) => companyAccountName || "N/A",
      sorter: (a: PaymentRequest, b: PaymentRequest) =>
        (a.companyAccountName || "").localeCompare(b.companyAccountName || ""),
    },
    {
      title: "Transport Performa",
      dataIndex: "invoiceNumber",
      key: "invoiceNumber",
      sorter: (a: PaymentRequest, b: PaymentRequest) =>
        (a.invoiceNumber || "").localeCompare(b.invoiceNumber || ""),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount: number | undefined) => `$${(amount ?? 0).toFixed(2)}`,
      sorter: (a: PaymentRequest, b: PaymentRequest) =>
        (a.amount ?? 0) - (b.amount ?? 0),
    },

    {
      title: "Settled / Remaining",
      key: "settledStatus",
      render: (_: any, record: PaymentRequest) => {
        const settledAmount = record.settledAmount ?? 0;
        const totalAmount = record.amount ?? 0;
        const remaining = totalAmount - settledAmount;
        const fullySettled = settledAmount >= totalAmount;

        return (
          <div>
            {fullySettled ? (
              <Tag color="green" style={{ fontWeight: 500 }}>
                ${settledAmount.toFixed(2)} - Settled
              </Tag>
            ) : (
              <>
                <Tag color="red" style={{ fontWeight: 500, marginRight: 4 }}>
                  ${settledAmount.toFixed(2)}
                </Tag>
                <Tag color="orange" style={{ fontWeight: 500 }}>
                  ${remaining.toFixed(2)} remaining
                </Tag>
              </>
            )}
          </div>
        );
      },
      sorter: (a: PaymentRequest, b: PaymentRequest) =>
        (a.settledAmount ?? 0) - (b.settledAmount ?? 0),
    },

    // {
    //   title: "Status",
    //   dataIndex: "settlementStatus",
    //   key: "settlementStatus",
    //   render: (status: string) => status || "Pending",
    //   sorter: (a: PaymentRequest, b: PaymentRequest) =>
    //     (a.settlementStatus || "").localeCompare(b.settlementStatus || ""),
    // },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: PaymentRequest) => (
        <Space size="middle">
          {record.approvedStatus === null &&
            record.authorizedStatus === null &&
            record.checkedStatus === null && (
              <Tooltip title="Edit">
                <Button
                  type="text"
                  icon={<EditOutlined />}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPaymentRequest(record);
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
                setSelectedPaymentRequest(record);
                setViewMode("detail");
              }}
            />
          </Tooltip>
          {!(
            record.approvedStatus === true &&
            record.authorizedStatus === true &&
            record.checkedStatus === true
          ) && (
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
    onChange: (keys: React.Key[]) => {
      // Filter out any keys that belong to rows with status === true
      const validKeys = keys.filter((key) => {
        const item = dataSource.find((item) => item.id === key);
        return item?.approvedStatus !== true;
      });
      setSelectedRowKeys(validKeys.map(String));
    },
    getCheckboxProps: (record: PaymentRequest) => ({
      disabled: record.approvedStatus === true, // Disable checkbox if status is true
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
        title: "Payment Request",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New Payment Request",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit Payment Request`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `Payment Request Details`,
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
        filename="payment-requests-list.csv"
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
        title="Payment Requests"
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
                  setSelectedPaymentRequest(null);
                  setViewMode("new");
                }}
              >
                Create Payment Request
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
              placeholder="Search by request name, company, or transport performa ID"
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
                    `${range[0]}-${range[1]} of ${total} payment requests`,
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
                locale={{ emptyText: "No payment requests found" }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreatePaymentRequest
            closeedit={() => setViewMode("list")}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Payment request created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedPaymentRequest && (
          <EditPaymentRequest
            closeedit={() => setViewMode("list")}
            selectedPaymentRequest={selectedPaymentRequest}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Payment request updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedPaymentRequest && (
          <DetailPaymentRequest
            closeedit={() => {
              refreshData();
              setViewMode("list");
            }}
            onSuccess={() => {
              refreshData(); // This will refresh the list data
              setNotify({
                isOpen: true,
                message: "Payment Request updated successfully!",
                type: "success",
              });
            }}
            viewMode={viewMode}
            selectedPaymentRequest={selectedPaymentRequest}
          />
        )}
        {viewMode === "recover" && (
          <PaymentRequestRecovery
            closeedit={() => {
              refreshData();
              setViewMode("list");
            }}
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
  entities: state.PAYMENT_REQUEST_REDUCER.entities,
  activeIds: state.PAYMENT_REQUEST_REDUCER.activeIds,
  loading: state.PAYMENT_REQUEST_REDUCER.loading,
  totalCount: state.PAYMENT_REQUEST_REDUCER.totalCount,
  trashCount: state.PAYMENT_REQUEST_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllPaymentRequests: actionCreators.fetchAllPaymentRequests,
  deletePaymentRequest: actionCreators.deletePaymentRequest,
  multiSoftDeletePaymentRequests: actionCreators.multiSoftDeletePaymentRequests,
  fetchCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(PaymentRequestView);
