import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/rolepermissionActions";
import { Card, Table, Button, Input, Space, notification, Modal } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";

interface ROLE_PERMISSION {
  id: number;
  roleId: number;
  permissionId: number;
  daysUntilHardDelete: number;
  [key: string]: any;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchTrashRolePermissions: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverRolePermission: (
    id: number,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverRolePermissions: (
    ids: number[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeleteRolePermissions: (
    ids: number[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeleteRolePermission: (
    id: number,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  fetchRolePermissionCount: (onSuccess: SuccessCallback, onError: ErrorCallback) => void;
}

interface OwnProps {
  closeedit: () => void;
  onSuccess: () => void;
  viewMode: string;
}

interface StateProps {
  rolePermissionTrashState: ROLE_PERMISSION[];
  loading: boolean;
  total: number;
}

interface ConfirmDialog {
  isOpen: boolean;
  title: string;
  subTitle: string;
  onConfirm?: () => void;
}

type Props = StateProps & DispatchProps & OwnProps;

const RolePermissionRecovery: React.FC<Props> = ({
  rolePermissionTrashState = [],
  loading = false,
  total = 0,
  fetchTrashRolePermissions,
  singleRecoverRolePermission,
  multiRecoverRolePermissions,
  multiHardDeleteRolePermissions,
  singleHardDeleteRolePermission,
  fetchRolePermissionCount,
  closeedit,
  onSuccess,
}) => {
  const [pageSize, setPageSize] = useState<number>(10);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([]);
  const [api, contextHolder] = notification.useNotification();
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 10,
    filters: [],
  });
  const [recoveryLoading, setRecoveryLoading] = useState<number | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialog>({
    isOpen: false,
    title: "",
    subTitle: "",
  });

  const showNotification = (type: "success" | "error", message: string) => {
    api[type]({
      message: type === "success" ? "Success" : "Error",
      description: message,
    });
  };

  const onSearch = (query: string) => {
    setRequest((prev) => ({ ...prev, search: query, pageNumber: 1 }));
    setPageNumber(1);
  };

  const refreshData = () => {
    fetchTrashRolePermissions(
      () => setIsLoading(false),
      (error) => {
        setIsLoading(false);
        showNotification("error", error || "Failed to fetch trash");
      },
      request
    );
    fetchRolePermissionCount(
      () => {},
      (error) => showNotification("error", error || "Failed to fetch count")
    );
  };

  useEffect(() => {
    setIsLoading(true);
    refreshData();
  }, [request, fetchTrashRolePermissions]);

  const handleSingleRecovery = (id: number) => {
    if (!id) {
      showNotification("error", "Invalid role permission ID");
      return;
    }
    setRecoveryLoading(id);
    singleRecoverRolePermission(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Role permission recovered successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover role permission");
        console.error("Recovery failed:", error);
      }
    );
  };

  const handleSingleHardDelete = (id: number) => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Permanent Delete",
      subTitle: "Are you sure you want to permanently delete this role permission?",
      onConfirm: () => {
        setRecoveryLoading(id);
        singleHardDeleteRolePermission(
          id,
          () => {
            setRecoveryLoading(null);
            showNotification("success", "Role permission permanently deleted!");
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setRecoveryLoading(null);
            showNotification("error", error || "Failed to delete role permission");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const handleMultiRecovery = () => {
    if (selectedRowKeys.length === 0) {
      showNotification("error", "No role permissions selected");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Recovery",
      subTitle: `Recover ${selectedRowKeys.length} role permissions?`,
      onConfirm: () => {
        setIsLoading(true);
        multiRecoverRolePermissions(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Role permissions recovered successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to recover role permissions");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const handleBulkDelete = () => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Hard Delete",
      subTitle: `Are you sure you want to permanently delete ${selectedRowKeys.length} role permissions?`,
      onConfirm: () => {
        setIsLoading(true);
        multiHardDeleteRolePermissions(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Role permissions deleted successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to delete role permissions");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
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
      title: "Remaining Time",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (days: number) => (
        <span style={{ color: "red" }}>{days} Days Remaining</span>
      ),
      sorter: (a: ROLE_PERMISSION, b: ROLE_PERMISSION) =>
        a.daysUntilHardDelete - b.daysUntilHardDelete,
    },
    {
      title: "Action",
      key: "action",
      fixed: "right" as const,
      width: 220,
      render: (_: any, record: ROLE_PERMISSION) => (
        <Space size="middle">
          <Button
            type="primary"
            onClick={() => handleSingleRecovery(record.id)}
            loading={recoveryLoading === record.id}
          >
            Recover
          </Button>
          <Button
            danger
            onClick={() => handleSingleHardDelete(record.id)}
            loading={recoveryLoading === record.id}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  // Fixed rowSelection implementation
  const rowSelection = {
    selectedRowKeys: selectedRowKeys.map(String), // Convert numbers to strings for AntD Table
    onChange: (newSelectedRowKeys: React.Key[]) => {
      // Convert string keys back to numbers for our state
      setSelectedRowKeys(newSelectedRowKeys.map(key => Number(key)));
    },
    getCheckboxProps: (record: ROLE_PERMISSION) => ({
      disabled: !record.id,
      id: String(record.id), // Convert to string for AntD Table
    }),
  };

  return (
    <div className="appcontainer">
      {contextHolder}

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
        title="Role Permission Trash"
        extra={
          <a onClick={closeedit}>
            <CloseCircleOutlined />
          </a>
        }
        style={{ minHeight: "80vh" }}
      >
        {selectedRowKeys.length > 0 && (
          <Space style={{ marginBottom: 16 }}>
            <Button
              type="primary"
              danger
              onClick={handleBulkDelete}
              loading={isLoading}
            >
              Hard Delete ({selectedRowKeys.length})
            </Button>
            <Button
              type="primary"
              onClick={handleMultiRecovery}
              loading={isLoading}
            >
              Recover Selected ({selectedRowKeys.length})
            </Button>
          </Space>
        )}

        <div style={{ marginBottom: 16 }}>
          <Input
            placeholder="Search role permissions"
            suffix={<SearchOutlined />}
            onChange={(e) => onSearch(e.target.value)}
            style={{ width: 200 }}
            allowClear
          />
        </div>

        <Table
          rowKey={(record) => String(record.id)} // Convert id to string for rowKey
          loading={isLoading}
          columns={columns}
          dataSource={rolePermissionTrashState}
          rowSelection={rowSelection}
          scroll={{ x: true }}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} Trashed role permissions`,
            onChange: (page, pageSize) => {
              setPageNumber(page);
              setPageSize(pageSize);
              setRequest((prev) => ({
                ...prev,
                pageNumber: page,
                pageSize,
              }));
            },
          }}
          locale={{ emptyText: "No role permissions in Trash found" }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  rolePermissionTrashState: state.ROLE_PERMISSION_REDUCER.trashIds.map((id: number) => ({
    ...state.ROLE_PERMISSION_REDUCER.trash[id],
    key: id, // Keep as number in the data model
  })),
  loading: state.ROLE_PERMISSION_REDUCER.loading,
  total: state.ROLE_PERMISSION_REDUCER.trashCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashRolePermissions: actionCreators.fetchTrashRolePermissions,
  singleRecoverRolePermission: actionCreators.singleRecoverRolePermission,
  multiRecoverRolePermissions: actionCreators.multiRecoverRolePermissions,
  multiHardDeleteRolePermissions: actionCreators.multiHardDeleteRolePermissions,
  singleHardDeleteRolePermission: actionCreators.singleHardDeleteRolePermission,
  fetchRolePermissionCount: actionCreators.fetchRolePermissionCount,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(RolePermissionRecovery);