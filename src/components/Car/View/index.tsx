import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/carActions";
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
  Menu,
  Checkbox,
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
  EyeOutlined,
  SettingOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import CreateCar from "../Create";
import CarRecovery from "../Recovery";
import DetailCar from "../Detail";
import type { MenuProps } from "antd";
import { CAR } from "../../../state/actions/actionCar";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface Car extends CAR {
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

interface CarProps {
  entities: Record<string, CAR>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCarCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllCars: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  deleteCar: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteCars: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

// Local storage key for column visibility
const COLUMN_VISIBILITY_KEY = "carTableColumnVisibility";

const CarView: React.FC<CarProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCarCount,
  trashCount,
  fetchAllCars,
  deleteCar,
  multiSoftDeleteCars,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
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
  const [columnVisibility, setColumnVisibility] = useState<
    Record<string, boolean>
  >({});
  const navigate = useNavigate();

  // Initialize column visibility from localStorage or default to all hidden except actions
  useEffect(() => {
    const savedVisibility = localStorage.getItem(COLUMN_VISIBILITY_KEY);
    if (savedVisibility) {
      setColumnVisibility(JSON.parse(savedVisibility));
    } else {
      // Default all columns to hidden except actions
      const defaultVisibility = allColumns.reduce((acc, col) => {
        acc[col.key] = col.key === "actions";
        acc[col.key] = col.key === "carName";
        acc[col.key] = col.key === "carShortName";
        acc[col.key] = col.key === "year";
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
    .filter((car) => {
      if (!searchQuery) return true;
      return (
        car.carName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.carShortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (car.year && car.year.toString().includes(searchQuery)) ||
        (car.CarBrandId &&
          car.CarBrandId.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    });

  const refreshData = () => {
    fetchAllCars(onFetchAllSuccess, onFetchAllError, request);
    fetchCarCount(
      () => {},
      (error) => {
        setNotify({
          isOpen: true,
          message: error || "Failed to fetch car trash count",
          type: "error",
        });
      }
    );
  };

  useEffect(() => {
    refreshData();
  }, [request, fetchCarCount]);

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
    const doc = new jsPDF({ orientation: "landscape" });
    doc.setFontSize(18);
    doc.text("Cars List", 14, 15);

    const headers = [
      [
        "Car Name",
        "Short Name",
        "Year",
        "Brand",
        "Body Type",
        "Color",
        "Drive Type",
        "Fuel Type",
        "Engine Description",
        "Battery Capacity",
        "Battery Fuel Range",
        "Top Speed",
        "Transmission",
        "No Of Seat",
        "Other Spec",
      ],
    ];

    const data = dataSource.map((item) => [
      item.carName || "N/A",
      item.carShortName || "N/A",
      item.year?.toString() || "N/A",
      item.brandName || "N/A",
      item.carBodyTypeName || "N/A",
      item.colorName || "N/A",
      item.driveTypeName || "N/A",
      item.fuelTypeName || "N/A",
      item.engineDescription || "N/A",
      item.batteryCapacity?.toString() || "N/A",
      item.batteryFuelRange?.toString() || "N/A",
      item.topSpeed?.toString() || "N/A",
      item.transmission || "N/A",
      item.noOfSeat?.toString() || "N/A",
      item.otherSpec || "N/A",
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
        fontSize: 9,
        cellPadding: 3,
        overflow: "linebreak",
      },
      columnStyles: headers[0].reduce((acc, _, idx) => {
        acc[idx] = { cellWidth: "auto" };
        return acc;
      }, {} as Record<number, any>),
    });

    doc.save("cars-list.pdf");
  };

  const handleExportCsv = () => {
    if (csvLinkRef.current) {
      csvLinkRef.current.link.click();
    }
  };

  const handlePrint = () => {
    const printStyles = `
    <style>
      @page { size: landscape; margin: 5mm; }
      body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
      h1 { text-align: center; margin-bottom: 20px; }
      table { width: 100%; border-collapse: collapse; }
      th, td { border: 1px solid #ddd; padding: 6px; text-align: left; font-size: 10px; }
      th { background-color: #f2f2f2; font-weight: bold; }
    </style>
  `;

    const headers = [
      "Car Name",
      "Short Name",
      "Year",
      "Brand",
      "Color",
      "Drive Type",
      "Fuel Type",
      "Engine Description",
      "Battery Capacity",
      "Battery Fuel Range",
      "Top Speed",
      "Transmission",
      "No Of Seat",
      "Other Spec",
    ];

    const currentData = dataSource.map((item) =>
      [
        item.carName || "N/A",
        item.carShortName || "N/A",
        item.year?.toString() || "N/A",
        item.carBodyTypeName || "N/A",
        item.colorName || "N/A",
        item.driveTypeName || "N/A",
        item.fuelTypeName || "N/A",
        item.engineDescription || "N/A",
        item.batteryCapacity?.toString() || "N/A",
        item.batteryFuelRange?.toString() || "N/A",
        item.topSpeed?.toString() || "N/A",
        item.transmission || "N/A",
        item.noOfSeat?.toString() || "N/A",
        item.otherSpec || "N/A",
      ].slice(0, headers.length)
    );

    const printContent = `
    <html>
      <head>
        <title>Cars List</title>
        ${printStyles}
      </head>
      <body>
        <h1>Cars List</h1>
        <table>
          <thead>
            <tr>
              ${headers.map((h) => `<th>${h}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${currentData
              .map(
                (row) =>
                  `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`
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
    carName: item.carName || "N/A",
    carShortName: item.carShortName || "N/A",
    Year: item.year?.toString() || "N/A",
    Brand: item.carBodyTypeName || "N/A",
    Color: item.colorName || "N/A",
    DriveType: item.driveTypeName || "N/A",
    FuelType: item.fuelTypeName || "N/A",
    EngineDescription: item.engineDescription || "N/A",
    BatteryCapacity: item.batteryCapacity?.toString() || "N/A",
    BatteryFuelRange: item.batteryFuelRange?.toString() || "N/A",
    TopSpeed: item.topSpeed?.toString() || "N/A",
    Transmission: item.transmission || "N/A",
    NoOfSeat: item.noOfSeat?.toString() || "N/A",
    OtherSpec: item.otherSpec || "N/A",
  }));

  const csvHeaders = [
    { label: "Car Name", key: "carName" },
    { label: "Short Name", key: "carShortName" },
    { label: "Year", key: "Year" },
    { label: "Brand", key: "Brand" },
    { label: "Color", key: "Color" },
    { label: "Drive Type", key: "DriveType" },
    { label: "Fuel Type", key: "FuelTypeName" },
    { label: "Engine Description", key: "EngineDescription" },
    { label: "Battery Capacity", key: "BatteryCapacity" },
    { label: "Battery Fuel Range", key: "BatteryFuelRange" },
    { label: "Top Speed", key: "TopSpeed" },
    { label: "Transmission", key: "Transmission" },
    { label: "No Of Seat", key: "NoOfSeat" },
    { label: "Other Spec", key: "OtherSpec" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setRequest((prev) => ({
      ...prev,
      pageNumber: 1,
    }));
  };

  const onDeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Success Alert: Car is successfully Deleted!",
      type: "success",
    });
  };

  const onDeleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete car",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    deleteCar(id, onDeleteSuccess, onDeleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeleteCars(selectedRowKeys, onDeleteSuccess, onDeleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this car?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected cars?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch cars",
      type: "error",
    });
  };

  // Define all possible columns
  const allColumns = [
    {
      title: "Car Name",
      dataIndex: "carName",
      key: "carName",
      sorter: (a: Car, b: Car) => a.carName.localeCompare(b.carName),
    },
    {
      title: "Short Name",
      dataIndex: "carShortName",
      key: "carShortName",
      sorter: (a: Car, b: Car) => a.carShortName.localeCompare(b.carShortName),
    },
    {
      title: "Year",
      dataIndex: "year",
      key: "year",
      sorter: (a: Car, b: Car) => (a.year || "").localeCompare(b.year || ""),
    },
    {
      title: "Transmission",
      dataIndex: "transmission",
      key: "transmission",
      sorter: (a: Car, b: Car) =>
        (a.transmission || "").localeCompare(b.transmission || ""),
    },
    {
      title: "Car Body Type",
      dataIndex: "carBodyTypeName",
      key: "carBodyTypeName",
      sorter: (a: Car, b: Car) =>
        (a.carBodyTypeName || "").localeCompare(b.carBodyTypeName || ""),
    },
    {
      title: "Brand Name",
      dataIndex: "brandName",
      key: "brandName",
      sorter: (a: Car, b: Car) =>
        (a.brandName || "").localeCompare(b.brandName || ""),
    },
    {
      title: "color Name",
      dataIndex: "colorName",
      key: "colorName",
      sorter: (a: Car, b: Car) =>
        (a.colorName || "").localeCompare(b.colorName || ""),
    },
    {
      title: "Drive Type",
      dataIndex: "driveTypeName",
      key: "driveTypeName",
      sorter: (a: Car, b: Car) =>
        (a.driveTypeName || "").localeCompare(b.driveTypeName || ""),
    },
    {
      title: "Battery Capacity",
      dataIndex: "batteryCapacity",
      key: "batteryCapacity",
      sorter: (a: Car, b: Car) =>
        (a.batteryCapacity || "").localeCompare(b.batteryCapacity || ""),
    },
    {
      title: "Battery Fuel Range",
      dataIndex: "batteryFuelRange",
      key: "batteryFuelRange",
      sorter: (a: Car, b: Car) =>
        (a.batteryFuelRange || "").localeCompare(b.batteryFuelRange || ""),
    },
    {
      title: "Top Speed",
      dataIndex: "topSpeed",
      key: "topSpeed",
      sorter: (a: Car, b: Car) =>
        (a.topSpeed || "").localeCompare(b.topSpeed || ""),
    },
    {
      title: "No of Seat",
      dataIndex: "noOfSeat",
      key: "noOfSeat",
      sorter: (a: Car, b: Car) =>
        (a.noOfSeat || "").localeCompare(b.noOfSeat || ""),
    },
    {
      title: "Other Spec",
      dataIndex: "otherSpec",
      key: "otherSpec",
      sorter: (a: Car, b: Car) =>
        (a.otherSpec || "").localeCompare(b.otherSpec || ""),
    },
    {
      title: "Actions",
      key: "actions",
      fixed: "right" as const,
      render: (_: any, record: Car) => (
        <Space size="middle">
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCar(record);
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
                setSelectedCar(record);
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
      // Always show actions column
      if (col.key === "actions") return true;
      if (col.key === "carName") return true;
      if (col.key === "carShortName") return true;
      if (col.key === "year") return true;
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
        if (column.key === "actions") return null; // Skip actions column
        if (column.key === "carName") return null; // Skip actions column
        if (column.key === "carShortName") return null; // Skip actions column
        if (column.key === "year") return null; // Skip actions column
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
        title: "Cars",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New Car",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit ${selectedCar?.carName || "Car"}`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `${selectedCar?.carName || "Car"} Details`,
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
        filename="cars-list.csv"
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
        title="Cars"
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
                  setSelectedCar(null);
                  setViewMode("new");
                }}
              >
                Create Car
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
              placeholder="Search by car name, short name, or year"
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
                columns={getVisibleColumns()}
                pagination={{
                  current: pageNumber,
                  pageSize: pageSize,
                  total: totalCount,
                  showTotal: (total, range) =>
                    `${range[0]}-${range[1]} of ${total} cars`,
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
                locale={{ emptyText: "No cars found" }}
                scroll={{ x: true }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateCar
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Car created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedCar && (
          <CreateCar
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedCar={selectedCar}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Car updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedCar && (
          <DetailCar
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedCar={selectedCar}
          />
        )}
        {viewMode === "recover" && (
          <CarRecovery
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
  entities: state.CAR_REDUCER.entities,
  activeIds: state.CAR_REDUCER.activeIds,
  loading: state.CAR_REDUCER.loading,
  totalCount: state.CAR_REDUCER.totalCount,
  trashCount: state.CAR_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllCars: actionCreators.fetchAllCars,
  deleteCar: actionCreators.deleteCar,
  multiSoftDeleteCars: actionCreators.multiSoftDeleteCars,
  fetchCarCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(CarView);
