import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import {
  Tooltip,
  Breadcrumb,
  Card,
  Table,
  Button,
  Input,
  Space,
  notification,
  Dropdown,
  Modal,
} from "antd";
import { useNavigate } from "react-router-dom";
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
import dayjs from "dayjs";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/paymentrequestsettlementActions";
import CreatePaymentRequestSettlement from "../Create";
import SettlementRecovery from "../Recovery";
import DetailPaymentRequestSettlement from "../Detail";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import type { MenuProps } from "antd";
import { PAYMENT_REQUEST_SETTLEMENT } from "../../../state/actions/actionPaymentRequestSettlement";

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

interface Props {
  entities: Record<string, PAYMENT_REQUEST_SETTLEMENT>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchTrashCount: (
    onSuccess: () => void,
    onError: (error: any) => void
  ) => void;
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

const PaymentRequestSettlementView: React.FC<Props> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  trashCount,
  fetchTrashCount,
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
  const [selectedSettlement, setSelectedSettlement] =
    useState<PaymentRequestSettlement | null>(null);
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

  // Filtered dataSource
  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((settlement) => {
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      return (
        settlement.requestName?.toLowerCase().includes(query) ||
        settlement.vendorName?.toLowerCase().includes(query) ||
        settlement.vendorTin?.toLowerCase().includes(query) ||
        settlement.vendorPhone?.toLowerCase().includes(query) ||
        settlement.amount?.toString().includes(query)
      );
    });

  const refreshData = () => {
    fetchAllSettlements(onFetchAllSuccess, onFetchAllError, request);
    fetchTrashCount(
      () => {},
      (error) =>
        showNotification("error", error || "Failed to fetch trash count")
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

  const showNotification = (
    type: "success" | "error" | "info" | "warning",
    message: string
  ) => {
    setNotify({ isOpen: true, message, type });
  };

  // Export Handlers
  const handleExportPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Payment Request Settlements List", 14, 15);
    const headers = [
      [
        "Request Name",
        "Amount",
        "Vendor Name",
        "Vendor Tin",
        "Vendor Phone",
        "Note",
      ],
    ];
    const data = dataSource.map((item) => [
      item.requestName || "",
      `ETB ${item.amount?.toFixed(2) || "0.00"}`,
      item.vendorName || "",
      item.vendorTin || "",
      item.vendorPhone || "",
      item.note || "",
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
      styles: { fontSize: 10, cellPadding: 3, overflow: "linebreak" },
    });
    doc.save("payment-request-settlements-list.pdf");
  };

  const handleExportCsv = () => csvLinkRef.current?.link.click();

  const handlePrint = () => {
    const printContent = `
      <html>
        <head>
          <title>Payment Request Settlements List</title>
          <style>
            @page { size: auto; margin: 5mm; }
            body { margin: 0; padding: 20px; }
            h1 { text-align: center; margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
          </style>
        </head>
        <body>
          <h1>Payment Request Settlements List</h1>
          <table>
            <thead>
              <tr>
                <th>Request Name</th>
                <th>Amount</th>
                <th>Vendor Name</th>
                <th>Vendor Tin</th>
                <th>Vendor Phone</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              ${dataSource
                .map(
                  (item) => `
                  <tr>
                    <td>${item.requestName || ""}</td>
                    <td>ETB ${item.amount?.toFixed(2) || "0.00"}</td>
                    <td>${item.vendorName || ""}</td>
                    <td>${item.vendorTin || ""}</td>
                    <td>${item.vendorPhone || ""}</td>
                    <td>${item.note || ""}</td>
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
    Object.assign(iframe.style, {
      position: "fixed",
      right: "0",
      bottom: "0",
      width: "0",
      height: "0",
      border: "0",
    });
    iframe.onload = () =>
      setTimeout(() => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        iframe.remove();
      }, 300);
    document.body.appendChild(iframe);
    iframe.contentDocument?.open();
    iframe.contentDocument?.write(printContent);
    iframe.contentDocument?.close();
  };

