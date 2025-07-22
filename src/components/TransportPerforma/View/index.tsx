import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/transportperformaAction"; // <-- adjust path & name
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
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";
import type { MenuProps } from "antd";

interface TransportPerforma {
  id: string;
  transportPerformaNo: string;
  transportDate: string;
  vehiclePlateNo: string;
  driverName: string;
  performedBy: string;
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

interface TransportPerformaProps {
  entities: Record<string, TransportPerforma>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (
    onSuccess: () => void,
    onError: (error: any) => void
  ) => void;
  fetchAllTransportPerformas: (
    success: () => void,
    error: (error: any) => void,
    request: any
  ) => void;
  Delete: (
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

const TransportPerforma: React.FC<TransportPerformaProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  trashCount,
  fetchCount,
  fetchAllTransportPerformas,
  Delete,
  multiSoftDeleteTransportPerformas,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedTransportPerforma, setSelectedTransportPerforma] = useState<
    TransportPerforma | null
  >(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [request, setRequest] = useState<any>({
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

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((item) => {
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        item.transportPerformaNo.toLowerCase().includes(q) ||
        item.vehiclePlateNo.toLowerCase().includes(q) ||
        item.driverName.toLowerCase().includes(q) ||
        item.performedBy.toLowerCase().includes(q)
      );
    });

  const refreshData = () => {
    fetchAllTransportPerformas(onFetchAllSuccess, onFetchAllError, request);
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
    doc.text("Transport Performa List", 14, 15);
    const headers = [
      [
        "Performa No",
        "Date",
        "Vehicle Plate No",
        "Driver Name",
        "Performed By",
      ],
    ];
    const data = dataSource.map((item) => [
      item.transportPerformaNo,
      item.transportDate,
      item.vehiclePlateNo,
      item.driverName,
      item.performedBy,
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
      },
    });
    doc.save("transport-performa-list.pdf");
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
      item.transportPerformaNo,
      item.transportDate,
      item.vehiclePlateNo,
      item.driverName,
      item.performedBy,
    ]);
    const printContent = `
      <html>
        <head>
          <title>Transport Performa List</title>
          ${printStyles}
        </head>
        <body>
          <h1>Transport Performa List</h1>
          <table>
            <thead>
              <tr>
                <th>Performa No</th>
                <th>Date</th>
                <th>Vehicle Plate No</th>
                <th>Driver Name</th>
                <th>Performed By</th>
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
    transportPerformaNo: item.transportPerformaNo,
    transportDate: item.transportDate,
    vehiclePlateNo: item.vehiclePlateNo,
    driverName: item.driverName,
    performedBy: item.performedBy,
  }));

  const csvHeaders = [
    { label: "Performa No", key: "transportPerformaNo" },
    { label: "Date", key: "transportDate" },
    { label: "Vehicle Plate No", key: "vehiclePlateNo" },
    { label: "Driver Name", key: "driverName" },
    { label: "Performed By", key: "performedBy" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setRequest((prev: any) => ({
      ...prev,
      pageNumber: 1,
    }));
  };

  const DeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Success Alert: Transport Performa deleted successfully!",
      type: "success",
    });
  };

  const DeleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete transport performa",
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
    multiSoftDeleteTransportPerformas(selectedRowKeys, DeleteSuccess, DeleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this transport performa?",
      subTitle:
        "The data will be in trash for the configured days and can be recovered and restored.",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected transport performas?`,
      subTitle:
        "The data will be in trash for the configured days and can be recovered and restored.",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch transport performas",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Performa No",
      dataIndex: "transportPerformaNo",
      key: "transportPerformaNo",
      sorter: (a: TransportPerforma, b: TransportPerforma) =>
        a.transportPerformaNo.localeCompare(b.transportPerformaNo),
    },
    {
      title: "Date",
      dataIndex: "transportDate",
      key: "transportDate",
      sorter: (a: TransportPerforma, b: TransportPerforma) =>
        a.transportDate.localeCompare(b.transportDate),
    },
    {
      title: "Vehicle Plate No",
      dataIndex: "vehiclePlateNo",
      key: "vehiclePlateNo",
      sorter: (a: TransportPerforma, b: TransportPerforma) =>
        a.vehiclePlateNo.localeCompare(b.vehiclePlateNo),
    },
    {
      title: "Driver Name",
      dataIndex: "driverName",
      key: "driverName",
      sorter: (a: TransportPerforma, b: TransportPerforma) =>
        a.driverName.localeCompare(b.driverName),
    },
    {
      title: "Performed By",
      dataIndex: "performedBy",
      key: "performedBy",
      sorter: (a: TransportPerforma, b: TransportPerforma) =>
        a.performedBy.localeCompare(b.performedBy),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: TransportPerforma) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedTransportPerforma(record);
              setViewMode("edit");
            }}
          />
          <Button
            type="text"
            icon={<InfoCircleOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedTransportPerforma(record);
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
        filename="transport-performa-list.csv"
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
        title="Transport Performa"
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
                  setSelectedTransportPerforma(null);
                  setViewMode("new");
                }}
              >
                Create Transport Performa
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
              placeholder="Search by performa no, vehicle plate, driver or performed by"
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
                    `${range[0]}-${range[1]} of ${total} transport performas`,
                  onChange: (page, size) => {
                    setPageNumber(page);
                    setPageSize(size);
                    setRequest((prev: any) => ({
                      ...prev,
                      pageNumber: page,
                      pageSize: size,
                    }));
                  },
                  showSizeChanger: true,
                  pageSizeOptions: ["10", "20", "50", "100"],
                }}
                rowSelection={rowSelection}
                locale={{ emptyText: "No transport performas found" }}
              />
            </div>
          </>
        )}

        {/* 
          For viewMode === 'new', 'edit', 'detail', 'recover' 
          you should create & import corresponding components similar to CreateCampus, DetailCampus, Recovery
          e.g. CreateTransportPerforma, DetailTransportPerforma, RecoveryTransportPerforma 
          and render here, passing props similarly. 
          For now, I'll just leave placeholders. 
        */}

        {viewMode === "new" && (
          <div>
            {/* TODO: Replace with your CreateTransportPerforma component */}
            <h3>New Transport Performa form goes here</h3>
            <Button onClick={() => setViewMode("list")}>Cancel</Button>
          </div>
        )}

        {viewMode === "edit" && selectedTransportPerforma && (
          <div>
            {/* TODO: Replace with your EditTransportPerforma component */}
            <h3>Edit Transport Performa form goes here</h3>
            <Button onClick={() => setViewMode("list")}>Cancel</Button>
          </div>
        )}

        {viewMode === "detail" && selectedTransportPerforma && (
          <div>
            {/* TODO: Replace with your DetailTransportPerforma component */}
            <h3>Detail Transport Performa view goes here</h3>
            <Button onClick={() => setViewMode("list")}>Close</Button>
          </div>
        )}

        {viewMode === "recover" && (
          <div>
            {/* TODO: Replace with your RecoveryTransportPerforma component */}
            <h3>Recovery view goes here</h3>
            <Button onClick={() => setViewMode("list")}>Close</Button>
          </div>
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
  Delete: actionCreators.deleteTransportPerforma,
  multiSoftDeleteTransportPerformas:
    actionCreators.multiSoftDeleteTransportPerformas,
  fetchCount: actionCreators.fetchCount,
};

export default connect(mapStateToProps, mapActionsToProps)(TransportPerforma);
