import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as controllerActionActionCreators from "../../../state/actionCreators/controlleractionActions";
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
import DetailControllerAction from "../Detail";
import type { MenuProps } from "antd";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";
import { CONTROLLERACTION } from "../../../state/actions/actionControllerAction";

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
  totalCount: number;
  fetchAllControllerActions: (
    onSuccess: () => void,
    onError: (error: string) => void,
    request: CollectionQuery
  ) => void;
}

const ControllerAction: React.FC<ControllerActionProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchAllControllerActions,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<"list" | "new" | "edit" | "detail">(
    "list"
  );
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedControllerAction, setSelectedControllerAction] =
    useState<ControllerAction | null>(null);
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
    .filter((permission) => {
      if (!searchQuery) return true;
      return (
        permission.actionName
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        (permission.displayController &&
          permission.displayController
            .toLowerCase()
            .includes(searchQuery.toLowerCase()))
      );
    });

  const refreshData = () => {
    fetchAllControllerActions(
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
    doc.text("Controller Action List", 14, 15);
    const headers = [["Display Controller", "Action Name"]];
    const data = dataSource.map((item) => [
      item.displayController,
      item.actionName,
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
    doc.save("controleAction-list.pdf");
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
      item.actionName,
    ]);
    const printContent = `
    <html>
      <head>
        <title>Controller Action List</title>
        ${printStyles}
      </head>
      <body>
        <h1>Controller Action List</h1>
        <table>
          <thead>
            <tr>
              <th>Display Controller </th>
               <th>Action Name </th>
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
    displayController: item.displayController,
    actionName: item.actionName,
  }));

  const csvHeaders = [
    { label: " Display Controller ", key: "displayController" },
    { label: " Actin Name ", key: "actionName" },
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
      message: "Controlle Action details loaded successfully!",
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
      title: "Display Controller ",
      dataIndex: "displayController",
      key: "displayController",
      sorter: (a: ControllerAction, b: ControllerAction) =>
        a.displayController.localeCompare(b.displayController),
    },
    {
      title: " Action Name ",
      dataIndex: "actionName",
      key: "actionName",
      sorter: (a: ControllerAction, b: ControllerAction) =>
        a.actionName.localeCompare(b.actionName),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: ControllerAction) => (
        <Space size="middle">
        <Tooltip title="Detail">
          <Button
            type="text"
            icon={<InfoCircleOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedControllerAction(record);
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
           title: "Controller  Action",
           onClick: () => setViewMode("list"),
         },
       ];
   
       switch (viewMode) {
         case "detail":
           return [
             ...baseItems,
             {
               title: `Controller Action Details`,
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
        filename="ControllerAction-list.csv"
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
        title="Controller Action"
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
              placeholder="Search Controller Action"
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
                    `${range[0]}-${range[1]} of ${total} Controller Action`,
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
                locale={{ emptyText: "No Controller Action found" }}
              />
            </div>
          </>
        )}

        {viewMode === "detail" && selectedControllerAction && (
          <DetailControllerAction
            selectedControllerAction={selectedControllerAction}
            closeedit={() => setViewMode("list")}
          />
        )}
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  entities: state.CONTROLLERACTION_REDUCER.entities,
  activeIds: state.CONTROLLERACTION_REDUCER.activeIds,
  loading: state.CONTROLLERACTION_REDUCER.loading,
  totalCount: state.CONTROLLERACTION_REDUCER.totalCount,
});

const mapActionsToProps = {
  fetchAllControllerActions:
    controllerActionActionCreators.fetchAllControllerActions,
};

export default connect(mapStateToProps, mapActionsToProps)(ControllerAction);
