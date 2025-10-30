import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/carSaleActions";
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  notification,
  Dropdown,
  Modal,
  Tooltip,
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
  DollarOutlined,
  HomeOutlined,
  DownloadOutlined,
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import CreateCarSales from "../Create";
import EditCarSales from "../Edit";
import DetailCarSalesAttachment from "../attachement";
import RecoveryCarSales from "../Recovery";
import DetailCarSales from "../Detail";
import type { MenuProps } from "antd";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";
import PaymentCollection from "../PaymentCollection";

interface CarSales {
  id: string;
  carId: string;
  carName?: string;
  unitPrice: number;
  customerId: string;
  companyId: string;
  totalPrice: number;
  motorNo: string;
  modelNo: string;
  chassisNo: string;
  checkedStatus: boolean;
  approvedStatus: boolean;
  authorizedStatus: boolean;
  daysUntilHardDelete: number;
  totalPayemntCollected?: number;
  totalPayemntUncollected?: number;
  remaningPercentile?: number;
  carSalesNumber?: string;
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

interface CarSaleProps {
  entities: Record<string, CarSales>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCarSalesTrashCount: (
    onSuccess: () => void,
    onError: (error: any) => void
  ) => void;
  fetchAllCarSales: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  deleteCarSale: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteCarSales: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const CarSaleList: React.FC<CarSaleProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCarSalesTrashCount,
  trashCount,
  fetchAllCarSales,
  deleteCarSale,
  multiSoftDeleteCarSales,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover" | "money" | "print"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedCarSales, setSelectedCarSales] = useState<CarSales | null>(
    null
  );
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
    .filter((carsale) => {
      if (!searchQuery) return true;
      return (
        carsale.motorNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        carsale.chassisNo?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });

  const refreshData = () => {
    fetchAllCarSales(onFetchAllSuccess, onFetchAllError, request);
    fetchCarSalesTrashCount(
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
  }, [request, fetchCarSalesTrashCount]);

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
    doc.text("Car Sales List", 14, 15);

    const headers = [
      [
        "Car Sales Number",
        "Car Name",
        "Motor Number",
        "Chassis No",
        "Model Number",
        "Unit Price",
        "Total Price",
      ],
    ];

    // Updated data with more columns
    const data = dataSource.map((item) => [
      item.carSalesNumber || "-",
      item.carName || "-",
      item.motorNo,
      item.chassisNo || "-",
      item.modelNo || "-",
      `ETB ${(item.unitPrice ?? 0).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      `ETB ${((item.totalPrice ?? 0) * 1.15).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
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
      margin: { left: 10, right: 10 },
      tableWidth: "auto",
    });

    doc.save("car-sales-list.pdf");
  };
  const handleExportCsv = () => {
    if (csvLinkRef.current) {
      csvLinkRef.current.link.click();
    }
  };

  const handlePrint = () => {
    const printStyles = `
    <style>
      @page { 
        size: landscape;
        margin: 5mm; 
      }
      body { 
        margin: 0; 
        padding: 20px; 
        font-family: Arial, sans-serif;
      }
      h1 { 
        text-align: center; 
        margin-bottom: 20px; 
        color: #333;
      }
      table { 
        width: 100%; 
        border-collapse: collapse; 
        font-size: 12px;
      }
      th, td { 
        border: 1px solid #ddd; 
        padding: 8px; 
        text-align: left; 
        word-wrap: break-word;
      }
      th { 
        background-color: #f2f2f2; 
        font-weight: bold; 
        color: #333;
      }
      tr:nth-child(even) {
        background-color: #f9f9f9;
      }
      .no-print { 
        display: none; 
      }
      @media print {
        table { 
          font-size: 10px;
        }
        th, td {
          padding: 6px;
        }
      }
    </style>
  `;

    const currentData = dataSource.map((item) => [
      item.carSalesNumber || "-",
      item.carName || "-",
      item.motorNo,
      item.modelNo || "-",
      item.chassisNo || "-",
      `ETB ${(item.unitPrice ?? 0).toLocaleString()}`,
      `ETB ${((item.totalPrice ?? 0) * 1.15).toLocaleString()}`,
    ]);

    const printContent = `
    <html>
      <head>
        <title>Car Sales List</title>
        ${printStyles}
      </head>
      <body>
        <h1>Car Sales List</h1>
        <table>
          <thead>
            <tr>
              <th>Car Sales Number</th>
              <th>Car Name</th>
              <th>Motor Number</th>
              <th>Model Number</th>
              <th>Chassis Number</th>
              <th>Unit Price</th>
              <th>Total Price (incl. VAT)</th>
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
                <td>${row[5]}</td>
                <td>${row[6]}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
        </div>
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
    carSalesNumber: item.carSalesNumber,
    carName: item.carName,
    motorNo: item.motorNo,
    modelNo: item.modelNo,
    chassisNo: item.chassisNo,
    unitPrice: item.unitPrice,
    totalPrice: (item.totalPrice ?? 0) * 1.15,
    totalPayemntCollected: item.totalPayemntCollected,
    totalPayemntUncollected: item.totalPayemntUncollected,
    remaningPercentile: item.remaningPercentile,
    isCashSales: item.isCashSales ? "Yes" : "No",
  }));

  const csvHeaders = [
    { label: "Car Sales Number", key: "carSalesNumber" },
    { label: "Car Name", key: "carName" },
    { label: "Motor Number", key: "motorNo" },
    { label: "Model Number", key: "modelNo" },
    { label: "Chassis No", key: "chassisNo" },
    { label: "Unit Price (ETB)", key: "unitPrice" },
    { label: "Total Price incl. VAT (ETB)", key: "totalPrice" },
    { label: "Payment Collected (ETB)", key: "totalPayemntCollected" },
    { label: "Payment Uncollected (ETB)", key: "totalPayemntUncollected" },
    { label: "Remaining (%)", key: "remaningPercentile" },
    { label: "Cash Sales", key: "isCashSales" },
  ];
  const onSearch = (query: string) => {
    setSearchQuery(query);
    setRequest((prev) => ({
      ...prev,
      pageNumber: 1,
    }));
  };

  const deleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Success Alert: Car Sales is successfully Deleted!",
      type: "success",
    });
  };

  const deleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete car Sales",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    deleteCarSale(id, deleteSuccess, deleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeleteCarSales(selectedRowKeys, deleteSuccess, deleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this car Sales?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected car sales?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch car sales",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Car Sales Number",
      dataIndex: "carSalesNumber",
      key: "carSalesNumber",
      sorter: (a: CarSales, b: CarSales) =>
        a.carSalesNumber!.localeCompare(b.carSalesNumber!),
    },
    {
      title: "Car Name",
      dataIndex: "carName",
      key: "carName",
      sorter: (a: CarSales, b: CarSales) =>
        a.carName!.localeCompare(b.carName!),
    },
    {
      title: "Motor Number",
      dataIndex: "motorNo",
      key: "motorNo",
      sorter: (a: CarSales, b: CarSales) =>
        a.motorNo!.localeCompare(b.motorNo!),
    },
    {
      title: "Chassis No",
      dataIndex: "chassisNo",
      key: "chassisNo",
      sorter: (a: CarSales, b: CarSales) =>
        a.chassisNo!.localeCompare(b.chassisNo!),
    },
    {
      title: "Model Number",
      dataIndex: "modelNo",
      key: "modelNo",
      sorter: (a: CarSales, b: CarSales) =>
        a.modelNo!.localeCompare(b.modelNo!),
    },
    {
      title: "Unit Price",
      dataIndex: "unitPrice",
      key: "unitPrice",
      render: (amount: number | undefined) =>
        `ETB ${(amount ?? 0).toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`,
      sorter: (a: CarSales, b: CarSales) =>
        (a.unitPrice ?? 0) - (b.unitPrice ?? 0),
    },
    {
      title: "Total Price (incl. VAT)",
      dataIndex: "totalPrice",
      key: "totalPrice",
      render: (amount: number | undefined) => {
        const total = (amount ?? 0) * 1.15; // add 15% VAT
        return `ETB ${total.toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`;
      },
      sorter: (a: CarSales, b: CarSales) =>
        (a.unitPrice ?? 0) * 1.15 - (b.unitPrice ?? 0) * 1.15,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: CarSales) => (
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
                    setSelectedCarSales(record);
                    setViewMode("edit");
                  }}
                />
              </Tooltip>
            )}
          {record.approvedStatus === true &&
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
                    setSelectedCarSales(record);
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
          <Tooltip title="Detail">
            <Button
              type="text"
              icon={<InfoCircleOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCarSales(record);
                setViewMode("detail");
              }}
            />
          </Tooltip>
          {((record.approvedStatus === true && record.isCashSales === false) ||
            (record.approvedStatus === true &&
              record.isCashSales === true &&
              record.remaningPercentile === 0)) && (
            <Tooltip title="Sales Attachment">
              <Button
                type="text"
                icon={<DownloadOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCarSales(record);
                  setViewMode("print");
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
    getCheckboxProps: (record: CarSales) => ({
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
        title: "Car Sales",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New Car Sale",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit Car Sale`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `Car Sale Details`,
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
        filename="car-Sales-list.csv"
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
        title="Car Sales"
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
                  setSelectedCarSales(null);
                  setViewMode("new");
                }}
              >
                Create Car Sales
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
              placeholder="Search by sales number or description"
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
                    `${range[0]}-${range[1]} of ${total} car sales`,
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
                locale={{ emptyText: "No car brands found" }}
                className="w-full"
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateCarSales
            closeedit={() => setViewMode("list")}
            viewMode="new"
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Car Sales created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedCarSales && (
          <EditCarSales
            closeedit={() => setViewMode("list")}
            viewMode="edit"
            selectedCarSales={selectedCarSales}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Car Sales updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedCarSales && (
          <DetailCarSales
            closeedit={() => setViewMode("list")}
            selectedCarSales={selectedCarSales}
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
        {viewMode === "money" && selectedCarSales && (
          <PaymentCollection
            closeDetailattch={() => {
              setViewMode("list");
              refreshData();
            }}
            selectedCarsales={selectedCarSales}
          />
        )}
        {viewMode === "print" && selectedCarSales && (
          <DetailCarSalesAttachment
            closeDetailattch={() => setViewMode("list")}
            selectedCarSales={selectedCarSales}
          />
        )}
        {viewMode === "recover" && (
          <RecoveryCarSales
            closeRecovery={() => setViewMode("list")}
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
  entities: state.CARSALE_REDUCER.entities,
  activeIds: state.CARSALE_REDUCER.activeIds,
  loading: state.CARSALE_REDUCER.loading,
  totalCount: state.CARSALE_REDUCER.totalCount,
  trashCount: state.CARSALE_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllCarSales: actionCreators.fetchAllCarSales,
  deleteCarSale: actionCreators.deleteCarSale,
  multiSoftDeleteCarSales: actionCreators.multiSoftDeleteCarSales,
  fetchCarSalesTrashCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(CarSaleList);
