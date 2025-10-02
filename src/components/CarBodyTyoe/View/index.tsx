import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/carBodyTypeActions";
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  notification,
  Dropdown,
  Modal,
  Tag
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
import CreateCarBodyType from "../Create";
import Recovery from "../Recovery";
import DetailCarBodyType from "../Detail";
import type { MenuProps } from "antd";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface CarBodyType {
  id: string;
  carBodyTypeName: string;
  daysUntilHardDelete: number;
  [key: string]: any;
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

interface CarBodyTypeProps {
  entities: Record<string, CarBodyType>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllCarBodyTypes: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  deleteCarBodyType: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteCarBodyTypes: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const CarBodyType: React.FC<CarBodyTypeProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllCarBodyTypes,
  deleteCarBodyType,
  multiSoftDeleteCarBodyTypes,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedCarBodyType, setSelectedCarBodyType] = useState<CarBodyType | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 10,
    // filters: [],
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
    .map((id) => ({ 
      ...entities[id], 
      id
    }))
    .filter((carBodyType) => {
      if (!searchQuery) return true;
      return carBodyType.carBodyTypeName.toLowerCase().includes(searchQuery.toLowerCase());
    });

  const refreshData = () => {
    fetchAllCarBodyTypes(onFetchAllSuccess, onFetchAllError, request);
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
    doc.text("Car Body Types List", 14, 15);
    // const headers = [["Car Body Type Name", "Days Until Delete"]];
    const data = dataSource.map((item) => [
      item.carBodyTypeName,
      // item.daysUntilHardDelete.toString()
    ]);
    autoTable(doc, {
      // head: headers,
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
    });
    doc.save("car-body-types-list.pdf");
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
      </style>
    `;
    const currentData = dataSource.map((item) => [
      item.carBodyTypeName,
      // item.daysUntilHardDelete.toString()
    ]);
    const printContent = `
      <html>
        <head>
          <title>Car Body Types List</title>
          ${printStyles}
        </head>
        <body>
          <h1>Car Body Types List</h1>
          <table>
            <thead>
              <tr>
                <th>Car Body Type Name</th>
              </tr>
            </thead>
            <tbody>
              ${currentData
                .map(
                  (row) => `
                <tr>
                  <td>${row[0]}</td>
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
    carBodyTypeName: item.carBodyTypeName,
    // daysUntilHardDelete: item.daysUntilHardDelete.toString()
  }));

  const csvHeaders = [
    { label: "Car Body Type Name", key: "carBodyTypeName" },
    // { label: "Days Until Delete", key: "daysUntilHardDelete" }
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
      message: "Car body type successfully deleted!",
      type: "success",
    });
  };

  const deleteError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to delete car body type",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    deleteCarBodyType(id, deleteSuccess, deleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeleteCarBodyTypes(selectedRowKeys, deleteSuccess, deleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Delete Car Body Type",
      subTitle: "Are you sure you want to delete this car body type?",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Delete ${selectedRowKeys.length} Car Body Types`,
      subTitle: "Are you sure you want to delete the selected car body types?",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch car body types",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Car Body Type",
      dataIndex: "carBodyTypeName",
      key: "carBodyTypeName",
      sorter: (a: CarBodyType, b: CarBodyType) =>
        a.carBodyTypeName.localeCompare(b.carBodyTypeName),
    },
    // {
    //   title: "Days Until Delete",
    //   dataIndex: "daysUntilHardDelete",
    //   key: "daysUntilHardDelete",
    //   render: (days: number) => <span>{days} days</span>,
    //   sorter: (a: CarBodyType, b: CarBodyType) =>
    //     a.daysUntilHardDelete - b.daysUntilHardDelete,
    // },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: CarBodyType) => (
        <Space size="middle">
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCarBodyType(record);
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
                setSelectedCarBodyType(record);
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
        title: "Car Body Types",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New Car Body Type",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit ${selectedCarBodyType?.carBodyTypeName || "Car Body Type"}`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `${selectedCarBodyType?.carBodyTypeName || "Car Body Type"} Details`,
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
        filename="car-body-types-list.csv"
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
        okText="Confirm"
        okType="danger"
        cancelText="Cancel"
      >
        <p>{confirmDialog.subTitle}</p>
      </Modal>

      <Card
        title="Car Body Types"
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
                  setSelectedCarBodyType(null);
                  setViewMode("new");
                }}
              >
                Create
              </Button>
              {selectedRowKeys.length > 0 && (
                <Button
                  type="primary"
                  danger
                  onClick={showBulkDeleteConfirm}
                >
                  Delete Selected ({selectedRowKeys.length})
                </Button>
              )}
              <Button
                type="primary"
                icon={<RestOutlined />}
                onClick={() => setViewMode("recover")}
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
              placeholder="Search by name"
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
                    `${range[0]}-${range[1]} of ${total} items`,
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
                locale={{ emptyText: "No car body types found" }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateCarBodyType
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Car body type created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedCarBodyType && (
          <CreateCarBodyType
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedCarBodyType={selectedCarBodyType}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Car body type updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedCarBodyType && (
          <DetailCarBodyType
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedCarBodyType={selectedCarBodyType}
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
  entities: state.CARBODYTYPE_REDUCER.entities,
  activeIds: state.CARBODYTYPE_REDUCER.activeIds,
  loading: state.CARBODYTYPE_REDUCER.loading,
  totalCount: state.CARBODYTYPE_REDUCER.totalCount,
  trashCount: state.CARBODYTYPE_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllCarBodyTypes: actionCreators.fetchAllCarBodyTypes,
  deleteCarBodyType: actionCreators.deleteCarBodyType,
  multiSoftDeleteCarBodyTypes: actionCreators.multiSoftDeleteCarBodyTypes,
  fetchCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(CarBodyType);