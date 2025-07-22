import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { Card, Table, Button, Input, Space, notification, Modal } from "antd";
import {
  CloseCircleOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import * as actionCreators from "../../../state/actionCreators/term&conditionAction";
import { TERM_AND_CONDITION } from "../../../state/actions/actionTerm&Condition";

interface TermAndCondition extends TERM_AND_CONDITION {}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchTrashTermAndConditions: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverTermAndCondition: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverTermAndConditions: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeleteTermAndConditions: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeleteTermAndCondition: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  fetchTrashCount: (onSuccess: SuccessCallback, onError: ErrorCallback) => void;
}

interface OwnProps {
  closeedit: () => void;
  onSuccess: () => void;
  viewMode: string;
}

interface StateProps {
  termAndConditionTrashState: TermAndCondition[];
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

const RecoveryTermAndCondition: React.FC<Props> = ({
  termAndConditionTrashState = [],
  loading = false,
  total = 0,
  fetchTrashTermAndConditions,
  singleRecoverTermAndCondition,
  multiRecoverTermAndConditions,
  multiHardDeleteTermAndConditions,
  singleHardDeleteTermAndCondition,
  fetchTrashCount,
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
    fetchTrashTermAndConditions(
      () => setIsLoading(false),
      (error) => {
        setIsLoading(false);
        showNotification("error", error || "Failed to fetch trash.");
      },
      request
    );
    fetchTrashCount(
      () => {},
      (error) => showNotification("error", error || "Failed to fetch count.")
    );
  };

  useEffect(() => {
    setIsLoading(true);
    refreshData();
  }, [request, fetchTrashTermAndConditions]);

  const handleSingleRecovery = (id: string) => {
    if (!id) {
      showNotification("error", "Invalid term ID");
      return;
    }
    setRecoveryLoading(id);
    singleRecoverTermAndCondition(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Term recovered successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover term.");
      }
    );
  };

  const handleSingleHardDelete = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Permanent Delete",
      subTitle: "Are you sure you want to permanently delete this term?",
      onConfirm: () => {
        setRecoveryLoading(id + "-delete");
        singleHardDeleteTermAndCondition(
          id,
          () => {
            setRecoveryLoading(null);
            showNotification("success", "Term permanently deleted!");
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
            showNotification("error", error || "Failed to delete term.");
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
      showNotification("error", "No terms selected.");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Recovery",
      subTitle: `Recover ${selectedRowKeys.length} terms?`,
      onConfirm: () => {
        setIsLoading(true);
        multiRecoverTermAndConditions(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Terms recovered successfully!");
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
            showNotification("error", error || "Failed to recover terms.");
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
    if (selectedRowKeys.length === 0) {
      showNotification("error", "No terms selected.");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Hard Delete",
      subTitle: `Are you sure you want to permanently delete ${selectedRowKeys.length} terms?`,
      onConfirm: () => {
        setIsLoading(true);
        multiHardDeleteTermAndConditions(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Terms deleted successfully!");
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
            showNotification("error", error || "Failed to delete terms.");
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
      title: "Term Name",
      dataIndex: "termName",
      key: "termName",
      sorter: (a: TermAndCondition, b: TermAndCondition) =>
        (a.termName || "").localeCompare(b.termName || ""),
    },
    {
      title: "Created By",
      dataIndex: "createdBy",
      key: "createdBy",
      sorter: (a: TermAndCondition, b: TermAndCondition) =>
        (a.createdBy || "").localeCompare(b.createdBy || ""),
    },
    {
      title: "Remaining Time",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (days: number) => (
        <span style={{ color: "red" }}>{days} Days Remaining</span>
      ),
      sorter: (a: TermAndCondition, b: TermAndCondition) =>
        (a.daysUntilHardDelete || 0) - (b.daysUntilHardDelete || 0),
    },
    {
      title: "Action",
      key: "action",
      fixed: "right" as const,
      width: 220,
      render: (_: any, record: TermAndCondition) => (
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
    getCheckboxProps: (record: TermAndCondition) => ({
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
        title="Term and Condition Trash"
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
            placeholder="Search terms"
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
          dataSource={termAndConditionTrashState}
          rowSelection={rowSelection}
          scroll={{ x: true }}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} trashed terms`,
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
          locale={{ emptyText: "No trashed terms found." }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  termAndConditionTrashState: state.TERM_AND_CONDITION_REDUCER.trashIds.map(
    (id: string) => ({
      ...state.TERM_AND_CONDITION_REDUCER.trash[id],
      key: id,
    })
  ),
  loading: state.TERM_AND_CONDITION_REDUCER.loading,
  total: state.TERM_AND_CONDITION_REDUCER.trashCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashTermAndConditions:
    actionCreators.fetchTrashTermAndConditions,
  singleRecoverTermAndCondition:
    actionCreators.singleRecoverTermAndCondition,
  multiRecoverTermAndConditions:
    actionCreators.multiRecoverTermAndConditions,
  multiHardDeleteTermAndConditions:
    actionCreators.multiHardDeleteTermAndConditions,
  singleHardDeleteTermAndCondition:
    actionCreators.singleHardDeleteTermAndCondition,
  fetchTrashCount: actionCreators.fetchTermAndConditionCount,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(RecoveryTermAndCondition);