  // Delete Handlers
  const onDeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    showNotification("success", "Settlement moved to trash successfully!");
  };

  const onDeleteError = (error: any) =>
    showNotification("error", error?.message || "Failed to delete settlement");

  const onDelete = (id: string) => {
    setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
    deleteSettlement(id, onDeleteSuccess, onDeleteError);
  };

  const onBulkDelete = () => {
    if (!selectedRowKeys.length) return;
    setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
    multiSoftDeleteSettlements(selectedRowKeys, onDeleteSuccess, onDeleteError);
  };

  const showDeleteConfirm = (id: string) =>
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this settlement?",
      subTitle: "The data will be in trash for 45 Days and can be recovered",
      onConfirm: () => onDelete(id),
    });

  const showBulkDeleteConfirm = () => {
    if (!selectedRowKeys.length) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected settlements?`,
      subTitle: "The data will be in trash for 45 Days and can be recovered",
      onConfirm: onBulkDelete,
    });
  };

  const onFetchAllSuccess = () => {};
  const onFetchAllError = (error: any) =>
    showNotification("error", error?.message || "Failed to fetch settlements");

  const onSearch = (query: string) => setSearchQuery(query);

  const onSelectChange = (newSelectedRowKeys: React.Key[]) =>
    setSelectedRowKeys(newSelectedRowKeys.map(String));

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
    getCheckboxProps: (record: PaymentRequestSettlement) => ({
      disabled: record.status === true, // Disable checkbox if status is true
    }),
  };

  const columns = [
    {
      title: "For Request Name",
      dataIndex: "requestName",
      key: "requestName",
      sorter: (a: PaymentRequestSettlement, b: PaymentRequestSettlement) =>
        (a.requestName || "").localeCompare(b.requestName || ""),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount: number) => `ETB ${amount?.toFixed(2)}`,
      sorter: (a: PaymentRequestSettlement, b: PaymentRequestSettlement) =>
        a.amount - b.amount,
    },
    {
      title: "Vendor Name",
      dataIndex: "vendorName",
      key: "vendorName",
      sorter: (a: PaymentRequestSettlement, b: PaymentRequestSettlement) =>
        (a.vendorName || "").localeCompare(b.vendorName || ""),
    },
    {
      title: "Vendor Tin",
      dataIndex: "vendorTin",
      key: "vendorTin",
      sorter: (a: PaymentRequestSettlement, b: PaymentRequestSettlement) =>
        (a.vendorTin || "").localeCompare(b.vendorTin || ""),
    },
    {
      title: "Vendor Phone",
      dataIndex: "vendorPhone",
      key: "vendorPhone",
      sorter: (a: PaymentRequestSettlement, b: PaymentRequestSettlement) =>
        (a.vendorPhone || "").localeCompare(b.vendorPhone || ""),
    },
    { title: "Note", dataIndex: "note", key: "note" },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: PaymentRequestSettlement) => (
        <Space size="middle">
          {record.status == null && (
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
          )}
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
            <HomeOutlined /> Home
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
          { title: "Create New Payment Request Settlement" },
        ];
      case "edit":
        return [...baseItems, { title: "Edit Payment Request Settlement" }];
      case "detail":
        return [...baseItems, { title: "Payment Request Settlement Details" }];
      case "recover":
        return [...baseItems, { title: "Trash Recovery" }];
      default:
        return baseItems;
    }
  };

  const csvHeaders = [
    { label: "Request Name", key: "requestName" },
    { label: "Amount", key: "amount" },
    { label: "Vendor Name", key: "vendorName" },
    { label: "Vendor Tin", key: "vendorTin" },
    { label: "Vendor Phone", key: "vendorPhone" },
    { label: "Note", key: "note" },
  ];

  const csvData = dataSource.map((item) => ({
    requestName: item.requestName,
    amount: `ETB ${item.amount?.toFixed(2)}`,
    vendorName: item.vendorName,
    vendorTin: item.vendorTin,
    vendorPhone: item.vendorPhone,
    note: item.note || "",
  }));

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
        filename="payment-request-settlements-list.csv"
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
              placeholder="Search by request, vendor, tin, phone, or amount"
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
                  pageSize,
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
            viewMode="new"
            onSuccess={() => {
              refreshData();
              showNotification("success", "Settlement created successfully!");
            }}
          />
        )}
        {viewMode === "edit" && selectedSettlement && (
          <CreatePaymentRequestSettlement
            closeedit={() => setViewMode("list")}
            viewMode="edit"
            selectedSettlement={selectedSettlement}
            onSuccess={() => {
              refreshData();
              showNotification("success", "Settlement updated successfully!");
            }}
          />
        )}
        {viewMode === "detail" && selectedSettlement && (
          <DetailPaymentRequestSettlement
            closeedit={() => setViewMode("list")}
            viewMode="detail"
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Payment Request Settlement updated successfully!",
                type: "success",
              });
            }}
            selectedSettlement={selectedSettlement}
          />
        )}
        {viewMode === "recover" && (
          <SettlementRecovery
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
  entities: state.PAYMENT_REQUEST_SETTLEMENT_REDUCER.entities,
  activeIds: state.PAYMENT_REQUEST_SETTLEMENT_REDUCER.activeIds,
  loading: state.PAYMENT_REQUEST_SETTLEMENT_REDUCER.loading,
  totalCount: state.PAYMENT_REQUEST_SETTLEMENT_REDUCER.totalCount,
  trashCount: state.PAYMENT_REQUEST_SETTLEMENT_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllSettlements: actionCreators.fetchAllPaymentRequestSettlements,
  deleteSettlement: actionCreators.deletePaymentRequestSettlement,
  multiSoftDeleteSettlements:
    actionCreators.multiSoftDeletePaymentRequestSettlements,
  fetchTrashCount: actionCreators.fetchCount,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(PaymentRequestSettlementView);
