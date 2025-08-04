import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/companyaccountActions";
import { Card, Table, Button, Input, Space, notification, Modal } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import { COMPANY_ACCOUNT } from "../../../state/actions/actioncompanyaccount";

interface CompanyAccount {
  id: string;
  companyId: string;
  accountName: string;
  bankName: string;
  bankAccountNumber: string;
  daysUntilHardDelete?: number;
  [key: string]: any;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchTrashCompanyAccounts: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverCompanyAccount: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverCompanyAccounts: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeleteCompanyAccounts: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeleteCompanyAccount: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  fetchCompanyAccountCount: (onSuccess: SuccessCallback, onError: ErrorCallback) => void;
}

interface OwnProps {
  closeedit: () => void;
  onSuccess: () => void;
  viewMode: string;
}

interface StateProps {
  companyAccountTrashState: COMPANY_ACCOUNT[];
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

const CompanyAccountRecovery: React.FC<Props> = ({
  companyAccountTrashState = [],
  loading = false,
  total = 0,
  fetchTrashCompanyAccounts,
  singleRecoverCompanyAccount,
  multiRecoverCompanyAccounts,
  multiHardDeleteCompanyAccounts,
  singleHardDeleteCompanyAccount,
  fetchCompanyAccountCount,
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
    fetchTrashCompanyAccounts(
      () => setIsLoading(false),
      (error) => {
        setIsLoading(false);
        showNotification("error", error || "Failed to fetch trash");
      },
      request
    );
    fetchCompanyAccountCount(
      () => {},
      (error) => showNotification("error", error || "Failed to fetch count")
    );
  };

  useEffect(() => {
    setIsLoading(true);
    refreshData();
  }, [request, fetchTrashCompanyAccounts]);

  const handleSingleRecovery = (id: string) => {
    if (!id) {
      showNotification("error", "Invalid company account ID");
      return;
    }
    setRecoveryLoading(id);
    singleRecoverCompanyAccount(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Company account recovered successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover company account");
        console.error("Recovery failed:", error);
      }
    );
  };

  const handleSingleHardDelete = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Permanent Delete",
      subTitle: "Are you sure you want to permanently delete this company account?",
      onConfirm: () => {
        setRecoveryLoading(id + "-delete");
        singleHardDeleteCompanyAccount(
          id,
          () => {
        setRecoveryLoading(null);
        showNotification("success", "Company account permanently deleted!");
        refreshData();
        onSuccess();
        setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to delete company account");
        setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
      }
    );
  },
});
};

const handleMultiRecovery = () => {
  if (selectedRowKeys.length === 0) {
    showNotification("error", "No company accounts selected");
    return;
  }
  setConfirmDialog({
    isOpen: true,
    title: "Confirm Recovery",
    subTitle: `Recover ${selectedRowKeys.length} company accounts?`,
    onConfirm: () => {
      setIsLoading(true);
      multiRecoverCompanyAccounts(
        selectedRowKeys,
        () => {
          setIsLoading(false);
          showNotification("success", "Company accounts recovered successfully!");
          setSelectedRowKeys([]);
          refreshData();
          onSuccess();
          setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
        },
        (error) => {
          setIsLoading(false);
          showNotification("error", error || "Failed to recover company accounts");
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
    subTitle: `Are you sure you want to permanently delete ${selectedRowKeys.length} company accounts?`,
    onConfirm: () => {
      setIsLoading(true);
      multiHardDeleteCompanyAccounts(
        selectedRowKeys,
        () => {
          setIsLoading(false);
          showNotification("success", "Company accounts deleted successfully!");
          setSelectedRowKeys([]);
          refreshData();
          onSuccess();
          setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
        },
        (error) => {
          setIsLoading(false);
          showNotification("error", error || "Failed to delete company accounts");
          setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
        }
      );
    },
  });
};

const columns = [
  {
    title: "Account Name",
    dataIndex: "accountName",
    key: "accountName",
    sorter: (a: CompanyAccount, b: CompanyAccount) =>
      (a.accountName || "").localeCompare(b.accountName || ""),
  },
  {
    title: "Bank Name",
    dataIndex: "bankName",
    key: "bankName",
    sorter: (a: CompanyAccount, b: CompanyAccount) =>
      (a.bankName || "").localeCompare(b.bankName || ""),
  },
  {
    title: "Bank Account Number",
    dataIndex: "bankAccountNumber",
    key: "bankAccountNumber",
    sorter: (a: CompanyAccount, b: CompanyAccount) =>
      (a.bankAccountNumber || "").localeCompare(b.bankAccountNumber || ""),
  },
  {
    title: "Company ID",
    dataIndex: "companyId",
    key: "companyId",
    sorter: (a: CompanyAccount, b: CompanyAccount) =>
      (a.companyId || "").localeCompare(b.companyId || ""),
  },
  {
    title: "Remaining Time",
    dataIndex: "daysUntilHardDelete",
    key: "daysUntilHardDelete",
    render: (days: number) => (
      <span style={{ color: "red" }}>{days} Days Remaining</span>
    ),
    sorter: (a: CompanyAccount, b: CompanyAccount) =>
      (a.daysUntilHardDelete || 0) - (b.daysUntilHardDelete || 0),
  },
  {
    title: "Action",
    key: "action",
    fixed: "right" as const,
    width: 220,
    render: (_: any, record: CompanyAccount) => (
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
  getCheckboxProps: (record: CompanyAccount) => ({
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
      title="Company Account Trash"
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
          placeholder="Search company accounts"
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
        dataSource={companyAccountTrashState}
        rowSelection={rowSelection}
        scroll={{ x: true }}
        pagination={{
          current: pageNumber,
          pageSize: pageSize,
          total: total,
          showSizeChanger: true,
          pageSizeOptions: ["10", "20", "50"],
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} Trashed company accounts`,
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
        locale={{ emptyText: "No company accounts on Trash found" }}
      />
    </Card>
  </div>
);
};

const mapStateToProps = (state: any): StateProps => ({
  companyAccountTrashState: state.COMPANYACCOUNT_REDUCER.trashIds.map((id: string) => ({
    ...state.COMPANYACCOUNT_REDUCER.trash[id] ,
    key: id,
  })),
  loading: state.COMPANYACCOUNT_REDUCER.loading,
  total: state.COMPANYACCOUNT_REDUCER.trashCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashCompanyAccounts: actionCreators.fetchTrashCompanyAccounts,
  singleRecoverCompanyAccount: actionCreators.singleRecoverCompanyAccount,
  multiRecoverCompanyAccounts: actionCreators.multiRecoverCompanyAccounts,
  multiHardDeleteCompanyAccounts: actionCreators.multiHardDeleteCompanyAccounts,
  singleHardDeleteCompanyAccount: actionCreators.singleHardDeleteCompanyAccount,
  fetchCompanyAccountCount: actionCreators.fetchCount,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(CompanyAccountRecovery);