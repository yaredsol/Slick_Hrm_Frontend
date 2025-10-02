import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/paymentrequestsettlementActions";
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
import CreatePaymentRequestSettlement from "../Create";
import SettlementRecovery from "../Recovery";
import DetailPaymentRequestSettlement from "../Detail";
import type { MenuProps } from "antd";
import { PAYMENT_REQUEST_SETTLEMENT } from "../../../state/actions/actionPaymentRequestSettlement";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";
import dayjs from "dayjs";

interface PaymentRequestSettlement extends PAYMENT_REQUEST_SETTLEMENT {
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

interface PaymentRequestSettlementProps {
  entities: Record<string, PAYMENT_REQUEST_SETTLEMENT>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchTrashCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllSettlements: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  deleteSettlement: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteSettlements: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const PaymentRequestSettlementView: React.FC<PaymentRequestSettlementProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchTrashCount,
  trashCount,
  fetchAllSettlements,
  deleteSettlement,
  multiSoftDeleteSettlements,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedSettlement, setSelectedSettlement] = useState<PaymentRequestSettlement | null>(null);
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
    .filter((settlement) => {
      if (!searchQuery) return true;
      return (
        settlement.receiptNo?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        settlement.purchasedFrom?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        settlement.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });

  const refreshData = () => {
    fetchAllSettlements(onFetchAllSuccess, onFetchAllError, request);
    fetchTrashCount(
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
  }, [request, fetchTrashCount]);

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
    doc.text("Payment Request Settlements List", 14, 15);
    const headers = [["Receipt No", "Amount", "Purchased From", "Date"]];
    const data = dataSource.map((item) => [
      item.receiptNo,
      `$${item.amount.toFixed(2)}`,
      item.purchasedFrom,
      dayjs(item.date).format("MMM D, YYYY"),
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
    doc.save("payment-request-settlements-list.pdf");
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
      item.receiptNo,
      `$${item.amount.toFixed(2)}`,
      item.purchasedFrom,
      dayjs(item.date).format("MMM D, YYYY"),
    ]);
    const printContent = `
      <html>
        <head>
          <title>Payment Request Settlements List</title>
          ${printStyles}
        </head>
        <body>
          <h1>Payment Request Settlements List</h1>
          <table>
            <thead>
              <tr>
                <th>Receipt No</th>
                <th>Amount</th>
                <th>Purchased From</th>
                <th>Date</th>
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
    receiptNo: item.receiptNo,
    amount: `$${item.amount.toFixed(2)}`,
    purchasedFrom: item.purchasedFrom,
    date: dayjs(item.date).format("MMM D, YYYY"),
    description: item.description,
    checkedStatus: item.checkedStatus ? "Checked" : "Not Checked",
    checkedBy: item.checkedBy || "N/A",
  }));

  const csvHeaders = [
    { label: "Receipt No", key: "receiptNo" },
    { label: "Amount", key: "amount" },
    { label: "Purchased From", key: "purchasedFrom" },
    { label: "Date", key: "date" },
    { label: "Description", key: "description" },
    { label: "Checked Status", key: "checkedStatus" },
    { label: "Checked By", key: "checkedBy" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
  };

  const onDeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Success Alert: Settlement is successfully moved to trash!",
      type: "success",
    });
  };

  const onDeleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete settlement",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    deleteSettlement(id, onDeleteSuccess, onDeleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeleteSettlements(selectedRowKeys, onDeleteSuccess, onDeleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this settlement?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected settlements?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch settlements",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Receipt No",
      dataIndex: "receiptNo",
      key: "receiptNo",
      sorter: (a: PaymentRequestSettlement, b: PaymentRequestSettlement) =>
        (a.receiptNo || "").localeCompare(b.receiptNo || ""),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount: number) => `$${amount.toFixed(2)}`,
      sorter: (a: PaymentRequestSettlement, b: PaymentRequestSettlement) =>
        a.amount - b.amount,
    },
    {
      title: "Purchased From",
      dataIndex: "purchasedFrom",
      key: "purchasedFrom",
      sorter: (a: PaymentRequestSettlement, b: PaymentRequestSettlement) =>
        a.purchasedFrom.localeCompare(b.purchasedFrom),
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (date: string) => dayjs(date).format("MMM D, YYYY"),
      sorter: (a: PaymentRequestSettlement, b: PaymentRequestSettlement) =>
        new Date(a.date).getTime() - new Date(b.date).getTime(),
    },
    // {
    //   title: "Checked",
    //   dataIndex: "checkedStatus",
    //   key: "checkedStatus",
    //   render: (checked: boolean) => (checked ? "Yes" : "No"),
    // },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: PaymentRequestSettlement) => (
        <Space size="middle">
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedSettlement(record);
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
                setSelectedSettlement(record);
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
        title: "Payment Request Settlement",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New Payment Request Settlement",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit Payment Request Settlement`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `Payment Request Settlement Details`,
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
        filename="payment-request-settlements-list.csv"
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
        title="Payment Request Settlements"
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
                  setSelectedSettlement(null);
                  setViewMode("new");
                }}
              >
                Create Settlement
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
              placeholder="Search by receipt no, vendor, or description"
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
                    `${range[0]}-${range[1]} of ${total} settlements`,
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
                locale={{ emptyText: "No settlements found" }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreatePaymentRequestSettlement
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Settlement created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedSettlement && (
          <CreatePaymentRequestSettlement
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedSettlement={selectedSettlement}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Settlement updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedSettlement && (
          <DetailPaymentRequestSettlement
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedSettlement={selectedSettlement}
          />
        )}
        {viewMode === "recover" && (
          <SettlementRecovery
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
  entities: state.PAYMENT_REQUEST_SETTLEMENT_REDUCER.entities,
  activeIds: state.PAYMENT_REQUEST_SETTLEMENT_REDUCER.activeIds,
  loading: state.PAYMENT_REQUEST_SETTLEMENT_REDUCER.loading,
  totalCount: state.PAYMENT_REQUEST_SETTLEMENT_REDUCER.totalCount,
  trashCount: state.PAYMENT_REQUEST_SETTLEMENT_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllSettlements: actionCreators.fetchAllPaymentRequestSettlements,
  deleteSettlement: actionCreators.deletePaymentRequestSettlement,
  multiSoftDeleteSettlements: actionCreators.multiSoftDeletePaymentRequestSettlements,
  fetchTrashCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(PaymentRequestSettlementView);