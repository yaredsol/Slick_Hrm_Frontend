import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/carperformaAction";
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
  DollarOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import CreateCarPerforma from "../Create";
import Recovery from "../Recovery";
import Update from "../Edit";
import ClientApprovalCarPerforma from "../approval";
import DetailCarPerforma from "../Detail";
import CarPerformaSpecUpdate from "../attach";
import DetailCarPerformaAttachment from "../attachement";
import PaymentCollection from "../PaymentCollection";
import type { MenuProps } from "antd";
import { ROLE } from "../../../state/actions/actionRole";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface CarItem {
  carId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  details: CarDetail[];
}
interface CarDetail {
  performaItemId: string;
  motorNo: string;
  modelNo: string;
  chassisNo: string;
}
interface CarPerforma {
  id: string;
  performaType: "customer" | "company";
  invoiceNumber: string;
  customerName?: string;
  onBehalfCompanyName?: string;
  toCompanyName?: string;
  customerId?: string;
  totalPayemntCollected?: number;
  totalPayemntUncollected?: number;
  remaningPercentile?: number;
  toCompanyId?: string;
  onBehalfCompanyId: string;
  companyAccountIds?: string[];
  cancellationPolicyIds?: string[];
  paymentMethodIds?: string[];
  specialInstructionIds?: string[];
  termAndConditionIds?: string[];
  isCashSales?: boolean;
  carItems: CarItem[];
  status?: string;
  daysUntilHardDelete: number;
  authorizedStatus?: boolean;
  approvedStatus?: boolean;
  checkedStatus?: boolean;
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

interface CarPerformaProps {
  entities: Record<string, CarPerforma>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllCarPerformas: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  deleteCarPerforma: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteCarPerformas: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const CarPerformaView: React.FC<CarPerformaProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllCarPerformas,
  deleteCarPerforma,
  multiSoftDeleteCarPerformas,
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
    | "attach"
    | "print"
    | "money"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedCarPerforma, setSelectedCarPerforma] =
    useState<CarPerforma | null>(null);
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
    .filter((performa) => {
      if (!searchQuery) return true;
      return (
        (performa.customerName &&
          performa.customerName
            .toLowerCase()
            .includes(searchQuery.toLowerCase())) ||
        (performa.invoiceNumber &&
          performa.invoiceNumber
            .toLowerCase()
            .includes(searchQuery.toLowerCase()))
      );
    });

