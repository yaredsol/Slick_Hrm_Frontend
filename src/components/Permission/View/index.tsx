import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import * as permissionActionCreators from "../../../state/actionCreators/permissionActions";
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
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import CreatePermission from "../Create";
import DetailPermission from "../Detail";
import type { MenuProps } from "antd";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";
import { PERMISSION } from "../../../state/actions/actionPermisson";

interface Permission extends PERMISSION {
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

interface PermissionProps {
  entities: Record<string, PERMISSION>;
  activeIds: string[];
  loading: boolean;
  totalCount: number;
  fetchAllPermissions: (
    onSuccess: () => void,
    onError: (error: string) => void,
    request: CollectionQuery
  ) => void;
  fetchPermissionById: (
    id: string,
    onSuccess: () => void,
    onError: (error: string) => void
  ) => void;
  createPermission: (
    data: PERMISSION,
    onSuccess: () => void,
    onError: (error: string) => void
  ) => void;
}

const PermissionManagement: React.FC<PermissionProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchAllPermissions,
  fetchPermissionById,
  createPermission,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedPermission, setSelectedPermission] = useState<Permission | null>(null);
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

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((permission) => {
      if (!searchQuery) return true;
      return (
        permission.permissionName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        permission.permissioncompanyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        permission.permissionAddress.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });

  const refreshData = () => {
    fetchAllPermissions(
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
    doc.text("Permissions List", 14, 15);
    const headers = [["Permission Name", "Company Name", "Address"]];
    const data = dataSource.map((item) => [
      item.permissionName,
      item.permissioncompanyName,
      item.permissionAddress,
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
    doc.save("permissions-list.pdf");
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
      item.permissionName,
      item.permissioncompanyName,
      item.permissionAddress,
    ]);
    const printContent = `
    <html>
      <head>
        <title>Permissions List</title>
        ${printStyles}
      </head>
      <body>
        <h1>Permissions List</h1>
        <table>
          <thead>
            <tr>
              <th>Permission Name</th>
              <th>Company Name</th>
              <th>Address</th>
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
        document.body.removeChild(iframe);
      }, 300);
    };
    document.body.appendChild(iframe);
    iframe.contentDocument?.open();
    iframe.contentDocument?.write(printContent);
    iframe.contentDocument?.close();
  };

  const csvData = dataSource.map((item) => ({
    permissionName: item.permissionName,
    companyName: item.permissioncompanyName,
    address: item.permissionAddress,
  }));

  const csvHeaders = [
    { label: "Permission Name", key: "permissionName" },
    { label: "Company Name", key: "companyName" },
    { label: "Address", key: "address" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setRequest((prev) => ({
      ...prev,
      pageNumber: 1,
    }));
  };

  const onFetchByIdSuccess = () => {
    setNotify({
      isOpen: true,
      message: "Permission details loaded successfully!",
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

  const onCreateSuccess = () => {
    setViewMode("list");
    refreshData();
    setNotify({
      isOpen: true,
      message: "Permission created successfully!",
      type: "success",
    });
  };

  const onCreateError = (error: string) => {
    setNotify({
      isOpen: true,
      message: error,
      type: "error",
    });
  };

  const columns = [
    {
      title: "Permission Name",
      dataIndex: "permissionName",
      key: "permissionName",
      sorter: (a: Permission, b: Permission) =>
        a.permissionName.localeCompare(b.permissionName),
    },
    {
      title: "Company Name",
      dataIndex: "permissioncompanyName",
      key: "permissioncompanyName",
      sorter: (a: Permission, b: Permission) =>
        a.permissioncompanyName.localeCompare(b.permissioncompanyName),
    },
    {
      title: "Address",
      dataIndex: "permissionAddress",
      key: "permissionAddress",
      sorter: (a: Permission, b: Permission) =>
        a.permissionAddress.localeCompare(b.permissionAddress),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: Permission) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedPermission(record);
              setViewMode("edit");
            }}
          />
          <Button
            type="text"
            icon={<InfoCircleOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              fetchPermissionById(
                record.id,
                onFetchByIdSuccess,
                onFetchByIdError
              );
              setSelectedPermission(record);
              setViewMode("detail");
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
        filename="permissions-list.csv"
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
        title="Permissions"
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
                  setSelectedPermission(null);
                  setViewMode("new");
                }}
              >
                Create Permission
              </Button>
            </Space>
          )
        }
      >
        {viewMode === "list" && (
          <>
            <Input
              placeholder="Search by permission name, company or address"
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
                    `${range[0]}-${range[1]} of ${total} permissions`,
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
                locale={{ emptyText: "No permissions found" }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreatePermission
            viewMode={viewMode}
            closeedit={() => setViewMode("list")}
            onSuccess={onCreateSuccess}
          />
        )}
        {viewMode === "edit" && selectedPermission && (
          <CreatePermission
            viewMode={viewMode}
            selectedPermission={selectedPermission}
            closeedit={() => setViewMode("list")}
            onSuccess={onCreateSuccess}
           
          />
        )}
        {viewMode === "detail" && selectedPermission && (
          <DetailPermission
            selectedPermission={selectedPermission}
            closeedit={() => setViewMode("list")}
          />
        )}
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  entities: state.PERMISSION_REDUCER.entities,
  activeIds: state.PERMISSION_REDUCER.activeIds,
  loading: state.PERMISSION_REDUCER.loading,
  totalCount: state.PERMISSION_REDUCER.totalCount,
});

const mapActionsToProps = {
  fetchAllPermissions: permissionActionCreators.fetchAllPermissionActions,
  fetchPermissionById: permissionActionCreators.fetchBranchById,
  createPermission: permissionActionCreators.createPermissionAction,
};

export default connect(mapStateToProps, mapActionsToProps)(PermissionManagement);