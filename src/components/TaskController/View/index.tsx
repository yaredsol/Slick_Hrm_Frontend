import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/taskcontrollerActions";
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

import DetailTaskController from "../Detail";
import type { MenuProps } from "antd";
import { TASKCONTROLLER } from "../../../state/actions/actionTaskController";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface TaskController extends TASKCONTROLLER {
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

interface TaskControllerProps {
  entities: Record<string, TASKCONTROLLER>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllTaskController: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
}

const TaskController: React.FC<TaskControllerProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchAllTaskController,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedTaskController, setSelectedTaskController] =
    useState<TaskController | null>(null);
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
    .map((id) => ({ ...entities[id], id }))
    .filter((taskController) => {
      if (!searchQuery) return true;
      return (
        taskController.displayController
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        (taskController.controllerDesciption &&
          taskController.controllerDesciption
            .toLowerCase()
            .includes(searchQuery.toLowerCase()))
      );
    });

  const refreshData = () => {
    fetchAllTaskController(onFetchAllSuccess, onFetchAllError, request);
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
    doc.text("Task Controller List", 14, 15);
    const headers = [
      ["Display Controller", "Routing Controller", "Controller Desciption"],
    ];
    const data = dataSource.map((item) => [
      item.displayController,
      item.routingController,
      item.controllerDesciption,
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
      },
    });
    doc.save("taskController-list.pdf");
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
      item.displayController,
      item.routingController,
      item.controllerDesciption,
    ]);
    const printContent = `
    <html>
      <head>
        <title>Task Controller List</title>
        ${printStyles}
      </head>
      <body>
        <h1>Task Controller List</h1>
        <table>
          <thead>
            <tr>
              <th>Display Controller</th>
               <th>Routing Controller</th>
              <th>Controller Desciption</th>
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
    displayController: item.displayController,
    routingController: item.routingController,
    controllerDesciption: item.controllerDesciption,
  }));

  const csvHeaders = [
    { label: "Display Controller", key: "displayController" },
    { label: "Routing Controller", key: "routingController" },
    { label: "Controller Description", key: "controllerDesciption" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    // setRequest((prev) => ({
    //   ...prev,
    // search:query
    //   pageNumber: 1,
    // }));
  };
  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch branches",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Display Controller",
      dataIndex: "displayController",
      key: "displayController",
      sorter: (a: TaskController, b: TaskController) =>
        a.displayController.localeCompare(b.displayController),
    },
    {
      title: "Routing Controller",
      dataIndex: "routingController",
      key: "routingController",
      sorter: (a: TaskController, b: TaskController) =>
        a.routingController.localeCompare(b.routingController),
    },
    {
      title: "Controller Description",
      dataIndex: "controllerDesciption",
      key: "controllerDesciption",
      sorter: (a: TaskController, b: TaskController) =>
        (a.controllerDesciption || "").localeCompare(
          b.controllerDesciption || ""
        ),
    },

    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: TaskController) => (
        <Space size="middle">
          <Tooltip title="Detail">
            <Button
              type="text"
              icon={<InfoCircleOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedTaskController(record);
                setViewMode("detail");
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
        title: "Task Controller",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "detail":
        return [
          ...baseItems,
          {
            title: `Task Controller Details`,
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
        filename="taskController-list.csv"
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
        title="Task Controller"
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
            </Space>
          )
        }
      >
        {viewMode === "list" && (
          <>
            <Input
              placeholder="Search by task Controller"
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
                    `${range[0]}-${range[1]} of ${total} Task Controller`,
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
                locale={{ emptyText: "No task Controller found" }}
              />
            </div>
          </>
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
  entities: state.TASKCONTROLLER_REDUCER.entities,
  activeIds: state.TASKCONTROLLER_REDUCER.activeIds,
  loading: state.TASKCONTROLLER_REDUCER.loading,
  totalCount: state.TASKCONTROLLER_REDUCER.totalCount,
  trashCount: state.TASKCONTROLLER_REDUCER.trashCount,
});
const mapActionsToProps = {
  fetchAllTaskController: actionCreators.fetchAllTaskControllers,
};
export default connect(mapStateToProps, mapActionsToProps)(TaskController);
