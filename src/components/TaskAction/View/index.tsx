import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { taskActionActions } from "../../../state/actionCreators/taskactionActions";
import { Card, Table, Button, Input, Space, notification, Dropdown } from "antd";
import { CloseCircleOutlined, SearchOutlined, DownOutlined, FilePdfOutlined, FileExcelOutlined, PlusOutlined, InfoCircleOutlined, PrinterOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import CreateTaskAction from "../Create";
import DetailTaskAction from "../Detail";
import type { MenuProps } from "antd";
import { TASKACTION } from "../../../state/actions/actionTaskAction";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface TaskAction extends TASKACTION {
  key: string;
}

interface NotifyState {
  isOpen: boolean;
  message: string;
  type: "success" | "error" | "info" | "warning";
}

interface TaskActionProps {
  entities: Record<number, TASKACTION>;
  activeIds: number[];
  loading: boolean;
  totalCount: number;
  fetchAll: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  fetch: (onSuccess: () => void, onError: (error: any) => void) => void;
  create: (
    data: TASKACTION,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => void;
  fetchById: (
    id: string,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => void;
}

const TaskActionComponent: React.FC<TaskActionProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchAll,
  fetch,
  create,
  fetchById,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<"list" | "new" | "detail">("list");
  const [selectedTaskAction, setSelectedTaskAction] = useState<TaskAction | null>(null);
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
  const [searchQuery, setSearchQuery] = useState("");
  const [api, contextHolder] = notification.useNotification();
  const csvLinkRef = useRef<any>(null);

  const dataSource = activeIds
    .map((id) => {
      const entity = entities[id];
      return {
        ...entity,
        key: id.toString(),
        id,
      };
    })
    .filter((item) => {
      if (!searchQuery) return true;
      return (
        item.actionName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.actionDesciption?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
      );
    });

  const refreshData = () => {
    fetchAll(onFetchAllSuccess, onFetchAllError, request);
  };

  const onFetchAllSuccess = () => {};
  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error || "Failed to fetch task actions",
      type: "error",
    });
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
  }, [notify]);

  // Export handlers
  const handleExportPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Task Actions List", 14, 15);
    const headers = [["Action Name", "Description"]];
    const data = dataSource.map((item) => [item.actionName, item.actionDesciption || '']);
    autoTable(doc, {
      head: headers,
      body: data,
      startY: 25,
      theme: "grid",
    });
    doc.save("task-actions-list.pdf");
  };

  const handleExportCsv = () => {
    csvLinkRef.current?.link.click();
  };

  const handlePrint = () => {
    const content = dataSource
      .map((item) => `<tr><td>${item.actionName}</td><td>${item.actionDesciption || ''}</td></tr>`)
      .join("");
    const win = window.open("", "_blank");
    win?.document.write(`
      <html>
        <head><title>Print</title></head>
        <body>
          <h1>Task Actions List</h1>
          <table border="1">
            <tr><th>Action Name</th><th>Description</th></tr>
            ${content}
          </table>
        </body>
      </html>
    `);
    win?.print();
    win?.close();
  };

  const csvData = dataSource.map((item) => ({
    "Action Name": item.actionName,
    "Description": item.actionDesciption || '',
  }));

  const csvHeaders = [
    { label: "Action Name", key: "Action Name" },
    { label: "Description", key: "Description" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setRequest((prev) => ({ ...prev, pageNumber: 1 }));
  };

  const columns = [
    {
      title: "Action Name",
      dataIndex: "actionName",
      key: "actionName",
    },
    {
      title: "Description",
      dataIndex: "actionDesciption",
      key: "actionDesciption",
      render: (text: string) => text || '-',
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: TaskAction) => (
        <Space>
          <Button
            icon={<InfoCircleOutlined />}
            onClick={() => {
              setSelectedTaskAction(record);
              setViewMode("detail");
            }}
          />
        </Space>
      ),
    },
  ];

  const exportMenuItems: MenuProps["items"] = [
    { key: "pdf", label: "Export as PDF", icon: <FilePdfOutlined />, onClick: handleExportPdf },
    { key: "csv", label: "Export as CSV", icon: <FileExcelOutlined />, onClick: handleExportCsv },
    { key: "print", label: "Print", icon: <PrinterOutlined />, onClick: handlePrint },
  ];

  return (
    <div>
      {contextHolder}

      <CSVLink
        ref={csvLinkRef}
        data={csvData}
        headers={csvHeaders}
        filename="task-actions.csv"
        style={{ display: "none" }}
        target="_blank"
      />

      <Card
        title="Task Actions"
        extra={
          viewMode !== "list" ? (
            <Button icon={<CloseCircleOutlined />} onClick={() => setViewMode("list")} />
          ) : (
            <Space>
              <Dropdown menu={{ items: exportMenuItems }} trigger={["click"]}>
                <Button>
                  Export <DownOutlined />
                </Button>
              </Dropdown>
              <Button
                icon={<PlusOutlined />}
                type="primary"
                onClick={() => setViewMode("new")}
              >
                Create
              </Button>
            </Space>
          )
        }
      >
        {viewMode === "list" && (
          <>
            <Input
              placeholder="Search by action name or description"
              prefix={<SearchOutlined />}
              onChange={(e) => onSearch(e.target.value)}
              style={{ marginBottom: 16, width: 900 }}
              allowClear
            />
            <Table
              rowKey="id"
              loading={loading}
              dataSource={dataSource}
              columns={columns}
              pagination={{
                current: pageNumber,
                pageSize: pageSize,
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
                showSizeChanger: true,
              }}
            />
          </>
        )}

        {viewMode === "new" && (
          <CreateTaskAction
            onSuccess={() => {
              setViewMode("list");
              refreshData();
            }}
            closeedit={() => setViewMode("list")}
          />
        )}

        {viewMode === "detail" && selectedTaskAction && (
          <DetailTaskAction
            selectedTaskAction={selectedTaskAction}
            closeedit={() => setViewMode("list")}
          />
        )}
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  entities: state.TASKACTION_REDUCER.entities,
  activeIds: state.TASKACTION_REDUCER.activeIds,
  loading: state.TASKACTION_REDUCER.loading,
  totalCount: state.TASKACTION_REDUCER.totalCount,
});

const mapActionsToProps = {
  fetchAll: taskActionActions.fetchAll,
  fetch: taskActionActions.fetch,
  create: taskActionActions.create,
  fetchById: taskActionActions.fetchById,
};

export default connect(mapStateToProps, mapActionsToProps)(TaskActionComponent);