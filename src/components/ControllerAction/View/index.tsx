import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/controlleractionActions";
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  notification,
  Dropdown,
  Modal,
  Descriptions,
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
  PrinterOutlined
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import { CONTROLLERACTION } from "../../../state/actions/actionControllerAction";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";
import type { MenuProps } from "antd";

interface ControllerAction extends CONTROLLERACTION {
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

interface ControllerActionProps {
  entities: Record<string, CONTROLLERACTION>;
  activeIds: string[];
  loading: boolean;
  error: string | null;
  totalCount: number;
  fetchAllControllerActions: (
    onSuccess: () => void,
    onError: (error: string) => void,
    request: CollectionQuery
  ) => void;
  fetchControllerActionById: (
    id: string,
    onSuccess: () => void,
    onError: (error: string) => void
  ) => void;
  createControllerAction: (
    data: CONTROLLERACTION,
    onSuccess: () => void,
    onError: (error: string) => void
  ) => void;
}

const ControllerActionView: React.FC<ControllerActionProps> = ({
  entities,
  activeIds,
  loading,
  error,
  totalCount,
  fetchAllControllerActions,
  fetchControllerActionById,
  createControllerAction,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<"list" | "new" | "detail">("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedControllerAction, setSelectedControllerAction] = useState<ControllerAction | null>(null);
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 10,
    filters: [],
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [api, contextHolder] = notification.useNotification();
  const csvLinkRef = useRef<any>(null);

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((controllerAction) => {
      if (!searchQuery) return true;
      return (
        controllerAction.contolleractionName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        controllerAction.contolleractioncompanyName?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });

  const refreshData = () => {
    fetchAllControllerActions(
      () => {},
      (error) => showNotification("error", error),
      request
    );
  };

  useEffect(() => {
    refreshData();
  }, [request]);

  useEffect(() => {
    if (error) {
      showNotification("error", error);
    }
  }, [error]);

  const showNotification = (type: "success" | "error", message: string) => {
    api[type]({
      message: type === "success" ? "Success" : "Error",
      description: message,
      placement: "topRight",
      duration: 4.5,
    });
  };

  const handleExportPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Controller Actions List", 14, 15);
    const headers = [["Controller Action Name", "Company Name", "Address"]];
    const data = dataSource.map((item) => [
      item.contolleractionName,
      item.contolleractioncompanyName,
      item.contolleractionAddress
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
    doc.save("controller-actions-list.pdf");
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
      item.contolleractionName,
      item.contolleractioncompanyName,
      item.contolleractionAddress
    ]);
    
    const printContent = `
      <html>
        <head>
          <title>Controller Actions List</title>
          ${printStyles}
        </head>
        <body>
          <h1>Controller Actions List</h1>
          <table>
            <thead>
              <tr>
                <th>Controller Action Name</th>
                <th>Company Name</th>
                <th>Address</th>
              </tr>
            </thead>
            <tbody>
              ${currentData.map(row => `
                <tr>
                  <td>${row[0]}</td>
                  <td>${row[1]}</td>
                  <td>${row[2]}</td>
                </tr>
              `).join('')}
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
    controllerActionName: item.contolleractionName,
    companyName: item.contolleractioncompanyName,
    address: item.contolleractionAddress,
    daysUntilHardDelete: item.daysUntilHardDelete
  }));

  const csvHeaders = [
    { label: "Controller Action Name", key: "controllerActionName" },
    { label: "Company Name", key: "companyName" },
    { label: "Address", key: "address" },
    { label: "Days Until Hard Delete", key: "daysUntilHardDelete" }
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setRequest((prev) => ({
      ...prev,
      pageNumber: 1,
    }));
  };

  const handleCreateSuccess = () => {
    refreshData();
    setViewMode("list");
    showNotification("success", "Controller Action created successfully!");
  };

  const handleCreateError = (error: string) => {
    showNotification("error", error);
  };

  const columns = [
    {
      title: "Controller Action Name",
      dataIndex: "contolleractionName",
      key: "contolleractionName",
      sorter: (a: ControllerAction, b: ControllerAction) =>
        (a.contolleractionName || "").localeCompare(b.contolleractionName || ""),
    },
    {
      title: "Company Name",
      dataIndex: "contolleractioncompanyName",
      key: "contolleractioncompanyName",
      sorter: (a: ControllerAction, b: ControllerAction) =>
        (a.contolleractioncompanyName || "").localeCompare(b.contolleractioncompanyName || ""),
    },
    {
      title: "Days Until Hard Delete",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (days: number) => <Tag color="blue">{days} days</Tag>,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: ControllerAction) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<InfoCircleOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedControllerAction(record);
              setViewMode("detail");
            }}
          />
        </Space>
      ),
    },
  ];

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
        filename="controller-actions-list.csv"
        className="hidden-csv-link"
        style={{ display: "none" }}
        target="_blank"
      />

      <Card
        title="Controller Actions"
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
                  setSelectedControllerAction(null);
                  setViewMode("new");
                }}
              >
                Create Controller Action
              </Button>
            </Space>
          )
        }
      >
        {viewMode === "list" && (
          <>
            <Input
              placeholder="Search by name or company"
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
                    `${range[0]}-${range[1]} of ${total} controller actions`,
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
                locale={{ emptyText: "No controller actions found" }}
              />
            </div>
          </>
        )}

        {viewMode === "detail" && selectedControllerAction && (
          <Card
            title="Controller Action Details"
            extra={
              <Button
                type="text"
                icon={<CloseCircleOutlined />}
                onClick={() => setViewMode("list")}
              />
            }
          >
            <Descriptions bordered column={1}>
              <Descriptions.Item label="Controller Action Name">
                {selectedControllerAction.contolleractionName}
              </Descriptions.Item>
              <Descriptions.Item label="Company Name">
                {selectedControllerAction.contolleractioncompanyName}
              </Descriptions.Item>
              <Descriptions.Item label="Address">
                {selectedControllerAction.contolleractionAddress}
              </Descriptions.Item>
              <Descriptions.Item label="Days Until Hard Delete">
                {selectedControllerAction.daysUntilHardDelete}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        )}

        {viewMode === "new" && (
          <Card
            title="Create New Controller Action"
            extra={
              <Button
                type="text"
                icon={<CloseCircleOutlined />}
                onClick={() => setViewMode("list")}
              />
            }
          >
            {/* You would need to implement a form component here */}
            <div style={{ padding: 24 }}>
              <p>Controller Action creation form would go here</p>
              <Button 
                type="primary" 
                onClick={() => {
                  // Example create action
                  createControllerAction(
                    {
                      id: "",
                      contolleractionName: "New Action",
                      contolleractionAddress: "123 Main St",
                      contolleractioncompanyName: "Example Corp",
                      daysUntilHardDelete: 45
                    },
                    handleCreateSuccess,
                    handleCreateError
                  );
                }}
              >
                Submit
              </Button>
            </div>
          </Card>
        )}
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  entities: state.CONTROLLERACTION_REDUCER.entities,
  activeIds: state.CONTROLLERACTION_REDUCER.activeIds,
  loading: state.CONTROLLERACTION_REDUCER.loading,
  error: state.CONTROLLERACTION_REDUCER.error,
  totalCount: state.CONTROLLERACTION_REDUCER.totalCount,
});

const mapDispatchToProps = {
  fetchAllControllerActions: actionCreators.fetchAllControllerActions,
  fetchControllerActionById: actionCreators.fetchControllerActionById,
  createControllerAction: actionCreators.createControllerAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(ControllerActionView);