  const refreshData = () => {
    fetchAllCarPerformas(onFetchAllSuccess, onFetchAllError, request);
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
    doc.text("Car Performa List", 14, 15);
    const headers = [["Invoice Number", "Customer Name"]];
    const data = dataSource.map((item) => [
      item.invoiceNumber,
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
      item.invoiceNumber,
      item.customerName || "",
    ]);
    const printContent = `
      <html>
        <head>
          <title>Car performa List</title>
          ${printStyles}
        </head>
        <body>
          <h1>Car Perfroma List</h1>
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
        document.body.removeChild(iframe);
      }, 300);
    };
    document.body.appendChild(iframe);
    iframe.contentDocument?.open();
    iframe.contentDocument?.write(printContent);
    iframe.contentDocument?.close();
  };

  const csvData = dataSource.map((item) => ({
    invoiceNumber: item.invoiceNumber,
    customerName: item.customerName || "",
  }));

  const csvHeaders = [
    { label: "Invoice Number", key: "invoiceNumber" },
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
      message: "Success Alert: Car Performa is successfully Deleted!",
      type: "success",
    });
  };

  const DeleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete Car Performa",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    deleteCarPerforma(id, DeleteSuccess, DeleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeleteCarPerformas(selectedRowKeys, DeleteSuccess, DeleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this Car Performa?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected car Performas?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch Car performa",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Invoice Number",
      dataIndex: "invoiceNumber",
      key: "invoiceNumber",
      sorter: (a: CarPerforma, b: CarPerforma) =>
        a.invoiceNumber.localeCompare(b.invoiceNumber),
    },
    {
      title: "Customer Name",
      dataIndex: "customerName",
      key: "customerName",
      sorter: (a: CarPerforma, b: CarPerforma) =>
        (a.customerName || "").localeCompare(b.customerName || ""),
    },
    {
      title: "Sister Company Name",
      dataIndex: "toCompanyName",
      key: "toCompanyName",
      sorter: (a: CarPerforma, b: CarPerforma) =>
        (a.toCompanyName || "").localeCompare(b.toCompanyName || ""),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: CarPerforma) => (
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
                    setSelectedCarPerforma(record);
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
                setSelectedCarPerforma(record);
                setViewMode("detail");
              }}
            />
          </Tooltip>

          {record.approvedStatus === true && (
            <>
              {record.status === "true" ? (
                <Tooltip title="Client Approval Status">
                  <Tag
                    color="#87d068"
                    style={{ cursor: "pointer" }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCarPerforma(record);
                      setViewMode("clientapproval");
                    }}
                  >
                    Client Accepted
                  </Tag>
                </Tooltip>
              ) : record.status === "false" ? (
                <Tooltip title="Client Approval Status">
                  <Tag color="#f50" style={{ cursor: "pointer" }}>
                    Client Rejected
                  </Tag>
                </Tooltip>
              ) : (
                <Tooltip title="ClientApproval">
                  <Button
                    type="text"
                    icon={<CheckCircleOutlined />}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCarPerforma(record);
                      setViewMode("clientapproval");
                    }}
                  />
                </Tooltip>
              )}
            </>
          )}
          {record.status === "true" && (
            <Tooltip title="Car Information">
              <Button
                type="text"
                icon={<BookOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCarPerforma(record);
                  setViewMode("attach");
                }}
              />
            </Tooltip>
          )}
          {((record.status === "true" && record.isCashSales === false) ||
            (record.status === "true" && record.remaningPercentile === 0)) && (
            <Tooltip title="Sales Attachment">
              <Button
                type="text"
                icon={<DownloadOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCarPerforma(record);
                  setViewMode("print");
                }}
              />
            </Tooltip>
          )}
          {record.status === "true" &&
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
                    setSelectedCarPerforma(record);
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

          {record.status != "true" && (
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
    getCheckboxProps: (record: CarPerforma) => ({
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
        title: "Car Performas",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New Car Performa",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit Car Performa`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `Car Performa Details`,
          },
        ];
      case "clientapproval":
        return [
          ...baseItems,
          {
            title: "Client Approval",
          },
        ];
      case "attach":
        return [
          ...baseItems,
          {
            title: "Car information",
          },
        ];
      case "print":
        return [
          ...baseItems,
          {
            title: "Sales Attachment",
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
        title="Car Performas"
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
                  setSelectedCarPerforma(null);
                  setViewMode("new");
                }}
              >
                Create Car Performa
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
                locale={{ emptyText: "No roles found" }}
                className="w-full"
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateCarPerforma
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
        {viewMode === "edit" && selectedCarPerforma && (
          <Update
            closeedit={() => setViewMode("list")}
            selectedCarperforma={selectedCarPerforma}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Car Perfroma updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedCarPerforma && (
          <DetailCarPerforma
            closeDetail={() => setViewMode("list")}
            selectedCarperforma={selectedCarPerforma}
            onSuccess={() => {
              refreshData(); // This will refresh the list data
              setNotify({
                isOpen: true,
                message: "Car Performa updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "attach" && selectedCarPerforma && (
          <CarPerformaSpecUpdate
            closeDetailattch={() => setViewMode("list")}
            selectedCarperforma={selectedCarPerforma}
          />
        )}
        {viewMode === "print" && selectedCarPerforma && (
          <DetailCarPerformaAttachment
            closeDetailattch={() => setViewMode("list")}
            selectedCarperforma={selectedCarPerforma}
          />
        )}
        {viewMode === "money" && selectedCarPerforma && (
          <PaymentCollection
            closeDetailattch={() => {
              setViewMode("list");
              refreshData();
            }}
            selectedCarperforma={selectedCarPerforma}
          />
        )}
        {viewMode === "clientapproval" && selectedCarPerforma && (
          <ClientApprovalCarPerforma
            closeApproval={() => setViewMode("list")}
            selectedCarperforma={selectedCarPerforma}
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
  entities: state.CARPERFORMA_REDUCER.entities,
  activeIds: state.CARPERFORMA_REDUCER.activeIds,
  loading: state.CARPERFORMA_REDUCER.loading,
  totalCount: state.CARPERFORMA_REDUCER.totalCount,
  trashCount: state.CARPERFORMA_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllCarPerformas: actionCreators.fetchAllCarPerformas,
  deleteCarPerforma: actionCreators.deleteCarPerforma,
  multiSoftDeleteCarPerformas: actionCreators.multiSoftDeleteCarPerformas,
  fetchCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(CarPerformaView);
