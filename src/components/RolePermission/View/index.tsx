import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { Tooltip, Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";
import "../../../asset/main.css";
import * as actionCreators from "../../../state/actionCreators/rolepermissionActions";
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
import type { MenuProps } from "antd";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface ROLE_PERMISSION {
  id: string; // Changed from number to string
  roleId: string; // Changed from number to string
  permissionId: string; // Changed from number to string
  daysUntilHardDelete: number;
  roleName?: string;
  permissionTitle?: string;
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

interface RolePermissionProps {
  entities: Record<string, ROLE_PERMISSION>; // Changed key from number to string
  activeIds: string[]; // Changed from number[] to string[]
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllRolePermissions: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
}

const RolePermission: React.FC<RolePermissionProps> = ({
  entities,
  activeIds,
  loading,
  totalCount,
  fetchCount,
  trashCount,
  fetchAllRolePermissions,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedRolePermission, setSelectedRolePermission] =
    useState<ROLE_PERMISSION | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 10,
    filters: [],
    search: "", // Added search to CollectionQuery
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
    .filter((rolePermission) => {
      if (!searchQuery) return true;
      return (
        rolePermission.roleName!.includes(searchQuery) ||
        rolePermission.permissionTitle!.includes(searchQuery)
      );
    });

  const refreshData = () => {
    fetchAllRolePermissions(onFetchAllSuccess, onFetchAllError, {
      ...request,
      search: searchQuery, // Include search query in request
    });
    fetchCount(
      () => {},
      (error) => {
        setNotify({
          isOpen: true,
          message: error?.message || "Failed to fetch trash count",
          type: "error",
        });
      }
    );
  };

  useEffect(() => {
    refreshData();
  }, [request, searchQuery, fetchCount]);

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
    doc.text("Role Permissions List", 14, 15);
    const headers = [["Role Name", "Permission Title"]];
    const data = dataSource.map((item) => [
      item.roleName ?? "N/A",
      item.permissionTitle ?? "N/A",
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
    doc.save("role-permissions-list.pdf");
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
      item.roleName,
      item.permissionTitle,
    ]);
    const printContent = `
      <html>
        <head>
          <title>Role Permissions List</title>
          ${printStyles}
        </head>
        <body>
          <h1>Role Permissions List</h1>
          <table>
            <thead>
              <tr>
                <th>Role Name</th>
                <th>Permission Title</th>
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
        document.body.removeChild(iframe);
      }, 300);
    };
    document.body.appendChild(iframe);
    iframe.contentDocument?.open();
    iframe.contentDocument?.write(printContent);
    iframe.contentDocument?.close();
  };

  const csvData = dataSource.map((item) => ({
    roleName: item.roleName,
    permissionTitle: item.permissionTitle,
  }));

  const csvHeaders = [
    { label: "Role Title", key: "roleName" },
    { label: "Permission ID", key: "permissionId" },
  ];

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setRequest((prev) => ({
      ...prev,
      pageNumber: 1,
      search: query, // Update search in request
    }));
  };

  const onFetchAllSuccess = () => {};

  const onFetchAllError = (error: any) => {
    setNotify({
      isOpen: true,
      message: error?.message || "Failed to fetch role permissions",
      type: "error",
    });
  };

  const columns = [
    {
      title: "Role ID",
      dataIndex: "roleName",
      key: "roleName",
      sorter: (a: ROLE_PERMISSION, b: ROLE_PERMISSION) => {
        // Check if roleName is defined for both a and b
        if (!a.roleName || !b.roleName) {
          // Handle cases where one or both are undefined
          if (!a.roleName && !b.roleName) return 0; // Both undefined, equal
          if (!a.roleName) return -1; // a undefined, b comes first
          return 1; // b undefined, a comes first
        }
        return a.roleName.localeCompare(b.roleName);
      },
    },
    {
      title: "Permission",
      dataIndex: "permissionTitle",
      key: "permissionTitle",
      sorter: (a: ROLE_PERMISSION, b: ROLE_PERMISSION) => {
        // Check if permissionTitle is defined for both a and b
        if (!a.permissionTitle || !b.permissionTitle) {
          // Handle cases where one or both are undefined
          if (!a.permissionTitle && !b.permissionTitle) return 0; // Both undefined, equal
          if (!a.permissionTitle) return -1; // a undefined, b comes first
          return 1; // b undefined, a comes first
        }
        return a.permissionTitle.localeCompare(b.permissionTitle);
      },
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
        title: "Role Permission",
        onClick: () => setViewMode("list"),
      },
    ];
  };

  return (
    <div className="appcontainer">
      {contextHolder}
      <Breadcrumb
        items={getBreadcrumbItems() as any}
        style={{ cursor: "pointer" }}
      />
      <CSVLink
        ref={csvLinkRef}
        data={csvData}
        headers={csvHeaders}
        filename="role-permissions-list.csv"
        className="hidden-csv-link"
        style={{ display: "none" }}
        target="_blank"
      />

      <Card
        title="Role Permissions"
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
              placeholder="Search by role ID or permission ID"
              prefix={<SearchOutlined />}
              onChange={(e) => onSearch(e.target.value)}
              style={{ marginBottom: 16, width: 300 }}
              allowClear
            />
            <div ref={tableRef}>
              <Table
                loading={loading}
                rowKey={(record) => record.id}
                size="small"
                dataSource={dataSource}
                columns={columns}
                pagination={{
                  current: pageNumber,
                  pageSize: pageSize,
                  total: totalCount,
                  showTotal: (total, range) =>
                    `${range[0]}-${range[1]} of ${total} role permissions`,
                  onChange: (page, size) => {
                    setPageNumber(page);
                    setPageSize(size);
                    setRequest((prev) => ({
                      ...prev,
                      pageNumber: page,
                      pageSize: size,
                      search: searchQuery,
                    }));
                  },
                  showSizeChanger: true,
                  pageSizeOptions: ["10", "20", "50", "100"],
                }}
                locale={{ emptyText: "No role permissions found" }}
              />
            </div>
          </>
        )}
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  entities: state.ROLE_PERMISSION_REDUCER.entities,
  activeIds: state.ROLE_PERMISSION_REDUCER.activeIds,
  loading: state.ROLE_PERMISSION_REDUCER.loading,
  totalCount: state.ROLE_PERMISSION_REDUCER.totalCount,
  trashCount: state.ROLE_PERMISSION_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllRolePermissions: actionCreators.fetchAllRolePermissions,
  fetchCount: actionCreators.fetchRolePermissionCount,
};

export default connect(mapStateToProps, mapActionsToProps)(RolePermission);
