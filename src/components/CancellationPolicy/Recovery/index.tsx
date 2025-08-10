import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/cancellationpolicyAction";
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  notification,
  Modal,
  Tag,
} from "antd";
import {
  CloseCircleOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";

interface CancellationPolicy {
  id: string;
  TransportPerforma: string;
  CancilationPolcy: string;
  daysUntilHardDelete: number;
  [key: string]: any;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchTrashPolicies: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverPolicy: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverPolicies: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeletePolicies: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeletePolicy: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  fetchCount: (onSuccess: SuccessCallback, onError: ErrorCallback) => void;
}

interface OwnProps {
  closeedit: () => void;
  onSuccess: () => void;
  viewMode: string;
}

interface StateProps {
  policyTrashState: CancellationPolicy[];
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

const RecoveryCancellationPolicy: React.FC<Props> = ({
  policyTrashState = [],
  loading = false,
  total = 0,
  fetchTrashPolicies,
  singleRecoverPolicy,
  multiRecoverPolicies,
  multiHardDeletePolicies,
  singleHardDeletePolicy,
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

  const transportPerformaColors: Record<string, string> = {
    Standard: "blue",
    Express: "orange",
    Premium: "gold",
  };

  const cancellationPolicyColors: Record<string, string> = {
    Flexible: "green",
    Moderate: "orange",
    Strict: "red",
  };

  const showNotification = (
    type: "success" | "error",
    message: string
  ) => {
    api[type]({
      message: type === "success" ? "Success" : "Error",
      description: message,
    });
  };

  const onSearch = (query: string) => {
    setRequest((prev) => ({
      ...prev,
      search: query,
      pageNumber: 1,
    }));
    setPageNumber(1);
  };

  const refreshData = () => {
    fetchTrashPolicies(
      () => setIsLoading(false),
      (error) => {
        setIsLoading(false);
        showNotification("error", error || "Failed to fetch trash");
      },
      request
    );
    fetchCount(
      () => {},
      (error) =>
        showNotification("error", error || "Failed to fetch count")
    );
  };

  useEffect(() => {
    setIsLoading(true);
    refreshData();
  }, [request, fetchTrashPolicies]);

  const handleSingleRecovery = (id: string) => {
    if (!id) {
      showNotification("error", "Invalid policy ID");
      return;
    }
    setRecoveryLoading(id);
    singleRecoverPolicy(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Policy recovered successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover policy");
      }
    );
  };

  const handleSingleHardDelete = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Permanent Delete",
      subTitle: "Are you sure you want to permanently delete this policy?",
      onConfirm: () => {
        setRecoveryLoading(id + "-delete");
        singleHardDeletePolicy(
          id,
          () => {
            setRecoveryLoading(null);
            showNotification(
              "success",
              "Policy permanently deleted!"
            );
            refreshData();
            onSuccess();
            setConfirmDialog({
              isOpen: false,
              title: "",
              subTitle: "",
            });
          },
          (error) => {
            setRecoveryLoading(null);
            showNotification(
              "error",
              error || "Failed to delete policy"
            );
            setConfirmDialog({
              isOpen: false,
              title: "",
              subTitle: "",
            });
          }
        );
      },
    });
  };

  const handleMultiRecovery = () => {
    if (selectedRowKeys.length === 0) {
      showNotification("error", "No policies selected");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Recovery",
      subTitle: `Recover ${selectedRowKeys.length} policies?`,
      onConfirm: () => {
        setIsLoading(true);
        multiRecoverPolicies(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification(
              "success",
              "Policies recovered successfully!"
            );
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({
              isOpen: false,
              title: "",
              subTitle: "",
            });
          },
          (error) => {
            setIsLoading(false);
            showNotification(
              "error",
              error || "Failed to recover policies"
            );
            setConfirmDialog({
              isOpen: false,
              title: "",
              subTitle: "",
            });
          }
        );
      },
    });
  };

  const handleBulkDelete = () => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Hard Delete",
      subTitle: `Are you sure you want to permanently delete ${selectedRowKeys.length} policies?`,
      onConfirm: () => {
        setIsLoading(true);
        multiHardDeletePolicies(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification(
              "success",
              "Policies deleted successfully!"
            );
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({
              isOpen: false,
              title: "",
              subTitle: "",
            });
          },
          (error) => {
            setIsLoading(false);
            showNotification(
              "error",
              error || "Failed to delete policies"
            );
            setConfirmDialog({
              isOpen: false,
              title: "",
              subTitle: "",
            });
          }
        );
      },
    });
  };

  const columns = [
    {
      title: "Transport Performa",
      dataIndex: "TransportPerforma",
      key: "TransportPerforma",
      render: (value: string) => (
        <Tag color={transportPerformaColors[value] || 'default'}>
          {value}
        </Tag>
      ),
      sorter: (a: CancellationPolicy, b: CancellationPolicy) =>
        (a.TransportPerforma || "").localeCompare(b.TransportPerforma || ""),
    },
    {
      title: "Cancellation Policy",
      dataIndex: "CancilationPolcy",
      key: "CancilationPolcy",
      render: (value: string) => (
        <Tag color={cancellationPolicyColors[value] || 'default'}>
          {value}
        </Tag>
      ),
      sorter: (a: CancellationPolicy, b: CancellationPolicy) =>
        (a.CancilationPolcy || "").localeCompare(b.CancilationPolcy || ""),
    },
    {
      title: "Days Until Hard Delete",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (value: number) => `${value} days`,
      sorter: (a: CancellationPolicy, b: CancellationPolicy) =>
        (a.daysUntilHardDelete || 0) - (b.daysUntilHardDelete || 0),
    },
    {
      title: "Action",
      key: "action",
      fixed: "right" as const,
      width: 220,
      render: (_: any, record: CancellationPolicy) => (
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
    getCheckboxProps: (record: CancellationPolicy) => ({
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
          setConfirmDialog({
            isOpen: false,
            title: "",
            subTitle: "",
          })
        }
        okText="Confirm"
        okType="danger"
        cancelText="Cancel"
      >
        <p>{confirmDialog.subTitle}</p>
      </Modal>

      <Card
        title="Cancellation Policies Trash"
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
            placeholder="Search policies"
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
          dataSource={policyTrashState}
          rowSelection={rowSelection}
          scroll={{ x: true }}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} trashed policies`,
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
          locale={{ emptyText: "No policies in Trash found" }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  policyTrashState: state.CANCELLATION_POLICY_REDUCER.trashIds.map(
    (id: string) => ({
      ...state.CANCELLATION_POLICY_REDUCER.trash[id],
      key: id,
    })
  ),
  loading: state.CANCELLATION_POLICY_REDUCER.loading,
  total: state.CANCELLATION_POLICY_REDUCER.trashCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashPolicies: actionCreators.fetchTrashCancellationPolicies,
  singleRecoverPolicy: actionCreators.singleRecoverCancellationPolicy,
  multiRecoverPolicies: actionCreators.multiRecoverCancellationPolicies,
  multiHardDeletePolicies: actionCreators.multiHardDeleteCancellationPolicies,
  singleHardDeletePolicy: actionCreators.singleHardDeleteCancellationPolicy,
  fetchCount: actionCreators.fetchCount,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(RecoveryCancellationPolicy);