import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/paymentcollection";
import { Tooltip } from "antd";
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  notification,
  Dropdown,
  Modal,
  Menu,
  Checkbox,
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
  SettingOutlined,
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import CreatePaymentCollection from "../Create";
import Recovery from "../Recovery";
import DetailPaymentCollection from "../Detail";
import type { MenuProps } from "antd";
import { PAYMENT_COLLECTION } from "../../../state/actions/actionPaymentCollection";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface PaymentCollection extends PAYMENT_COLLECTION {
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

interface PaymentCollectionProps {
  entities: Record<string, PAYMENT_COLLECTION>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllPaymentCollections: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  Delete: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeletePaymentCollections: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

// Local storage key for column visibility
const COLUMN_VISIBILITY_KEY = "paymentCollectionTableColumnVisibility";

const PaymentCollectionView: React.FC<PaymentCollectionProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllPaymentCollections,
  Delete,
  multiSoftDeletePaymentCollections,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedPaymentCollection, setSelectedPaymentCollection] = useState<PaymentCollection | null>(null);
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
  const [columnVisibility, setColumnVisibility] = useState<
    Record<string, boolean>
  >({});

  // Format amount for display
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  // Format status for display - updated for boolean values
  const formatStatus = (status: boolean | string) => {
    if (typeof status === 'boolean') {
      return { 
        text: status ? 'Confirm' : 'Not Confirm', 
        color: status ? 'green' : 'red' 
      };
    }
    // Fallback for string values during transition
    switch (status) {
      case 'confirmed':
      case 'true':
        return { text: 'Confirm', color: 'green' };
      case 'not_confirmed':
      case 'false':
        return { text: 'Not Confirm', color: 'red' };
      default:
        return { text: status?.toString() || 'Unknown', color: 'default' };
    }
  };

  // Get status text for search and display
  const getStatusText = (status: boolean | string): string => {
    if (typeof status === 'boolean') {
      return status ? 'Confirm' : 'Not Confirm';
    }
    // Fallback for string values during transition
    switch (status) {
      case 'confirmed':
      case 'true':
        return 'Confirm';
      case 'not_confirmed':
      case 'false':
        return 'Not Confirm';
      default:
        return status?.toString() || 'Unknown';
    }
  };

  // Initialize column visibility from localStorage or default to all hidden except actions
  useEffect(() => {
    const savedVisibility = localStorage.getItem(COLUMN_VISIBILITY_KEY);
    if (savedVisibility) {
      setColumnVisibility(JSON.parse(savedVisibility));
    } else {
      // Default all columns to hidden except actions and key columns
      const defaultVisibility = allColumns.reduce((acc, col) => {
        acc[col.key] = col.key === "actions" || 
                      col.key === "companyName" || 
                      col.key === "amount" || 
                      col.key === "status";
        return acc;
      }, {} as Record<string, boolean>);
      setColumnVisibility(defaultVisibility);
    }
  }, []);

  // Save column visibility to localStorage when it changes
  useEffect(() => {
    if (Object.keys(columnVisibility).length > 0) {
      localStorage.setItem(
        COLUMN_VISIBILITY_KEY,
        JSON.stringify(columnVisibility)
      );
    }
  }, [columnVisibility]);

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((payment) => {
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      return (
        (payment.companyName && payment.companyName.toLowerCase().includes(query)) ||
        (payment.amount && payment.amount.toString().includes(query)) ||
        (payment.status && getStatusText(payment.status).toLowerCase().includes(query)) ||
        (payment.note && payment.note.toLowerCase().includes(query))
      );
    });

  const refreshData = () => {
    fetchAllPaymentCollections(onFetchAllSuccess, onFetchAllError, request);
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
    doc.text("Payment Collections List", 14, 15);
    
    const headers = [["Company", "Amount", "Status", "Settled Date", "Note"]];
    const data = dataSource.map((item) => [
      item.companyName || "",
      formatAmount(item.amount),
      getStatusText(item.status),
      item.settledDate ? new Date(item.settledDate).toLocaleDateString() : 'N/A',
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
      styles: {
        fontSize: 8,
        cellPadding: 2,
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
    doc.save("payment-collections-list.pdf");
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
      .status-confirm { color: green; font-weight: bold; }
      .status-not-confirm { color: red; font-weight: bold; }
    </style>
  `;
    
    const currentData = dataSource.map((item) => [
      item.companyName || "",
      formatAmount(item.amount),
      getStatusText(item.status),
      item.settledDate ? new Date(item.settledDate).toLocaleDateString() : 'N/A',
      item.note || "",
    ]);
    
    const printContent = `
    <html>
      <head>
        <title>Payment Collections List</title>
        ${printStyles}
      </head>
      <body>
        <h1>Payment Collections List</h1>
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Settled Date</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            ${currentData
              .map(
                (row) => `
              <tr>
                <td>${row[0]}</td>
                <td>${row[1]}</td>
                <td class="status-${row[2].toLowerCase().replace(' ', '-')}">${row[2]}</td>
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
    companyName: item.companyName,
    amount: formatAmount(item.amount),
    status: getStatusText(item.status),
    settledDate: item.settledDate ? new Date(item.settledDate).toLocaleDateString() : 'N/A',
    note: item.note,
    transportPerformaId: item.transportPerformaId,
    companyAccountId: item.companyAccountId,
    carSaleId: item.carSaleId,
    carPerformaId: item.carPerformaId,
  }));

  const csvHeaders = [
    { label: "Company", key: "companyName" },
    { label: "Amount", key: "amount" },
    { label: "Status", key: "status" },
    { label: "Settled Date", key: "settledDate" },
    { label: "Note", key: "note" },
    { label: "Transport Performa ID", key: "transportPerformaId" },
    { label: "Company Account ID", key: "companyAccountId" },
    { label: "Car Sale ID", key: "carSaleId" },
    { label: "Car Performa ID", key: "carPerformaId" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
  };

  const DeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Success Alert: Payment collection is successfully Deleted!",
      type: "success",
    });
  };

  const DeleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete payment collection",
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
    multiSoftDeletePaymentCollections(selectedRowKeys, DeleteSuccess, DeleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this payment collection?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected payment collections?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch payment collections",
      type: "error",
    });
  };

  // Define all possible columns
  const allColumns = [
    {
      title: "Company",
      dataIndex: "companyName",
      key: "companyName",
      sorter: (a: PaymentCollection, b: PaymentCollection) =>
        (a.companyName || "").localeCompare(b.companyName || ""),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount: number) => (
        <span style={{ fontWeight: 600 }}>{formatAmount(amount)}</span>
      ),
      sorter: (a: PaymentCollection, b: PaymentCollection) =>
        (a.amount || 0) - (b.amount || 0),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: boolean | string) => {
        const statusInfo = formatStatus(status);
        return (
          <Tag color={statusInfo.color} style={{ fontWeight: 500 }}>
            {statusInfo.text}
          </Tag>
        );
      },
      sorter: (a: PaymentCollection, b: PaymentCollection) => {
        const statusA = getStatusText(a.status);
        const statusB = getStatusText(b.status);
        return statusA.localeCompare(statusB);
      },
    },
    {
      title: "Settled Date",
      dataIndex: "settledDate",
      key: "settledDate",
      render: (date: string) => 
        date ? new Date(date).toLocaleDateString() : 'N/A',
      sorter: (a: PaymentCollection, b: PaymentCollection) =>
        new Date(a.settledDate || '').getTime() - new Date(b.settledDate || '').getTime(),
    },
    {
      title: "Note",
      dataIndex: "note",
      key: "note",
      render: (note: string) => (
        <Tooltip title={note}>
          <span style={{ 
            display: 'inline-block',
            maxWidth: '200px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}>
            {note || 'No note'}
          </span>
        </Tooltip>
      ),
    },
    {
      title: "Transport Performa",
      dataIndex: "transportPerformaId",
      key: "transportPerformaId",
      render: (id: string) => id || 'N/A',
    },
    {
      title: "Company Account",
      dataIndex: "companyAccountId",
      key: "companyAccountId",
      render: (id: string) => id || 'N/A',
    },
    {
      title: "Car Sale",
      dataIndex: "carSaleId",
      key: "carSaleId",
      render: (id: string) => id || 'N/A',
    },
    {
      title: "Car Performa",
      dataIndex: "carPerformaId",
      key: "carPerformaId",
      render: (id: string) => id || 'N/A',
    },
    {
      title: "Actions",
      key: "actions",
      fixed: "right" as const,
      width: 150,
      render: (_: any, record: PaymentCollection) => (
        <Space size="small">
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPaymentCollection(record);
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
                setSelectedPaymentCollection(record);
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

  // Filter columns based on visibility preferences
  const getVisibleColumns = () => {
    return allColumns.filter((col) => {
      // Always show actions column and key columns
      if (col.key === "actions" || 
          col.key === "companyName" || 
          col.key === "amount" || 
          col.key === "status") return true;
      // Show column if it's marked as visible
      return columnVisibility[col.key] === true;
    });
  };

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

  // Column visibility menu
  const columnVisibilityMenu = (
    <Menu>
      {allColumns.map((column) => {
        // Skip always visible columns from the menu
        if (column.key === "actions" || 
            column.key === "companyName" || 
            column.key === "amount" || 
            column.key === "status") return null;
        
        return (
          <Menu.Item key={column.key}>
            <Checkbox
              checked={columnVisibility[column.key] === true}
              onChange={(e) => {
                setColumnVisibility((prev) => ({
                  ...prev,
                  [column.key]: e.target.checked,
                }));
              }}
            >
              {column.title}
            </Checkbox>
          </Menu.Item>
        );
      })}
    </Menu>
  );

  return (
    <div className="appcontainer">
      {contextHolder}

      <CSVLink
        ref={csvLinkRef}
        data={csvData}
        headers={csvHeaders}
        filename="payment-collections-list.csv"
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
        title="Payment Collections"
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
              <Dropdown overlay={columnVisibilityMenu} trigger={["click"]}>
                <Button icon={<SettingOutlined />}>
                  Columns <DownOutlined />
                </Button>
              </Dropdown>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => {
                  setSelectedPaymentCollection(null);
                  setViewMode("new");
                }}
              >
                Create Payment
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
              placeholder="Search by company, amount, status or note"
              prefix={<SearchOutlined />}
              onChange={(e) => onSearch(e.target.value)}
              style={{ marginBottom: 16, width: 350 }}
              allowClear
            />
            <div ref={tableRef}>
              <Table
                loading={loading}
                rowKey="id"
                size="small"
                dataSource={dataSource}
                columns={getVisibleColumns()}
                pagination={{
                  current: pageNumber,
                  pageSize: pageSize,
                  total: totalCount,
                  showTotal: (total, range) =>
                    `${range[0]}-${range[1]} of ${total} payment collections`,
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
                locale={{ emptyText: "No payment collections found" }}
                scroll={{ x: 1000 }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreatePaymentCollection
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Payment collection created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedPaymentCollection && (
          <CreatePaymentCollection
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedPaymentCollection={selectedPaymentCollection}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Payment collection updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedPaymentCollection && (
          <DetailPaymentCollection
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedPaymentCollection={selectedPaymentCollection}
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
  entities: state.PAYMENT_COLLECTION_REDUCER.entities,
  activeIds: state.PAYMENT_COLLECTION_REDUCER.activeIds,
  loading: state.PAYMENT_COLLECTION_REDUCER.loading,
  totalCount: state.PAYMENT_COLLECTION_REDUCER.totalCount,
  trashCount: state.PAYMENT_COLLECTION_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllPaymentCollections: actionCreators.fetchAllPaymentCollections,
  Delete: actionCreators.deletePaymentCollection,
  multiSoftDeletePaymentCollections: actionCreators.multiSoftDeletePaymentCollections,
  fetchCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(PaymentCollectionView);