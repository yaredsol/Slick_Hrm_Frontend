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
import CreateRolePermission from "../Create";
import Recovery from "../Recovery";
import DetailRolePermission from "../Detail";
import type { MenuProps } from "antd";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

interface ROLE_PERMISSION {
  id: number;
  roleId: number;
  permissionId: number;
  daysUntilHardDelete: number;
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
  entities: Record<number, ROLE_PERMISSION>;
  activeIds: number[];
  loading: boolean;
  totalCount: number;
  trashCount: number;
  fetchCount: (onSuccess: () => void, onError: (error: any) => void) => void;
  fetchAllRolePermissions: (
    success: () => void,
    error: (error: any) => void,
    request: CollectionQuery
  ) => void;
  Delete: (
    id: number,
    success: () => void,
    error: (error: any) => void
  ) => void;
  multiSoftDeleteRolePermissions: (
    ids: number[],
    success: () => void,
    error: (error: any) => void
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
  Delete,
  multiSoftDeleteRolePermissions,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [viewMode, setViewMode] = useState<
    "list" | "new" | "edit" | "detail" | "recover"
  >("list");
  const tableRef = useRef<HTMLDivElement>(null);
  const [selectedRolePermission, setSelectedRolePermission] = useState<ROLE_PERMISSION | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([]);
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
  const navigate = useNavigate();


  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((rolePermission) => {
      if (!searchQuery) return true;
      return (
        String(rolePermission.roleId).includes(searchQuery) ||
        String(rolePermission.permissionId).includes(searchQuery)
      );
    });

  const refreshData = () => {
    fetchAllRolePermissions(onFetchAllSuccess, onFetchAllError, request);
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
    doc.text("Role Permissions List", 14, 15);
    const headers = [["Role ID", "Permission ID", "Days Until Hard Delete"]];
    const data = dataSource.map((item) => [
      item.roleId,
      item.permissionId,
      item.daysUntilHardDelete,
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
      item.roleId,
      item.permissionId,
      item.daysUntilHardDelete,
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
              <th>Role ID</th>
              <th>Permission ID</th>
              <th>Days Until Hard Delete</th>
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
    roleId: item.roleId,
    permissionId: item.permissionId,
    daysUntilHardDelete: item.daysUntilHardDelete,
  }));

  const csvHeaders = [
    { label: "Role ID", key: "roleId" },
    { label: "Permission ID", key: "permissionId" },
    { label: "Days Until Hard Delete", key: "daysUntilHardDelete" },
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
      message: "Success Alert: Role Permission is successfully Deleted!",
      type: "success",
    });
  };

  const DeleteError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action?.message || "Failed to delete role permission",
      type: "error",
    });
  };

  const onDelete = (id: number) => {
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    Delete(id, DeleteSuccess, DeleteError);
  };

  const onBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: false,
      title: "",
      subTitle: "",
    });
    multiSoftDeleteRolePermissions(selectedRowKeys, DeleteSuccess, DeleteError);
  };

  const showDeleteConfirm = (id: number) => {
    setConfirmDialog({
      isOpen: true,
      title: "Are you sure you want to delete this role permission?",
      subTitle:
        "The data will be in trash for the specified days and can be recovered",
      onConfirm: () => onDelete(id),
    });
  };

  const showBulkDeleteConfirm = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: `Are you sure you want to delete ${selectedRowKeys.length} selected role permissions?`,
      subTitle:
        "The data will be in trash for the specified days and can be recovered",
      onConfirm: () => onBulkDelete(),
    });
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
      dataIndex: "roleId",
      key: "roleId",
      sorter: (a: ROLE_PERMISSION, b: ROLE_PERMISSION) => a.roleId - b.roleId,
    },
    {
      title: "Permission ID",
      dataIndex: "permissionId",
      key: "permissionId",
      sorter: (a: ROLE_PERMISSION, b: ROLE_PERMISSION) => a.permissionId - b.permissionId,
    },
    {
      title: "Days Until Hard Delete",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      sorter: (a: ROLE_PERMISSION, b: ROLE_PERMISSION) =>
        a.daysUntilHardDelete - b.daysUntilHardDelete,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: ROLE_PERMISSION) => (
        <Space size="middle">
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedRolePermission(record);
                setViewMode("edit");
              }}
            />
          </Tooltip>
          
          <Tooltip title="Detail">
            <Button
              type="text"
              icon={<InfoCircleOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedRolePermission(record);
                setViewMode("detail");
              }}
            />
          </Tooltip>

          <Tooltip title="Delete">
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                showDeleteConfirm(record.id);
              }}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys as number[]);
  };

  const rowSelection = {
    selectedRowKeys: selectedRowKeys.map(String),
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys.map(key => Number(key)));
    },
    getCheckboxProps: (record: ROLE_PERMISSION) => ({
      disabled: !record.id,
      id: String(record.id),
    }),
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
        title: "Role Permission",
        onClick: () => setViewMode("list"),
      },
    ];

    switch (viewMode) {
      case "new":
        return [
          ...baseItems,
          {
            title: "Create New Role Permission",
          },
        ];
      case "edit":
        return [
          ...baseItems,
          {
            title: `Edit Role Permission`,
          },
        ];
      case "detail":
        return [
          ...baseItems,
          {
            title: `Company Role Permission`,
          },
        ];
      case "recover":
        return [
          ...baseItems,
          {
            title: "Trash Recovery",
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
        filename="role-permissions-list.csv"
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
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => {
                  setSelectedRolePermission(null);
                  setViewMode("new");
                }}
              >
                Create Role Permission
              </Button>
              {selectedRowKeys.length > 0 && (
                <Button type="primary" danger onClick={showBulkDeleteConfirm}>
                  Delete Selected ({selectedRowKeys.length})
                </Button>
              )}
              <Button
                type="primary"
                icon={<RestOutlined />}
                onClick={() => {
                  setViewMode("recover");
                }}
              >
                Trash({trashCount ?? 0})
              </Button>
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
                rowKey={(record) => String(record.id)}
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
                    }));
                  },
                  showSizeChanger: true,
                  pageSizeOptions: ["10", "20", "50", "100"],
                }}
                rowSelection={rowSelection}
                locale={{ emptyText: "No role permissions found" }}
              />
            </div>
          </>
        )}
        {viewMode === "new" && (
          <CreateRolePermission
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Role permission created successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "edit" && selectedRolePermission && (
          <CreateRolePermission
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedRolePermission={selectedRolePermission}
            onSuccess={() => {
              refreshData();
              setNotify({
                isOpen: true,
                message: "Role permission updated successfully!",
                type: "success",
              });
            }}
          />
        )}
        {viewMode === "detail" && selectedRolePermission && (
          <DetailRolePermission
            closeedit={() => setViewMode("list")}
            viewMode={viewMode}
            selectedRolePermission={selectedRolePermission}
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
  entities: state.ROLE_PERMISSION_REDUCER.entities,
  activeIds: state.ROLE_PERMISSION_REDUCER.activeIds,
  loading: state.ROLE_PERMISSION_REDUCER.loading,
  totalCount: state.ROLE_PERMISSION_REDUCER.totalCount,
  trashCount: state.ROLE_PERMISSION_REDUCER.trashCount,
});

const mapActionsToProps = {
  fetchAllRolePermissions: actionCreators.fetchAllRolePermissions,
  Delete: actionCreators.deleteRolePermission,
  multiSoftDeleteRolePermissions: actionCreators.multiSoftDeleteRolePermissions,
  fetchCount: actionCreators.fetchRolePermissionCount,
};

export default connect(mapStateToProps, mapActionsToProps)(RolePermission);