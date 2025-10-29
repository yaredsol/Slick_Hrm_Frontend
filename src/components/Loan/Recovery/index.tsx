import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/loanActions";
import { Card, Table, Button, Input, Space, notification, Modal } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";

interface Loan {
  id: string;
  companyName: string;
  companyAccount: string;
  amount: number;
  loanFrom: string;
  status: 'Approved' | 'Rejected';
  daysUntilHardDelete?: number;
  [key: string]: any;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: any) => void;

interface DispatchProps {
  fetchTrashLoans: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverLoan: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverLoans: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeleteLoans: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeleteLoan: (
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
  loantrashstate: Loan[];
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

const Recovery: React.FC<Props> = ({
  loantrashstate = [],
  loading = false,
  total = 0,
  fetchTrashLoans,
  singleRecoverLoan,
  multiRecoverLoans,
  multiHardDeleteLoans,
  singleHardDeleteLoan,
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
    fetchTrashLoans(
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
  }, [request, fetchTrashLoans]);

  const handleSingleRecovery = (id: string) => {
    if (!id) {
      showNotification("error", "Invalid loan ID");
      return;
    }
    setRecoveryLoading(id);
    singleRecoverLoan(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Loan recovered successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover loan");
        console.error("Recovery failed:", error);
      }
    );
  };

  const handleSingleHardDelete = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Permanent Delete",
      subTitle: "Are you sure you want to permanently delete this loan?",
      onConfirm: () => {
        setRecoveryLoading(id + "-delete");
        singleHardDeleteLoan(
          id,
          () => {
            setRecoveryLoading(null);
            showNotification("success", "Loan permanently deleted!");
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setRecoveryLoading(null);
            showNotification("error", error.data || "Failed to delete loan");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const handleMultiRecovery = () => {
    if (selectedRowKeys.length === 0) {
      showNotification("error", "No loans selected");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Recovery",
      subTitle: `Recover ${selectedRowKeys.length} loans?`,
      onConfirm: () => {
        setIsLoading(true);
        multiRecoverLoans(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Loans recovered successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to recover loans");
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
      subTitle: `Are you sure you want to permanently delete ${selectedRowKeys.length} loans?`,
      onConfirm: () => {
        setIsLoading(true);
        multiHardDeleteLoans(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Loans deleted successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to delete loans");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const columns = [
    {
      title: "Company Name",
      dataIndex: "companyName",
      key: "companyName",
      sorter: (a: Loan, b: Loan) =>
        (a.companyName || "").localeCompare(b.companyName || ""),
    },
    {
      title: "Company Account",
      dataIndex: "companyAccount",
      key: "companyAccount",
      sorter: (a: Loan, b: Loan) =>
        (a.companyAccount || "").localeCompare(b.companyAccount || ""),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount: number) => `${amount?.toLocaleString()}`,
      sorter: (a: Loan, b: Loan) => (a.amount || 0) - (b.amount || 0),
    },
    {
      title: "Loan From",
      dataIndex: "loanFrom",
      key: "loanFrom",
      sorter: (a: Loan, b: Loan) =>
        (a.loanFrom || "").localeCompare(b.loanFrom || ""),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <span style={{ 
          color: status === 'Approved' ? '#52c41a' : '#ff4d4f',
          fontWeight: 'bold'
        }}>
          {status}
        </span>
      ),
    },
    {
      title: "Remaining Time",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (days: number) => (
        <span style={{ color: "red" }}>{days} Days Remaining</span>
      ),
      sorter: (a: Loan, b: Loan) =>
        (a.daysUntilHardDelete || 0) - (b.daysUntilHardDelete || 0),
    },
    {
      title: "Action",
      key: "action",
      fixed: "right" as const,
      width: 220,
      render: (_: any, record: Loan) => (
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
    getCheckboxProps: (record: Loan) => ({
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
        title="Loan Trash"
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
            placeholder="Search loans"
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
          dataSource={loantrashstate}
          rowSelection={rowSelection}
          scroll={{ x: true }}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} Trashed loans`,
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
          locale={{ emptyText: "No loans on Trash found" }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  loantrashstate: state.LOAN_REDUCER.trashIds.map((id: string) => ({
    ...state.LOAN_REDUCER.trash[id],
    key: id,
  })),
  loading: state.LOAN_REDUCER.loading,
  total: state.LOAN_REDUCER.trashCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashLoans: actionCreators.fetchTrashLoans,
  singleRecoverLoan: actionCreators.singleRecoverLoan,
  multiRecoverLoans: actionCreators.multiRecoverLoans,
  multiHardDeleteLoans: actionCreators.multiHardDeleteLoans,
  singleHardDeleteLoan: actionCreators.singleHardDeleteLoan,
  fetchCount: actionCreators.fetchCount,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(Recovery);