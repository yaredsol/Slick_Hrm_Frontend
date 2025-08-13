import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/cancellationpolicyAction";
import { Card, Table, Button, Input, Space, notification, Modal } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";

interface CANCELLATIONPOLICY {
  id: string;
  CancellationPolicyDescription: string;
  daysUntilHardDelete: number;
  [key: string]: any;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchTrashCancellationPolicies: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverCancellationPolicy: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverCancellationPolicies: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeleteCancellationPolicies: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeleteCancellationPolicy: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  fetchCount: (onSuccess: SuccessCallback, onError: ErrorCallback) => void;
}

interface OwnProps {
  closeedit: () => void;
  onSuccess: () => void;
  viewMode?: string;
}

interface StateProps {
  cancellationPolicyTrashState: CANCELLATIONPOLICY[];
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

const CancellationPolicyTrash: React.FC<Props> = ({
  cancellationPolicyTrashState = [],
  loading = false,
  total = 0,
  fetchTrashCancellationPolicies,
  singleRecoverCancellationPolicy,
  multiRecoverCancellationPolicies,
  multiHardDeleteCancellationPolicies,
  singleHardDeleteCancellationPolicy,
  fetchCount,
  closeedit,
  onSuccess,
  viewMode,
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
    fetchTrashCancellationPolicies(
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
  }, [request, fetchTrashCancellationPolicies]);

  const handleSingleRecovery = (id: string) => {
    if (!id) {
      showNotification("error", "Invalid cancellation policy ID");
      return;
    }
    setRecoveryLoading(id);
    singleRecoverCancellationPolicy(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Cancellation policy recovered successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover cancellation policy");
      }
    );
  };

  const handleSingleHardDelete = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Permanent Delete",
      subTitle: "Are you sure you want to permanently delete this cancellation policy?",
      onConfirm: () => {
        setRecoveryLoading(id + "-delete");
        singleHardDeleteCancellationPolicy(
          id,
          () => {
            setRecoveryLoading(null);
            showNotification("success", "Cancellation policy permanently deleted!");
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setRecoveryLoading(null);
            showNotification("error", error || "Failed to delete cancellation policy");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const handleMultiRecovery = () => {
    if (selectedRowKeys.length === 0) {
      showNotification("error", "No cancellation policies selected");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Recovery",
      subTitle: `Recover ${selectedRowKeys.length} cancellation policies?`,
      onConfirm: () => {
        setIsLoading(true);
        multiRecoverCancellationPolicies(
          selectedRowKeys,
          () => {
        setIsLoading(false);
        showNotification("success", "Cancellation policies recovered successfully!");
        setSelectedRowKeys([]);
        refreshData();
        onSuccess();
        setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
      },
      (error) => {
        setIsLoading(false);
        showNotification("error", error || "Failed to recover cancellation policies");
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
    subTitle: `Are you sure you want to permanently delete ${selectedRowKeys.length} cancellation policies?`,
    onConfirm: () => {
      setIsLoading(true);
      multiHardDeleteCancellationPolicies(
        selectedRowKeys,
        () => {
          setIsLoading(false);
          showNotification("success", "Cancellation policies deleted successfully!");
          setSelectedRowKeys([]);
          refreshData();
          onSuccess();
          setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
        },
        (error) => {
          setIsLoading(false);
          showNotification("error", error || "Failed to delete cancellation policies");
          setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
        }
      );
    },
  });
};

const columns = [
  {
    title: "Cancellation Policy Description",
    dataIndex: "CancellationPolicyDescription",
    key: "CancellationPolicyDescription",
    sorter: (a: CANCELLATIONPOLICY, b: CANCELLATIONPOLICY) =>
      (a.CancellationPolicyDescription || "").localeCompare(b.CancellationPolicyDescription || ""),
  },
  {
    title: "Remaining Time",
    dataIndex: "daysUntilHardDelete",
    key: "daysUntilHardDelete",
    render: (days: number) => (
      <span style={{ color: "red" }}>{days} Days Remaining</span>
    ),
    sorter: (a: CANCELLATIONPOLICY, b: CANCELLATIONPOLICY) =>
      (a.daysUntilHardDelete || 0) - (b.daysUntilHardDelete || 0),
  },
  {
    title: "Action",
    key: "action",
    fixed: "right" as const,
    width: 220,
    render: (_: any, record: CANCELLATIONPOLICY) => (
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
  getCheckboxProps: (record: CANCELLATIONPOLICY) => ({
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
      title="Cancellation Policy Trash"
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
          placeholder="Search cancellation policies"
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
        dataSource={cancellationPolicyTrashState}
        rowSelection={rowSelection}
        scroll={{ x: true }}
        pagination={{
          current: pageNumber,
          pageSize: pageSize,
          total: total,
          showSizeChanger: true,
          pageSizeOptions: ["10", "20", "50"],
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} Trashed cancellation policies`,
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
        locale={{ emptyText: "No cancellation policies in Trash found" }}
      />
    </Card>
  </div>
);
};

const mapStateToProps = (state: any): StateProps => ({
  cancellationPolicyTrashState: state.CANCELLATIONPOLICY_REDUCER.trashIds.map((id: string) => ({
    ...state.CANCELLATIONPOLICY_REDUCER.trash[id],
    key: id,
  })),
  loading: state.CANCELLATIONPOLICY_REDUCER.loading,
  total: state.CANCELLATIONPOLICY_REDUCER.trashCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashCancellationPolicies: actionCreators.fetchTrashCancellationPolicies,
  singleRecoverCancellationPolicy: actionCreators.singleRecoverCancellationPolicy,
  multiRecoverCancellationPolicies: actionCreators.multiRecoverCancellationPolicies,
  multiHardDeleteCancellationPolicies: actionCreators.multiHardDeleteCancellationPolicies,
  singleHardDeleteCancellationPolicy: actionCreators.singleHardDeleteCancellationPolicy,
  fetchCount: actionCreators.fetchCount,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(CancellationPolicyTrash);