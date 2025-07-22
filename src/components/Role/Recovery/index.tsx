import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { roleActions } from "../../../state/actionCreators/roleActions";
import { Card, Table, Button, Input, Space, notification, Modal, Tag } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";

interface ROLE {
  id: string;
  roleName: string;
  permissions: string[];
  description?: string;
  daysUntilHardDelete: number;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchTrashRoles: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverRole: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverRoles: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeleteRoles: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeleteRole: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  fetchCount: (onSuccess: SuccessCallback, onError: ErrorCallback) => void;
}

interface OwnProps {
  closeedit: () => void;
  onSuccess: () => void;
}

interface StateProps {
  roletrashstate: ROLE[];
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

const RoleRecovery: React.FC<Props> = ({
  roletrashstate = [],
  loading = false,
  total = 0,
  fetchTrashRoles,
  singleRecoverRole,
  multiRecoverRoles,
  multiHardDeleteRoles,
  singleHardDeleteRole,
  fetchCount,
  closeedit,
  onSuccess,
}) => {
  const [pageSize, setPageSize] = useState<number>(10);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [api, contextHolder] = notification.useNotification();
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 10,
    filters: [],
  });
  const [recoveryLoading, setRecoveryLoading] = useState<string | null>(null);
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
    fetchTrashRoles(
      () => setIsLoading(false),
      (error) => {
        setIsLoading(false);
        showNotification("error", error || "Failed to fetch trash");
      },
      request
    );
    fetchCount(
      () => {},
      (error) => showNotification("error", error || "Failed to fetch count")
    );
  };

  useEffect(() => {
    setIsLoading(true);
    refreshData();
  }, [request, fetchTrashRoles]);

  const handleSingleRecovery = (id: string) => {
    if (!id) {
      showNotification("error", "Invalid role ID");
      return;
    }
    setRecoveryLoading(id);
    singleRecoverRole(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Role recovered successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover role");
        console.error("Recovery failed:", error);
      }
    );
  };

  const handleSingleHardDelete = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Permanent Delete",
      subTitle: "Are you sure you want to permanently delete this role?",
      onConfirm: () => {
        setRecoveryLoading(id + "-delete");
        singleHardDeleteRole(
          id,
          () => {
            setRecoveryLoading(null);
            showNotification("success", "Role permanently deleted!");
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setRecoveryLoading(null);
            showNotification("error", error || "Failed to delete role");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const handleMultiRecovery = () => {
    if (selectedRowKeys.length === 0) {
      showNotification("error", "No roles selected");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Recovery",
      subTitle: `Recover ${selectedRowKeys.length} roles?`,
      onConfirm: () => {
        setIsLoading(true);
        multiRecoverRoles(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Roles recovered successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to recover roles");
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
      subTitle: `Are you sure you want to permanently delete ${selectedRowKeys.length} roles?`,
      onConfirm: () => {
        setIsLoading(true);
        multiHardDeleteRoles(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Roles deleted successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to delete roles");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const columns = [
    {
      title: "Role Name",
      dataIndex: "roleName",
      key: "roleName",
      sorter: (a: ROLE, b: ROLE) =>
        (a.roleName || "").localeCompare(b.roleName || ""),
    },
    {
      title: "Permissions",
      dataIndex: "permissions",
      key: "permissions",
      render: (permissions: string[]) => (
        <div style={{ maxWidth: 300 }}>
          {permissions.map((perm, i) => (
            <Tag key={i} color="blue" style={{ margin: 2 }}>
              {perm}
            </Tag>
          ))}
        </div>
      ),
    },
    {
      title: "Remaining Time",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (days: number) => (
        <span style={{ color: "red" }}>{days} Days Remaining</span>
      ),
      sorter: (a: ROLE, b: ROLE) =>
        (a.daysUntilHardDelete || 0) - (b.daysUntilHardDelete || 0),
    },
    {
      title: "Action",
      key: "action",
      fixed: "right" as const,
      width: 220,
      render: (_: any, record: ROLE) => (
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
            loading={recoveryLoading === record.id + "-delete"}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys as string[]);
    },
    getCheckboxProps: (record: ROLE) => ({
      disabled: !record.id,
      id: record.id,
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
        title="Role Trash"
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
            placeholder="Search roles"
            suffix={<SearchOutlined />}
            onChange={(e) => onSearch(e.target.value)}
            style={{ width: 200 }}
            allowClear
          />
        </div>

        <Table
          rowKey="id"
          loading={isLoading}
          columns={columns}
          dataSource={roletrashstate}
          rowSelection={rowSelection}
          scroll={{ x: true }}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} Trashed roles`,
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
          locale={{ emptyText: "No roles in Trash found" }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  roletrashstate: state.ROLE_REDUCER.trashIds.map((id: string) => ({
    ...state.ROLE_REDUCER.trash[id],
    key: id,
  })),
  loading: state.ROLE_REDUCER.loading,
  total: state.ROLE_REDUCER.trashCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashRoles: roleActions.fetchTrash,
  singleRecoverRole: roleActions.singleRecover,
  multiRecoverRoles: roleActions.multiRecover,
  multiHardDeleteRoles: roleActions.multiHardDelete,
  singleHardDeleteRole: roleActions.singleHardDelete,
  fetchCount: roleActions.fetchCount,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(RoleRecovery);