import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { taskControllerActions } from "../../../state/actionCreators/taskcontrollerActions";
import { Card, Table, Button, Input, Space, notification, Dropdown, Tag } from "antd";
import { 
  CloseCircleOutlined, 
  SearchOutlined, 
  DownOutlined, 
  FilePdfOutlined, 
  FileExcelOutlined, 
  PlusOutlined, 
  InfoCircleOutlined, 
  PrinterOutlined 
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import CreateTaskController from "../Create";
import DetailTaskController from "../Detail";
import type { MenuProps } from "antd";
import { TASKCONTROLLER } from "../../../state/actions/actionTaskController";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface TaskController extends TASKCONTROLLER {
  key: string;
}

interface NotifyState {
  isOpen: boolean;
  message: string;
  type: "success" | "error" | "info" | "warning";
}

interface TaskControllerProps {
  entities: Record<string, TASKCONTROLLER>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  fetchAll: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  fetch: (onSuccess: () => void, onError: (error: any) => void) => void;
  create: (
    data: TASKCONTROLLER,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => void;
  fetchById: (
    id: string,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => void;
}

const TaskControllerComponent: React.FC<TaskControllerProps> = ({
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
  const [selectedTaskController, setSelectedTaskController] = useState<TaskController | null>(null);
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
        key: id,
        id,
      };
    })
    .filter((item) => {
      if (!searchQuery) return true;
      return (
        item.taskcontrollerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.taskcontrollercompanyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.taskcontrollerAddress.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });

  const refreshData = () => {
    fetchAll(onFetchAllSuccess, onFetchAllError, request);
  };

  const onFetchAllSuccess = () => {};
  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error || "Failed to fetch task controllers",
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
    doc.text("Task Controllers List", 14, 15);
    const headers = [["Controller Name", "Company", "Address", "Days Until Hard Delete"]];
    const data = dataSource.map((item) => [
      item.taskcontrollerName,
      item.taskcontrollercompanyName,
      item.taskcontrollerAddress,
      item.daysUntilHardDelete.toString()
    ]);
    autoTable(doc, {
      head: headers,
      body: data,
      startY: 25,
      theme: "grid",
    });
    doc.save("task-controllers-list.pdf");
  };

  const handleExportCsv = () => {
    csvLinkRef.current?.link.click();
  };

  const handlePrint = () => {
    const content = dataSource
      .map((item) => `
        <tr>
          <td>${item.taskcontrollerName}</td>
          <td>${item.taskcontrollercompanyName}</td>
          <td>${item.taskcontrollerAddress}</td>
          <td>${item.daysUntilHardDelete}</td>
        </tr>`
      )
      .join("");
    const win = window.open("", "_blank");
    win?.document.write(`
      <html>
        <head><title>Print</title></head>
        <body>
          <h1>Task Controllers List</h1>
          <table border="1">
            <tr>
              <th>Controller Name</th>
              <th>Company</th>
              <th>Address</th>
              <th>Days Until Hard Delete</th>
            </tr>
            ${content}
          </table>
        </body>
      </html>
    `);
    win?.print();
    win?.close();
  };

  const csvData = dataSource.map((item) => ({
    "Controller Name": item.taskcontrollerName,
    "Company": item.taskcontrollercompanyName,
    "Address": item.taskcontrollerAddress,
    "Days Until Hard Delete": item.daysUntilHardDelete
  }));

  const csvHeaders = [
    { label: "Controller Name", key: "Controller Name" },
    { label: "Company", key: "Company" },
    { label: "Address", key: "Address" },
    { label: "Days Until Hard Delete", key: "Days Until Hard Delete" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setRequest((prev) => ({ ...prev, pageNumber: 1 }));
  };

  const columns = [
    {
      title: "Controller Name",
      dataIndex: "taskcontrollerName",
      key: "taskcontrollerName",
    },
    {
      title: "Company",
      dataIndex: "taskcontrollercompanyName",
      key: "taskcontrollercompanyName",
    },
    {
      title: "Address",
      dataIndex: "taskcontrollerAddress",
      key: "taskcontrollerAddress",
    },
    {
      title: "Days Until Hard Delete",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (days: number) => (
        <Tag color={days <= 3 ? "red" : days <= 7 ? "orange" : "green"}>
          {days} Days
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: TaskController) => (
        <Space>
          <Button
            icon={<InfoCircleOutlined />}
            onClick={() => {
              setSelectedTaskController(record);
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
        filename="task-controllers.csv"
        style={{ display: "none" }}
        target="_blank"
      />

      <Card
        title="Task Controllers"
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
              placeholder="Search by controller name, company or address"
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
          <CreateTaskController
            onSuccess={() => {
              setViewMode("list");
              refreshData();
            }}
            closeedit={() => setViewMode("list")}
          />
        )}

        {viewMode === "detail" && selectedTaskController && (
          <DetailTaskController
            selectedTaskController={selectedTaskController}
            closeedit={() => setViewMode("list")}
          />
        )}
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  entities: state.taskController.entities,
  activeIds: state.taskController.activeIds,
  loading: state.taskController.loading,
  totalCount: state.taskController.totalCount,
});

const mapActionsToProps = {
  fetchAll: taskControllerActions.fetchAll,
  fetch: taskControllerActions.fetch,
  create: taskControllerActions.create,
  fetchById: taskControllerActions.fetchById,
};

export default connect(mapStateToProps, mapActionsToProps)(TaskControllerComponent);