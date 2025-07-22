import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as permissionActionCreators from "../../../state/actionCreators/permissionActions";
import { Card, Table, Button, Input, Space, notification, Modal } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";

interface Permission {
  id: string;
  permissionName: string;
  permissionAddress: string;
  permissioncompanyName: string;
  daysUntilHardDelete?: number;
  [key: string]: any;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchAllPermissions: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  fetchPermissionById: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
}

interface OwnProps {
  closeModal: () => void;
  onSuccess: () => void;
}

interface StateProps {
  permissions: Permission[];
  loading: boolean;
  totalCount: number;
}

interface ConfirmDialog {
  isOpen: boolean;
  title: string;
  subTitle: string;
  onConfirm?: () => void;
}

type Props = StateProps & DispatchProps & OwnProps;

const PermissionRecovery: React.FC<Props> = ({
  permissions = [],
  loading = false,
  totalCount = 0,
  fetchAllPermissions,
  fetchPermissionById,
  closeModal,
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
    fetchAllPermissions(
      () => setIsLoading(false),
      (error) => {
        setIsLoading(false);
        showNotification("error", error || "Failed to fetch permissions");
      },
      request
    );
  };

  useEffect(() => {
    setIsLoading(true);
    refreshData();
  }, [request, fetchAllPermissions]);

  const handleSingleRecovery = (id: string) => {
    if (!id) {
      showNotification("error", "Invalid permission ID");
      return;
    }
    setRecoveryLoading(id);
    fetchPermissionById(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Permission details loaded successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to fetch permission");
        console.error("Fetch failed:", error);
      }
    );
  };

  const columns = [
    {
      title: "Permission Name",
      dataIndex: "permissionName",
      key: "permissionName",
      sorter: (a: Permission, b: Permission) =>
        (a.permissionName || "").localeCompare(b.permissionName || ""),
    },
    {
      title: "Company Name",
      dataIndex: "permissioncompanyName",
      key: "permissioncompanyName",
      sorter: (a: Permission, b: Permission) =>
        (a.permissioncompanyName || "").localeCompare(b.permissioncompanyName || ""),
    },
    {
      title: "Address",
      dataIndex: "permissionAddress",
      key: "permissionAddress",
      sorter: (a: Permission, b: Permission) =>
        (a.permissionAddress || "").localeCompare(b.permissionAddress || ""),
    },
    {
      title: "Action",
      key: "action",
      fixed: "right" as const,
      width: 220,
      render: (_: any, record: Permission) => (
        <Space size="middle">
          <Button
            type="primary"
            onClick={() => handleSingleRecovery(record.id)}
            loading={recoveryLoading === record.id}
          >
            View Details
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
    getCheckboxProps: (record: Permission) => ({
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
        title="Permissions"
        extra={
          <a onClick={closeModal}>
            <CloseCircleOutlined />
          </a>
        }
        style={{ minHeight: "80vh" }}
      >
        <div style={{ marginBottom: 16 }}>
          <Input
            placeholder="Search permissions"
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
          dataSource={permissions}
          rowSelection={rowSelection}
          scroll={{ x: true }}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: totalCount,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} permissions`,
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
          locale={{ emptyText: "No permissions found" }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  permissions: state.PERMISSION_REDUCER.activeIds.map((id: string) => ({
    ...state.PERMISSION_REDUCER.entities[id],
    key: id,
  })),
  loading: state.PERMISSION_REDUCER.loading,
  totalCount: state.PERMISSION_REDUCER.totalCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchAllPermissions: permissionActionCreators.fetchAllPermissionActions,
  fetchPermissionById: permissionActionCreators.fetchBranchById,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(PermissionRecovery);