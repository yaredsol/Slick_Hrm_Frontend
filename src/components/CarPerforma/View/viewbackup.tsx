import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import * as actionCarPerformaCreators from "../../../state/actionCreators/carperformaAction";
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
import CreateCarPerforma from "../Create"; // Adjust path to your CreateCarPerforma component
import Recovery from "../Recovery"; // Assume a Recovery component for car performas
import Update from "../Edit"; // Assume an Update component for editing car performas
import DetailCarPerforma from "../Detail"; // Assume a Detail component for viewing car performa details
import type { MenuProps } from "antd";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface CarItem {
  carId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface CarPerforma {
  id: string;
  performaType: "customer" | "company";
  customerId?: string;
  toCompanyId?: string;
  onBehalfcompanyId: string;
  companyAccountIds?: string[];
  cancellationPolicyIds?: string[];
  paymentMethodIds?: string[];
  specialInstructionIds?: string[];
  termAndConditionIds?: string[];
  carItems: CarItem[];
  daysUntilHardDelete: number;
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
    "list" | "new" | "edit" | "detail" | "recover"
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

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((performa) => {
      if (!searchQuery) return true;
      return (
        performa.performaType
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        (performa.customerId &&
          performa.customerId
            .toLowerCase()
            .includes(searchQuery.toLowerCase())) ||
        (performa.toCompanyId &&
          performa.toCompanyId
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
    const headers = [
      ["Type", "Customer/Company ID", "Total Items", "Days Until Hard Delete"],
    ];
    const data = dataSource.map((item) => [
      item.performaType,
      item.performaType === "customer"
        ? item.customerId || "N/A"
        : item.toCompanyId || "N/A",
      item.carItems.length,
      item.daysUntilHardDelete,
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
    doc.save("car-performa-list.pdf");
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
      item.performaType,
      item.performaType === "customer"
        ? item.customerId || "N/A"
        : item.toCompanyId || "N/A",
      item.carItems.length,
      item.daysUntilHardDelete,
    ]);
    const printContent = `
      <html>
        <head>
          <title>Car Performa List</title>
          ${printStyles}
        </head>
        <body>
          <h1>Car Performa List</h1>
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Customer/Company ID</th>
                <th>Total Items</th>
                <th>Days Until Hard Delete</th>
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
        document.body.removeChild(iframe);
      }, 300);
    };
    document.body.appendChild(iframe);
    iframe.contentDocument?.open();
    iframe.contentDocument?.write(printContent);
    iframe.contentDocument?.close();
  };

  const csvData = dataSource.map((item) => ({
    performaType: item.performaType,
    customerOrCompanyId:
      item.performaType === "customer"
        ? item.customerId || "N/A"
        : item.toCompanyId || "N/A",
    totalItems: item.carItems.length,
    daysUntilHardDelete: item.daysUntilHardDelete,
  }));

  const csvHeaders = [
    { label: "Performa Type", key: "performaType" },
    { label: "Customer/Company ID", key: "customerOrCompanyId" },
    { label: "Total Items", key: "totalItems" },
    { label: "Days Until Hard Delete", key: "daysUntilHardDelete" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setRequest((prev) => ({
      ...prev,
      search: query,
      pageNumber: 1,
    }));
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
      message: action?.message || "Failed to delete car performa",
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
      title: "Are you sure you want to delete this car performa?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected car performas?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch car performas",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Performa Type",
      dataIndex: "performaType",
      key: "performaType",
      sorter: (a: CarPerforma, b: CarPerforma) =>
        a.performaType.localeCompare(b.performaType),
    },
    {
      title: "Customer/Company ID",
      key: "customerOrCompanyId",
      render: (_: any, record: CarPerforma) =>
        record.performaType === "customer"
          ? record.customerId || "N/A"
          : record.toCompanyId || "N/A",
    },
    {
      title: "Total Items",
      key: "totalItems",
      render: (_: any, record: CarPerforma) => record.carItems.length,
    },
    {
      title: "Days Until Hard Delete",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      sorter: (a: CarPerforma, b: CarPerforma) =>
        a.daysUntilHardDelete - b.daysUntilHardDelete,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: CarPerforma) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedCarPerforma(record);
              setViewMode("edit");
            }}
          />
          <Button
            type="text"
            icon={<InfoCircleOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedCarPerforma(record);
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
        filename="car-performa-list.csv"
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
              placeholder="Search by performa type, customer ID, or company ID"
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
                    `${range[0]}-${range[1]} of ${total} car performas`,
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
                locale={{ emptyText: "No car performas found" }}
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
              setViewMode("list");
            }}
          />
        )}
        {viewMode === "edit" && selectedCarPerforma && (
          <Update
            closeForm={() => setViewMode("list")}
            selectedCarPerforma={selectedCarPerforma}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Car Performa updated successfully!",
                type: "success",
              });
              setViewMode("list");
            }}
          />
        )}
        {viewMode === "detail" && selectedCarPerforma && (
          <DetailCarPerforma
            closeForm={() => setViewMode("list")}
            selectedCarPerforma={selectedCarPerforma}
          />
        )}
        {viewMode === "recover" && (
          <Recovery
            closeForm={() => setViewMode("list")}
            viewMode="recover"
            onSuccess={() => {
              refreshData();
              setViewMode("list");
            }}
          />
        )}
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  entities: state.CAR_PERFORMA_REDUCER.entities,
  activeIds: state.CAR_PERFORMA_REDUCER.activeIds,
  loading: state.CAR_PERFORMA_REDUCER.loading,
  totalCount: state.CAR_PERFORMA_REDUCER.totalCount,
  trashCount: state.CAR_PERFORMA_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllCarPerformas: actionCarPerformaCreators.fetchAllCarPerformas,
  deleteCarPerforma: actionCarPerformaCreators.deleteCarPerforma,
  multiSoftDeleteCarPerformas:
    actionCarPerformaCreators.multiSoftDeleteCarPerformas,
  fetchCount: actionCarPerformaCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(CarPerformaView);
