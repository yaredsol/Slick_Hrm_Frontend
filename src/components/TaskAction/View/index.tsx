import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/taskactionActions";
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
  PrinterOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import DetailTaskAction from "../Detail";
import type { MenuProps } from "antd";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";
import { TASKACTION } from "../../../state/actions/actionTaskAction";

interface TaskAction extends TASKACTION {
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

interface TaskActionProps {
  entities: Record<string, TASKACTION>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  fetchAllTaskActions: (
    onSuccess: () => void,
    onError: (error: string) => void,
    request: CollectionQuery
  ) => void;
}

const ControllerAction: React.FC<TaskActionProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchAllTaskActions,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<"list" | "new" | "edit" | "detail">(
    "list"
  );
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedTaskAction, setSelectedTaskAction] =
    useState<TaskAction | null>(null);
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
    .filter((TaskAction) => {
      if (!searchQuery) return true;
      return (
        TaskAction.actionName
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        (TaskAction.actionDesciption &&
          TaskAction.actionDesciption
            .toLowerCase()
            .includes(searchQuery.toLowerCase()))
      );
    });

  const refreshData = () => {
    fetchAllTaskActions(
      () => {},
      (error) => {
        setNotify({
          isOpen: true,
          message: error,
          type: "error",
        });
      },
      request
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
    doc.text("Task Action List", 14, 15);
    const headers = [["Action Name", "Action Description"]];
    const data = dataSource.map((item) => [
      item.actionName,
      item.actionDesciption!,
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
      },
    });
    doc.save("TaskAction-list.pdf");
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
      item.actionName,
      item.actionDesciption,
    ]);
    const printContent = `
    <html>
      <head>
        <title>Task Action List</title>
        ${printStyles}
      </head>
      <body>
        <h1>Task Action List</h1>
        <table>
          <thead>
            <tr>
              <th>Action Name</th>
               <th>Action Description </th>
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
    actionName: item.actionName,
    actionDesciption: item.actionDesciption,
  }));

  const csvHeaders = [
    { label: " Action Name ", key: "actionName" },
    { label: " Actin Description", key: "actionDesciption" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    // setRequest((prev) => ({
    //   ...prev,
    //   search:query,
    //   pageNumber: 1,
    // }));
  };

  const onFetchByIdSuccess = () => {
    setNotify({
      isOpen: true,
      message: "Task  Action details loaded successfully!",
      type: "success",
    });
  };

  const onFetchByIdError = (error: string) => {
    setNotify({
      isOpen: true,
      message: error,
      type: "error",
    });
  };

  const columns = [
    {
      title: "Action Name",
      dataIndex: "actionName",
      key: "actionName",
      sorter: (a: TaskAction, b: TaskAction) =>
        a.actionName.localeCompare(b.actionName),
    },
    {
      title: " Action Description ",
      dataIndex: "actionDesciption",
      key: "actionDesciption",
      sorter: (a: TaskAction, b: TaskAction) =>
        a.actionDesciption!.localeCompare(b.actionDesciption!),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: TaskAction) => (
        <Space size="middle">
          <Tooltip title="Detail">
            <Button
              type="text"
              icon={<InfoCircleOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedTaskAction(record);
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
        title: "Task Action",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "detail":
        return [
          ...baseItems,
          {
            title: `Task Action Details`,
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
        filename="taskAction-list.csv"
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
        title="Task Action"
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
              placeholder="Search by All"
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
                    `${range[0]}-${range[1]} of ${total} Task Action`,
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
                locale={{ emptyText: "No Task Action  found" }}
              />
            </div>
          </>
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
  fetchAllTaskActions: actionCreators.fetchAllTaskActions,
};

export default connect(mapStateToProps, mapActionsToProps)(ControllerAction);
