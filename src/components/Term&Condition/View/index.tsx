import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/term&conditionAction";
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
import CreateTermAndCondition from "../Create";
import Recovery from "../Recovery";
import DetailTermAndCondition from "../Detail";
import type { MenuProps } from "antd";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";
import { TERM_AND_CONDITION } from "../../../state/actions/actionTerm&Condition";

interface TermAndConditionProps {
  entities: Record<string, TERM_AND_CONDITION>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllTermAndConditions: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  Delete: (
    id: string,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteTermAndConditions: (
    ids: string[],
    success: () => void,
    error: (error: any) => void
  ) => void;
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

const TermAndCondition: React.FC<TermAndConditionProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllTermAndConditions,
  Delete,
  multiSoftDeleteTermAndConditions,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const [selectedTerm, setSelectedTerm] = useState<TERM_AND_CONDITION | null>(
    null
  );
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 10,
    filters: [],
  });
  const [searchQuery, setSearchQuery] = useState("");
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
  const [api, contextHolder] = notification.useNotification();
  const csvLinkRef = useRef<any>(null);

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((item) => {
      if (!searchQuery) return true;
      return (
        item.termName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });

  const refreshData = () => {
    fetchAllTermAndConditions(onFetchAllSuccess, onFetchAllError, request);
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
    doc.text("Terms and Conditions", 14, 15);
    const headers = [["Term Name", "Description"]];
    const data = dataSource.map((item) => [item.termName, item.description]);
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
    doc.save("terms-and-conditions.pdf");
  };

  const handleExportCsv = () => {
    if (csvLinkRef.current) {
      csvLinkRef.current.link.click();
    }
  };

  const handlePrint = () => {
    const printStyles = `
      <style>
        body { margin: 0; font-family: Arial; }
        h1 { text-align: center; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #ddd; padding: 8px; }
        th { background-color: #f2f2f2; }
      </style>
    `;
    const rows = dataSource
      .map(
        (item) => `
      <tr>
        <td>${item.termName}</td>
        <td>${item.description}</td>
      </tr>`
      )
      .join("");
    const html = `
      <html>
        <head>
          <title>Terms and Conditions</title>
          ${printStyles}
        </head>
        <body>
          <h1>Terms and Conditions</h1>
          <table>
            <thead>
              <tr>
                <th>Term Name</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              ${rows}
            </tbody>
          </table>
        </body>
      </html>
    `;
    const win = window.open("", "_blank");
    if (win) {
      win.document.write(html);
      win.document.close();
      win.print();
    }
  };

  const csvData = dataSource.map((item) => ({
    termName: item.termName,
    description: item.description,
  }));

  const csvHeaders = [
    { label: "Term Name", key: "termName" },
    { label: "Description", key: "description" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setRequest((prev) => ({
      ...prev,
      pageNumber: 1,
    }));
  };

  const DeleteSuccess = () => {
    setSelectedRowKeys([]);
    refreshData();
    setNotify({
      isOpen: true,
      message: "Term and Condition deleted successfully!",
      type: "success",
    });
  };

  const DeleteError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to delete term and condition",
      type: "error",
    });
  };

  const onDelete = (id: string) => {
    Delete(id, DeleteSuccess, DeleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    multiSoftDeleteTermAndConditions(
      selectedRowKeys,
      DeleteSuccess,
      DeleteError
    );
  };

  const showDeleteConfirm = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this term?",
      subTitle:
        "The data will be in trash for 45 Days and can be restored.",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} terms?`,
      subTitle:
        "The data will be in trash for 45 Days and can be restored.",
      onConfirm: () => onBulkDelete(),
    });
  };

  const onFetchAllSuccess = () => {};
  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch terms and conditions",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Term Name",
      dataIndex: "termName",
      key: "termName",
      sorter: (a: TERM_AND_CONDITION, b: TERM_AND_CONDITION) =>
        a.termName.localeCompare(b.termName),
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      sorter: (a: TERM_AND_CONDITION, b: TERM_AND_CONDITION) =>
        a.description.localeCompare(b.description),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: TERM_AND_CONDITION) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => {
              setSelectedTerm(record);
              setViewMode("edit");
            }}
          />
          <Button
            type="text"
            icon={<InfoCircleOutlined />}
            onClick={() => {
              setSelectedTerm(record);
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

  const onSelectChange = (keys: React.Key[]) => {
    setSelectedRowKeys(keys.map(String));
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
        filename="terms-and-conditions.csv"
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
        title="Terms and Conditions"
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
                  setSelectedTerm(null);
                  setViewMode("new");
                }}
              >
                Create Term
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
              placeholder="Search by term name or description"
              prefix={<SearchOutlined />}
              onChange={(e) => onSearch(e.target.value)}
              style={{ marginBottom: 16, width: 300 }}
              allowClear
            />
            <Table
              loading={loading}
              rowKey="id"
              dataSource={dataSource}
              columns={columns}
              pagination={{
                current: pageNumber,
                pageSize,
                total: totalCount,
                onChange: (page, size) => {
                  setPageNumber(page);
                  setPageSize(size);
                  setRequest((prev) => ({
                    ...prev,
                    pageNumber: page,
                    pageSize: size,
                  }));
                },
                showTotal: (total, range) =>
                  `${range[0]}-${range[1]} of ${total} terms`,
                showSizeChanger: true,
                pageSizeOptions: ["10", "20", "50", "100"],
              }}
              rowSelection={rowSelection}
              locale={{ emptyText: "No terms found" }}
            />
          </>
        )}

        {viewMode === "new" && (
          <CreateTermAndCondition
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Term created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedTerm && (
          <CreateTermAndCondition
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedTermAndCondition={selectedTerm}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Term updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedTerm && (
          <DetailTermAndCondition
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedTermAndCondition={selectedTerm}
          />
        )}
        {viewMode === "recover" && (
          <Recovery
            closeedit={() => setViewMode("list")}
            viewMode="recover"
            onSuccess={() => refreshData()}
          />
        )}
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  entities: state.TERM_AND_CONDITION_REDUCER.entities,
  activeIds: state.TERM_AND_CONDITION_REDUCER.activeIds,
  loading: state.TERM_AND_CONDITION_REDUCER.loading,
  totalCount: state.TERM_AND_CONDITION_REDUCER.totalCount,
  trashCount: state.TERM_AND_CONDITION_REDUCER.trashCount,
});

const mapDispatchToProps = {
  fetchAllTermAndConditions: actionCreators.fetchAllTermAndConditions,
  Delete: actionCreators.deleteTermAndCondition,
  multiSoftDeleteTermAndConditions:
    actionCreators.multiSoftDeleteTermAndConditions,
  fetchCount: actionCreators.fetchTermAndConditionCount,
};

export default connect(mapStateToProps, mapDispatchToProps)(TermAndCondition);
