import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/specialinstractionAction";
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
  HomeOutlined,
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import CreateSpecialInstruction from "../Create";
import SpecialInstructionRecovery from "../Recovery";
import DetailSpecialInstruction from "../Detail";
import type { MenuProps } from "antd";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface SpecialInstruction {
  id: string;
  specialInstructionDescription: string;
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

interface SpecialInstructionProps {
  entities: Record<string, SpecialInstruction>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchSpecialInstructionTrashCount: (
    onSuccess: () => void,
    onError: (error: any) => void
  ) => void;
  fetchAllSpecialInstructions: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  deleteSpecialInstruction: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteSpecialInstructions: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
}

const SpecialInstructionList: React.FC<SpecialInstructionProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchSpecialInstructionTrashCount,
  trashCount,
  fetchAllSpecialInstructions,
  deleteSpecialInstruction,
  multiSoftDeleteSpecialInstructions,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedSpecialInstruction, setSelectedSpecialInstruction] = useState<SpecialInstruction | null>(null);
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
    .filter((specialInstruction) => {
      if (!searchQuery) return true;
      return specialInstruction.specialInstructionDescription.toLowerCase().includes(searchQuery.toLowerCase());
    });

  const refreshData = () => {
    fetchAllSpecialInstructions(onFetchAllSuccess, onFetchAllError, request);
    fetchSpecialInstructionTrashCount(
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
  }, [request, fetchSpecialInstructionTrashCount]);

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
    doc.text("Special Instructions List", 14, 15);
    const headers = [["Special Instruction Description"]];
    const data = dataSource.map((item) => [item.specialInstructionDescription]);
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
      },
    });
    doc.save("special-instructions-list.pdf");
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
    const currentData = dataSource.map((item) => [item.specialInstructionDescription]);
    const printContent = `
    <html>
      <head>
        <title>Special Instructions List</title>
        ${printStyles}
      </head>
      <body>
        <h1>Special Instructions List</h1>
        <table>
          <thead>
            <tr>
              <th>Special Instruction Description</th>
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
    specialInstructionDescription: item.specialInstructionDescription,
  }));

  const csvHeaders = [
    { label: "Special Instruction Description", key: "specialInstructionDescription" },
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
      message: "Success Alert: Special Instruction is successfully Deleted!",
      type: "success",
    });
  };

  const deleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete special instruction",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    deleteSpecialInstruction(id, deleteSuccess, deleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeleteSpecialInstructions(selectedRowKeys, deleteSuccess, deleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this special instruction?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected special instructions?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered and can be restored",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch special instructions",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Special Instruction Description",
      dataIndex: "specialInstructionDescription",
      key: "specialInstructionDescription",
      sorter: (a: SpecialInstruction, b: SpecialInstruction) => 
        a.specialInstructionDescription.localeCompare(b.specialInstructionDescription),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: SpecialInstruction) => (
        <Space size="middle">
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedSpecialInstruction(record);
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
                setSelectedSpecialInstruction(record);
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
        title: "Special Instraction",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New Special Instraction",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit Special Instraction Account`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `Special Instraction Details`,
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
        filename="special-instructions-list.csv"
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
        title="Special Instructions"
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
                  setSelectedSpecialInstruction(null);
                  setViewMode("new");
                }}
              >
                Create Special Instruction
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
              placeholder="Search by special instruction description"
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
                    `${range[0]}-${range[1]} of ${total} special instructions`,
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
                locale={{ emptyText: "No special instructions found" }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateSpecialInstruction
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Special instruction created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedSpecialInstruction && (
          <CreateSpecialInstruction
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedSpecialInstruction={selectedSpecialInstruction}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Special instruction updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedSpecialInstruction && (
          <DetailSpecialInstruction
            closeedit={() => setViewMode("list")}
            selectedSpecialInstruction={selectedSpecialInstruction}
          />
        )}
        {viewMode === "recover" && (
          <SpecialInstructionRecovery
            closeedit={() => setViewMode("list")}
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
  entities: state.SPECIALINSTRUCTION_REDUCER.entities,
  activeIds: state.SPECIALINSTRUCTION_REDUCER.activeIds,
  loading: state.SPECIALINSTRUCTION_REDUCER.loading,
  totalCount: state.SPECIALINSTRUCTION_REDUCER.totalCount,
  trashCount: state.SPECIALINSTRUCTION_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllSpecialInstructions: actionCreators.fetchAllSpecialInstructions,
  deleteSpecialInstruction: actionCreators.deleteSpecialInstruction,
  multiSoftDeleteSpecialInstructions: actionCreators.multiSoftDeleteSpecialInstructions,
  fetchSpecialInstructionTrashCount: actionCreators.fetchSpecialInstructionCount,
};

export default connect(mapStateToProps, mapActionsToProps)(SpecialInstructionList);