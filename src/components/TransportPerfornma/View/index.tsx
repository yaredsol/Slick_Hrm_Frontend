import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/transportperformaAction";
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
  CheckCircleOutlined,
  BookOutlined,
  DownloadOutlined,
  TruckOutlined,
  DeliveredProcedureOutlined,
  HomeOutlined,
  DollarOutlined,
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import CreateTransportPerforma from "../Create";
import Recovery from "../Recovery";
import Update from "../Edit";
import ClientApprovalTransportPerforma from "../approval";
import DetailTransportPerforma from "../Detail";
import DeliveryOrderTransport from "../deliveryOrder";
import DetailTransportPerformaAttachment from "../attachment";
import LoadingTransport from "../LoadingConfirmation";
import type { MenuProps } from "antd";
import { ROLE } from "../../../state/actions/actionRole";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";
import PaymentCollection from "../paymentCollection";

interface TransportCarItem {
  carId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}
interface TransportPerforma {
  id: string;
  performaType: "customer" | "company";
  invoiceNo: string;
  customerName?: string;
  toCompanyName?: string;
  onBehalfCompanyName?: string;
  customerId?: string;
  toCompanyId?: string;
  onBehalfcompanyId: string;
  companyAccountIds?: string[];
  cancellationPolicyIds?: string[];
  paymentMethodIds?: string[];
  specialInstructionIds?: string[];
  termAndConditionIds?: string[];
  carriersIds?: string[];
  totalPayemntCollected?: number;
  totalPayemntUncollected?: number;
  remaningPercentile?: number;
  transportCarItems: TransportCarItem[];
  customerStatus?: string;
  daysUntilHardDelete: number;
  authorizedStatus?: boolean;
  approvedStatus?: boolean;
  checkedStatus?: boolean;
  pickupAddress: string;
  deliveryAddress: string;
  requestedPickupDate?: string;
  deliveryDeadline?: string;
  paymentDue?: string;
  deliveryOrderDocument?: string;
  shipmentLoadingDate?: string;
  isCashSales?: boolean;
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

interface TransportPerformaProps {
  entities: Record<string, TransportPerforma>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllTransportPerformas: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  deleteTransportPerforma: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteTransportPerformas: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const TransportPerformaView: React.FC<TransportPerformaProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllTransportPerformas,
  deleteTransportPerforma,
  multiSoftDeleteTransportPerformas,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    | "list"
    | "new"
    | "edit"
    | "detail"
    | "recover"
    | "clientapproval"
    | "loading"
    | "attach"
    | "print"
    | "money"
    | "print"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedTransportPerforma, setSelectedTransportPerforma] =
    useState<TransportPerforma | null>(null);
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
  const [isTableLoading, setIsTableLoading] = useState(false);
  const navigate = useNavigate();
  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((performa) => {
      if (!searchQuery) return true;
      return (
        (performa.customerName &&
          performa.customerName
            .toLowerCase()
            .includes(searchQuery.toLowerCase())) ||
        (performa.invoiceNo &&
          performa.invoiceNo.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    });
  const refreshData = () => {
    setIsTableLoading(true); // start loading
    fetchAllTransportPerformas(onFetchAllSuccess, onFetchAllError, request);
    fetchCount(
      () => {
        setIsTableLoading(false); // stop loading on success
      },
      (error) => {
        setIsTableLoading(false); // stop loading on error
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
    doc.text("WayBill List", 14, 15);
    const headers = [["Invoice Number", "Customer Name"]];
    const data = dataSource.map((item) => [
      item.invoiceNo,
      item.customerName || "",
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
      },
    });
    doc.save("carPerforma-list.pdf");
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
      item.invoiceNo,
      item.customerName || "",
    ]);
    const printContent = `
      <html>
        <head>
          <title>WayBill List</title>
          ${printStyles}
        </head>
        <body>
          <h1>WayBill List</h1>
          <table>
            <thead>
              <tr>
                <th>Invoice Number</th>
                <th>Customer Name</th>
              </tr>
            </thead>
            <tbody>
              ${currentData
                .map(
                  (row) => `
                <tr>
                  <td>${row[0]}</td>
                  <td>${row[1]}</td>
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
    invoiceNo: item.invoiceNo,
    customerName: item.customerName || "",
  }));

  const csvHeaders = [
    { label: "Invoice Number", key: "invoiceNo" },
    { label: "Customer Name", key: "customerName" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    // setRequest((prev) => ({
    //   ...prev,
    //   search: query,
    //   pageNumber: 1,
    // }));
  };

  const DeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Success Alert: WayBill is successfully Deleted!",
      type: "success",
    });
  };

  const DeleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete WayBill",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    deleteTransportPerforma(id, DeleteSuccess, DeleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeleteTransportPerformas(
      selectedRowKeys,
      DeleteSuccess,
      DeleteError
    );
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this WayBill?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected WayBill?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch WayBill",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Invoice Number",
      dataIndex: "invoiceNo",
      key: "invoiceNo",
      sorter: (a: TransportPerforma, b: TransportPerforma) =>
        a.invoiceNo.localeCompare(b.invoiceNo),
    },
    {
      title: "Customer Name",
      dataIndex: "customerName",
      key: "customerName",
      sorter: (a: TransportPerforma, b: TransportPerforma) =>
        (a.customerName || "").localeCompare(b.customerName || ""),
    },
    {
      title: "Sister Company",
      dataIndex: "toCompanyName",
      key: "toCompanyName",
      sorter: (a: TransportPerforma, b: TransportPerforma) =>
        (a.toCompanyName || "").localeCompare(b.toCompanyName || ""),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: TransportPerforma) => (
        <Space size="middle">
          {(record.approvedStatus === null ||
            record.checkedStatus === null ||
            record.authorizedStatus === null) && (
            <Tooltip title="Edit">
              <Button
                type="text"
                icon={<EditOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTransportPerforma(record);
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
                setSelectedTransportPerforma(record);
                setViewMode("detail");
              }}
            />
          </Tooltip>
          {record.approvedStatus === true && (
            <>
              {record.customerStatus === "true" ? (
                <Tooltip title="View Client Approval">
                  <Tag color="#87d068" style={{ cursor: "pointer" }}>
                    Client Accepted
                  </Tag>
                </Tooltip>
              ) : record.customerStatus === "false" ? (
                <Tooltip title="View Client Approval">
                  <Tag
                    color="#f50"
                    style={{ cursor: "pointer" }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedTransportPerforma(record);
                      setViewMode("clientapproval");
                    }}
                  >
                    Client Rejected
                  </Tag>
                </Tooltip>
              ) : (
                <Tooltip title="Client Approval">
                  <Button
                    type="text"
                    icon={<CheckCircleOutlined />}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedTransportPerforma(record);
                      setViewMode("clientapproval");
                    }}
                  />
                </Tooltip>
              )}
            </>
          )}
          {record.customerStatus === "true" && (
            <Tooltip title="Loading Document">
              <Button
                type="text"
                icon={<TruckOutlined />}
                style={{
                  color: record.shipmentLoadingDate ? "#52c41a" : "inherit",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTransportPerforma(record);
                  setViewMode("loading");
                }}
              />
            </Tooltip>
          )}
          {record.customerStatus === "true" && (
            <Tooltip title="Delivery Document">
              <Button
                type="text"
                icon={<DeliveredProcedureOutlined />}
                style={{
                  color: record.deliveryOrderDocument ? "#52c41a" : "inherit",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTransportPerforma(record);
                  setViewMode("attach");
                }}
              />
            </Tooltip>
          )}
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
          {((record.customerStatus === "true" &&
            record.isCashSales === false) ||
            (record.customerStatus === "true" &&
              record.remaningPercentile === 0)) && (
            <Tooltip title="Sales Attachment">
              <Button
                type="text"
                icon={<DownloadOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTransportPerforma(record);
                  setViewMode("print");
                }}
              />
            </Tooltip>
          )}
          {record.customerStatus === "true" &&
            ((record.totalPayemntUncollected ?? 0) > 0 ? (
              <Tooltip
                title={`${record.remaningPercentile ?? 0}% (${(
                  record.totalPayemntUncollected ?? 0
                ).toLocaleString()} ETB) Remaining`}
              >
                <Button
                  type="text"
                  style={{ color: "green", fontWeight: "bold" }}
                  icon={<DollarOutlined />}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTransportPerforma(record);
                    setViewMode("money");
                  }}
                >
                  {`${record.remaningPercentile ?? 0}% (${(
                    record.totalPayemntUncollected ?? 0
                  ).toLocaleString()} ETB) Remaining`}
                </Button>
              </Tooltip>
            ) : (
              <Tooltip title="All payments collected">
                <Button
                  type="text"
                  icon={<DollarOutlined />}
                  disabled
                  style={{ color: "gray" }}
                />
              </Tooltip>
            ))}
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
    getCheckboxProps: (record: TransportPerforma) => ({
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

  const getBreadcrumb = () => {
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
        title: "Transport Performa",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New Transport Performa",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit Transport Performa`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `Transport Performa Details`,
          },
        ];
      case "clientapproval":
        return [
          ...baseItems,
          {
            title: "Client Approval",
          },
        ];
      case "loading":
        return [
          ...baseItems,
          {
            title: "Loading Transport",
          },
        ];
      case "attach":
        return [
          ...baseItems,
          {
            title: "Delivery Order",
          },
        ];
      case "attach":
        return [
          ...baseItems,
          {
            title: "Attachments",
          },
        ];
      case "print":
        return [
          ...baseItems,
          {
            title: "Download",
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
        items={getBreadcrumb() as any}
        style={{ cursor: "pointer" }}
      />
      <CSVLink
        ref={csvLinkRef}
        data={csvData}
        headers={csvHeaders}
        filename="carPerforma-list.csv"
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
        title="Truck Waybill"
        extra={
          viewMode !== "list" ? (
            <Button
              type="text"
              icon={<CloseCircleOutlined />}
              onClick={() => setViewMode("list")}
              className="text-red-500 hover:text-red-700"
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
                  setSelectedTransportPerforma(null);
                  setViewMode("new");
                }}
              >
                Create WayBill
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
                Trash ({trashCount ?? 0})
              </Button>
            </Space>
          )
        }
      >
        {viewMode === "list" && (
          <>
            <Input
              placeholder="Search by Car Performa name or description"
              prefix={<SearchOutlined />}
              onChange={(e) => onSearch(e.target.value)}
              style={{ marginBottom: 16, width: 300 }}
              allowClear
            />
            <div ref={tableRef}>
              <Table
                loading={isTableLoading}
                rowKey="id"
                size="small"
                dataSource={dataSource}
                columns={columns}
                pagination={{
                  current: pageNumber,
                  pageSize: pageSize,
                  total: totalCount,
                  showTotal: (total, range) =>
                    `${range[0]}-${range[1]} of ${total} roles`,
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
                locale={{ emptyText: "No Transport Performa found" }}
                className="w-full"
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateTransportPerforma
            closeForm={() => setViewMode("list")}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Car Performa created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedTransportPerforma && (
          <Update
            closeedit={() => setViewMode("list")}
            selectedTransportPerforma={selectedTransportPerforma}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Waybill updated successfully!",
                type: "success",
              });
            }}
          />
        )}

        {viewMode === "detail" && selectedTransportPerforma && (
          <DetailTransportPerforma
            closeDetail={() => setViewMode("list")}
            selectedTransportperforma={selectedTransportPerforma}
            onSuccess={() => {
              refreshData(); // This will refresh the list data
              setNotify({
                isOpen: true,
                message: "Car Sales updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "loading" && selectedTransportPerforma && (
          <LoadingTransport
            closeLoading={() => setViewMode("list")}
            selectedTransportperforma={selectedTransportPerforma}
          />
        )}
        {viewMode === "print" && selectedTransportPerforma && (
          <DetailTransportPerformaAttachment
            closeDetailAttachment={() => setViewMode("list")}
            selectedTransportperforma={selectedTransportPerforma}
          />
        )}
        {viewMode === "money" && selectedTransportPerforma && (
          <PaymentCollection
            closeDetailattch={() => {
              setViewMode("list");
              refreshData();
            }}
            selectedTransportperforma={selectedTransportPerforma}
          />
        )}
        {viewMode === "attach" && selectedTransportPerforma && (
          <DeliveryOrderTransport
            closeApproval={() => setViewMode("list")}
            selectedTransportperforma={selectedTransportPerforma}
          />
        )}
        {viewMode === "clientapproval" && selectedTransportPerforma && (
          <ClientApprovalTransportPerforma
            closeApproval={() => setViewMode("list")}
            selectedTransportperforma={selectedTransportPerforma}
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
  entities: state.TRANSPORT_PERFORMA_REDUCER.entities,
  activeIds: state.TRANSPORT_PERFORMA_REDUCER.activeIds,
  loading: state.TRANSPORT_PERFORMA_REDUCER.loading,
  totalCount: state.TRANSPORT_PERFORMA_REDUCER.totalCount,
  trashCount: state.TRANSPORT_PERFORMA_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllTransportPerformas: actionCreators.fetchAllTransportPerformas,
  deleteTransportPerforma: actionCreators.deleteTransportPerforma,
  multiSoftDeleteTransportPerformas:
    actionCreators.multiSoftDeleteTransportPerformas,
  fetchCount: actionCreators.fetchCount,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(TransportPerformaView);
