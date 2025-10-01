import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/carColorActions";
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
import CreateCarColor from "../Create";
import Recovery from "../Recovery";
import DetailCarColor from "../Detail";
import type { MenuProps } from "antd";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface CarColor {
  id: string;
  colorName: string;
  colorCode?: string;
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

interface CarColorProps {
  entities: Record<string, CarColor>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllCarColors: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  deleteCarColor: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteCarColors: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const CarColor: React.FC<CarColorProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllCarColors,
  deleteCarColor,
  multiSoftDeleteCarColors,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedCarColor, setSelectedCarColor] = useState<CarColor | null>(null);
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
    .map((id) => ({ 
      ...entities[id], 
      id,
      colorCode: entities[id].colorCode || 'Not specified'
    }))
    .filter((carColor) => {
      if (!searchQuery) return true;
      const searchLower = searchQuery.toLowerCase();
      return (
        carColor.colorName.toLowerCase().includes(searchLower) ||
        (carColor.colorCode && carColor.colorCode.toLowerCase().includes(searchLower))
      );
    });

  const refreshData = () => {
    fetchAllCarColors(onFetchAllSuccess, onFetchAllError, request);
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
    doc.text("Car Colors List", 14, 15);
    const headers = [["Color Name", "Color Code"]];
    const data = dataSource.map((item) => [
      item.colorName, 
      item.colorCode,
      // item.daysUntilHardDelete.toString()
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
    });
    doc.save("car-colors-list.pdf");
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
      item.colorName,
      item.colorCode,
      // item.daysUntilHardDelete.toString()
    ]);
    const printContent = `
      <html>
        <head>
          <title>Car Colors List</title>
          ${printStyles}
        </head>
        <body>
          <h1>Car Colors List</h1>
          <table>
            <thead>
              <tr>
                <th>Color Name</th>
                <th>Color Code</th>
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
    colorName: item.colorName,
    colorCode: item.colorCode,
    // daysUntilHardDelete: item.daysUntilHardDelete.toString()
  }));

  const csvHeaders = [
    { label: "Color Name", key: "colorName" },
    { label: "Color Code", key: "colorCode" },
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
      message: "Success Alert: Car Color is successfully Deleted!",
      type: "success",
    });
  };

  const deleteError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to delete car color",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    deleteCarColor(id, deleteSuccess, deleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeleteCarColors(selectedRowKeys, deleteSuccess, deleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this car color?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected car colors?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch car colors",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Color Name",
      dataIndex: "colorName",
      key: "colorName",
      sorter: (a: CarColor, b: CarColor) => a.colorName.localeCompare(b.colorName),
    },
    {
      title: "Color Code",
      dataIndex: "colorCode",
      key: "colorCode",
      render: (colorCode: string) => (
        colorCode === 'Not specified' ? 
          <span>Not specified</span> : 
          <Tag color={colorCode} style={{ color: 'black' }}>{colorCode}</Tag>
      ),
      sorter: (a: CarColor, b: CarColor) => 
        (a.colorCode || '').localeCompare(b.colorCode || ''),
    },
    // {
    //   title: "Days Until Delete",
    //   dataIndex: "daysUntilHardDelete",
    //   key: "daysUntilHardDelete",
    //   render: (days: number) => <span>{days} days</span>,
    //   sorter: (a: CarColor, b: CarColor) => 
    //     a.daysUntilHardDelete - b.daysUntilHardDelete,
    // },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: CarColor) => (
        <Space size="middle">
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCarColor(record);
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
                setSelectedCarColor(record);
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
        title: "Car Colors",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New Car Color",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit ${selectedCarColor?.colorName || "Car Color"}`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `${selectedCarColor?.colorName || "Car Color"} Details`,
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
        filename="car-colors-list.csv"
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
        title="Car Colors"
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
                  setSelectedCarColor(null);
                  setViewMode("new");
                }}
              >
                Create Car Color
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
              placeholder="Search by color name or code"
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
                    `${range[0]}-${range[1]} of ${total} car colors`,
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
                locale={{ emptyText: "No car colors found" }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateCarColor
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Car color created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedCarColor && (
          <CreateCarColor
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedCarColor={selectedCarColor}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Car color updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedCarColor && (
          <DetailCarColor
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedCarColor={selectedCarColor}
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
  entities: state.CARCOLOR_REDUCER.entities,
  activeIds: state.CARCOLOR_REDUCER.activeIds,
  loading: state.CARCOLOR_REDUCER.loading,
  totalCount: state.CARCOLOR_REDUCER.totalCount,
  trashCount: state.CARCOLOR_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllCarColors: actionCreators.fetchAllCarColors,
  deleteCarColor: actionCreators.deleteCarColor,
  multiSoftDeleteCarColors: actionCreators.multiSoftDeleteCarColors,
  fetchCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(CarColor);