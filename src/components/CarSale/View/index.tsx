// components/CarSale/View/index.tsx

import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/carsaleActions";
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
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import CreateCarsale from "../Create";
import Recovery from "../Recovery";
import DetailCarsale from "../Detail";
import type { MenuProps } from "antd";
import { CAR_SALE } from "../../../state/actions/actionCarsale";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface CarSale extends CAR_SALE {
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

interface CarSaleProps {
  entities: Record<string, CAR_SALE>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllCarsales: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  Delete: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteCarsales: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const CarSaleView: React.FC<CarSaleProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllCarsales,
  Delete,
  multiSoftDeleteCarsales,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedCarsale, setSelectedCarsale] = useState<CarSale | null>(null);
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
    .filter((carsale) => {
      if (!searchQuery) return true;
      return (
        // carsale.carId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        carsale.carName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        carsale.modelNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        carsale.motorNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        carsale.chancyNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        carsale.unitPrice.toString().includes(searchQuery)
      );
    });

  const refreshData = () => {
    fetchAllCarsales(onFetchAllSuccess, onFetchAllError, request);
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

  // Format price with dollar sign and commas
  const formatPrice = (price: number) => {
    return `$ ${price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  };

  const handleExportPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Car Sales List", 14, 15);
    const headers = [["Car ID", "Car Name", "Model Number", "Motor Number", "Unit Price", "Chancy Number"]];
    const data = dataSource.map((item) => [
      // item.carId,
      item.carName || "N/A",
      item.modelNumber,
      item.motorNumber,
      formatPrice(item.unitPrice),
      item.chancyNumber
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
        5: { cellWidth: "auto" },
      },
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
      // item.carId,
      item.carName || "N/A",
      item.modelNumber,
      item.motorNumber,
      formatPrice(item.unitPrice),
      item.chancyNumber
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
              <th>Car ID</th>
              <th>Car Name</th>
              <th>Model Number</th>
              <th>Motor Number</th>
              <th>Unit Price</th>
              <th>Chancy Number</th>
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
    // carId: item.carId,
    carName: item.carName || "N/A",
    modelNumber: item.modelNumber,
    motorNumber: item.motorNumber,
    unitPrice: formatPrice(item.unitPrice),
    chancyNumber: item.chancyNumber,
  }));

  const csvHeaders = [
    // { label: "Car ID", key: "carId" },
    { label: "Car Name", key: "carName" },
    { label: "Model Number", key: "modelNumber" },
    { label: "Motor Number", key: "motorNumber" },
    { label: "Unit Price", key: "unitPrice" },
    { label: "Chancy Number", key: "chancyNumber" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
  };

  const DeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Success Alert: Car sale is successfully Deleted!",
      type: "success",
    });
  };

  const DeleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete car sale",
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
    multiSoftDeleteCarsales(selectedRowKeys, DeleteSuccess, DeleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this car sale?",
      subTitle: "The data will be moved to trash and can be recovered later",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected car sales?`,
      subTitle: "The data will be moved to trash and can be recovered later",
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
    // {
    //   title: "Car ID",
    //   dataIndex: "carId",
    //   key: "carId",
    //   sorter: (a: CarSale, b: CarSale) =>
    //     a.carId.localeCompare(b.carId),
    // },
    {
      title: "Car Name",
      dataIndex: "carName",
      key: "carName",
      sorter: (a: CarSale, b: CarSale) =>
        (a.carName || "").localeCompare(b.carName || ""),
    },
    {
      title: "Model Number",
      dataIndex: "modelNumber",
      key: "modelNumber",
      sorter: (a: CarSale, b: CarSale) =>
        a.modelNumber.localeCompare(b.modelNumber),
    },
    {
      title: "Motor Number",
      dataIndex: "motorNumber",
      key: "motorNumber",
      sorter: (a: CarSale, b: CarSale) =>
        a.motorNumber.localeCompare(b.motorNumber),
    },
    {
      title: "Unit Price",
      dataIndex: "unitPrice",
      key: "unitPrice",
      render: (price: number) => formatPrice(price),
      sorter: (a: CarSale, b: CarSale) =>
        a.unitPrice - b.unitPrice,
    },
    {
      title: "Chancy Number",
      dataIndex: "chancyNumber",
      key: "chancyNumber",
      sorter: (a: CarSale, b: CarSale) =>
        a.chancyNumber.localeCompare(b.chancyNumber),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: CarSale) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedCarsale(record);
              setViewMode("edit");
            }}
          />
          <Button
            type="text"
            icon={<InfoCircleOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedCarsale(record);
              setViewMode("detail");
            }}
          />
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              showDeleteConfirm(record.id);
            }}
          />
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

  return (
    <div className="appcontainer">
      {contextHolder}

      <CSVLink
        ref={csvLinkRef}
        data={csvData}
        headers={csvHeaders}
        filename="car-sales-list.csv"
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
                  setSelectedCarsale(null);
                  setViewMode("new");
                }}
              >
                Create Car Sale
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
              placeholder="Search by  car name, model number, motor number, or chancy number"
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
                locale={{ emptyText: "No car sales found" }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateCarsale
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Car sale created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedCarsale && (
          <CreateCarsale
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedCarsale={selectedCarsale}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Car sale updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedCarsale && (
          <DetailCarsale
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedCarsale={selectedCarsale}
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
  entities: state.CARSALE_REDUCER.entities,
  activeIds: state.CARSALE_REDUCER.activeIds,
  loading: state.CARSALE_REDUCER.loading,
  totalCount: state.CARSALE_REDUCER.totalCount,
  trashCount: state.CARSALE_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllCarsales: actionCreators.fetchAllCarsales,
  Delete: actionCreators.deleteCarsale,
  multiSoftDeleteCarsales: actionCreators.multiSoftDeleteCarsales,
  fetchCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(CarSaleView);