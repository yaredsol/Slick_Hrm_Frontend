import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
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
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import Recovery from "../Recovery";
import CreateSpecialInstruction from "../Create";
import DetailSpecialInstruction from "../Detail";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

import { SPECIALINSTRUCTION } from "../../../state/actions/actionSpecialinstraction";
import type { MenuProps } from "antd";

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
  entities: Record<string, SPECIALINSTRUCTION>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchSpecialInstructionCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllSpecialInstructions: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  Delete: (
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

const SpecialInstruction: React.FC<SpecialInstructionProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  trashCount,
  fetchSpecialInstructionCount,
  fetchAllSpecialInstructions,
  Delete,
  multiSoftDeleteSpecialInstructions,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [selectedItem, setSelectedItem] = useState<SPECIALINSTRUCTION | null>(null);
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

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((item) => {
      if (!searchQuery) return true;
      return (
        item.instructionName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.companyName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });

  const refreshData = () => {
    fetchAllSpecialInstructions(onFetchAllSuccess, onFetchAllError, request);
    fetchSpecialInstructionCount(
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
  }, [request]);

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
    const headers = [["Instruction Name", "Company", "Description"]];
    const data = dataSource.map((item) => [
      item.instructionName,
      item.companyName,
      item.instructionDescription,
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
    doc.save("special-instructions.pdf");
  };

  const handleExportCsv = () => {
    if (csvLinkRef.current) {
      csvLinkRef.current.link.click();
    }
  };

  const handlePrint = () => {
    const currentData = dataSource.map((item) => [
      item.instructionName,
      item.companyName,
      item.instructionDescription,
    ]);
    const printContent = `
      <html>
        <head>
          <title>Special Instructions</title>
          <style>
            body { font-family: Arial; padding: 20px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #ddd; padding: 8px; }
            th { background-color: #f2f2f2; }
          </style>
        </head>
        <body>
          <h1>Special Instructions</h1>
          <table>
            <thead>
              <tr>
                <th>Instruction Name</th>
                <th>Company</th>
                <th>Description</th>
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
    iframe.style.display = "none";
    document.body.appendChild(iframe);
    const doc = iframe.contentDocument;
    doc?.open();
    doc?.write(printContent);
    doc?.close();
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    document.body.removeChild(iframe);
  };

  const csvData = dataSource.map((item) => ({
    instructionName: item.instructionName,
    companyName: item.companyName,
    instructionDescription: item.instructionDescription,
  }));

  const csvHeaders = [
    { label: "Instruction Name", key: "instructionName" },
    { label: "Company", key: "companyName" },
    { label: "Description", key: "instructionDescription" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setRequest((prev) => ({
      ...prev,
      pageNumber: 1,
    }));
  };

  const onDelete = (id: string) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    Delete(id, DeleteSuccess, DeleteError);
  };

  const DeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Special Instruction deleted successfully!",
      type: "success",
    });
  };

  const DeleteError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to delete",
      type: "error",
    });
  };

  const onBulkDelete = () => {
    multiSoftDeleteSpecialInstructions(selectedRowKeys, DeleteSuccess, DeleteError);
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this special instruction?",
      subTitle:
        "The data will be in trash for 45 Days and can be recovered.",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected special instructions?`,
      subTitle:
        "The data will be in trash for 45 Days and can be recovered.",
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
      title: "Instruction Name",
      dataIndex: "instructionName",
      key: "instructionName",
      sorter: (a: SPECIALINSTRUCTION, b: SPECIALINSTRUCTION) =>
        a.instructionName.localeCompare(b.instructionName),
    },
    {
      title: "Company",
      dataIndex: "companyName",
      key: "companyName",
      sorter: (a: SPECIALINSTRUCTION, b: SPECIALINSTRUCTION) =>
        a.companyName.localeCompare(b.companyName),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: SPECIALINSTRUCTION) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => {
              setSelectedItem(record);
              setViewMode("edit");
            }}
          />
          <Button
            type="text"
            icon={<InfoCircleOutlined />}
            onClick={() => {
              setSelectedItem(record);
              setViewMode("detail");
            }}
          />
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => showDeleteConfirm(record.id)}
          />
        </Space>
      ),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: (keys: React.Key[]) => {
      setSelectedRowKeys(keys.map(String));
    },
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
        filename="special-instructions.csv"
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
                  setSelectedItem(null);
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
              placeholder="Search by instruction name or company"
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
                  pageSize,
                  total: totalCount,
                  showTotal: (total, range) =>
                    `${range[0]}-${range[1]} of ${total} instructions`,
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
        {viewMode === "edit" && selectedItem && (
          <CreateSpecialInstruction
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedSpecialInstruction={selectedItem}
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
        {viewMode === "detail" && selectedItem && (
          <DetailSpecialInstruction
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedSpecialInstruction={selectedItem}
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
  entities: state.SPECIALINSTRUCTION_REDUCER.entities,
  activeIds: state.SPECIALINSTRUCTION_REDUCER.activeIds,
  loading: state.SPECIALINSTRUCTION_REDUCER.loading,
  totalCount: state.SPECIALINSTRUCTION_REDUCER.totalCount,
  trashCount: state.SPECIALINSTRUCTION_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllSpecialInstructions: actionCreators.fetchAllSpecialInstructions,
  Delete: actionCreators.deleteSpecialInstruction,
  multiSoftDeleteSpecialInstructions: actionCreators.multiSoftDeleteSpecialInstructions,
  fetchSpecialInstructionCount: actionCreators.fetchSpecialInstructionCount,
};

export default connect(mapStateToProps, mapActionsToProps)(SpecialInstruction);
