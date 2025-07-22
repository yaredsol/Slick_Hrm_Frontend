import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/paymentmethodAction";
import { Card, Table, Button, Input, Space, notification, Modal } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";

interface PaymentMethod {
  id: string;
  methodName: string;
  paymentType: string;
  processingFee: number;
  isActive: boolean;
  [key: string]: any;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchTrashPaymentMethods: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverPaymentMethod: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverPaymentMethods: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeletePaymentMethods: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeletePaymentMethod: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  fetchPaymentMethodCount: (onSuccess: SuccessCallback, onError: ErrorCallback) => void;
}

interface OwnProps {
  closeedit: () => void;
  onSuccess: () => void;
  viewMode: string;
}

interface StateProps {
  paymentMethodTrashState: PaymentMethod[];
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

const PaymentMethodRecovery: React.FC<Props> = ({
  paymentMethodTrashState = [],
  loading = false,
  total = 0,
  fetchTrashPaymentMethods,
  singleRecoverPaymentMethod,
  multiRecoverPaymentMethods,
  multiHardDeletePaymentMethods,
  singleHardDeletePaymentMethod,
  fetchPaymentMethodCount,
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

  const paymentTypeLabels: Record<string, string> = {
    'credit_card': 'Credit Card',
    'debit_card': 'Debit Card',
    'bank_transfer': 'Bank Transfer',
    'digital_wallet': 'Digital Wallet',
    'other': 'Other'
  };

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
    fetchTrashPaymentMethods(
      () => setIsLoading(false),
      (error) => {
        setIsLoading(false);
        showNotification("error", error || "Failed to fetch trash");
      },
      request
    );
    fetchPaymentMethodCount(
      () => {},
      (error) => showNotification("error", error || "Failed to fetch count")
    );
  };

  useEffect(() => {
    setIsLoading(true);
    refreshData();
  }, [request, fetchTrashPaymentMethods]);

  const handleSingleRecovery = (id: string) => {
    if (!id) {
      showNotification("error", "Invalid payment method ID");
      return;
    }
    setRecoveryLoading(id);
    singleRecoverPaymentMethod(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Payment method recovered successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover payment method");
        console.error("Recovery failed:", error);
      }
    );
  };

  const handleSingleHardDelete = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Permanent Delete",
      subTitle: "Are you sure you want to permanently delete this payment method?",
      onConfirm: () => {
        setRecoveryLoading(id + "-delete");
        singleHardDeletePaymentMethod(
          id,
          () => {
            setRecoveryLoading(null);
            showNotification("success", "Payment method permanently deleted!");
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setRecoveryLoading(null);
            showNotification("error", error || "Failed to delete payment method");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const handleMultiRecovery = () => {
    if (selectedRowKeys.length === 0) {
      showNotification("error", "No payment methods selected");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Recovery",
      subTitle: `Recover ${selectedRowKeys.length} payment methods?`,
      onConfirm: () => {
        setIsLoading(true);
        multiRecoverPaymentMethods(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Payment methods recovered successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to recover payment methods");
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
      subTitle: `Are you sure you want to permanently delete ${selectedRowKeys.length} payment methods?`,
      onConfirm: () => {
        setIsLoading(true);
        multiHardDeletePaymentMethods(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Payment methods deleted successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to delete payment methods");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const columns = [
    {
      title: "Method Name",
      dataIndex: "methodName",
      key: "methodName",
      sorter: (a: PaymentMethod, b: PaymentMethod) =>
        (a.methodName || "").localeCompare(b.methodName || ""),
    },
    {
      title: "Payment Type",
      dataIndex: "paymentType",
      key: "paymentType",
      render: (type: string) => paymentTypeLabels[type] || type,
      sorter: (a: PaymentMethod, b: PaymentMethod) =>
        (a.paymentType || "").localeCompare(b.paymentType || ""),
    },
    {
      title: "Processing Fee",
      dataIndex: "processingFee",
      key: "processingFee",
      render: (fee: number) => `${fee}%`,
      sorter: (a: PaymentMethod, b: PaymentMethod) => a.processingFee - b.processingFee,
    },
    {
      title: "Action",
      key: "action",
      fixed: "right" as const,
      width: 220,
      render: (_: any, record: PaymentMethod) => (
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
    getCheckboxProps: (record: PaymentMethod) => ({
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
        title="Payment Method Trash"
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
            placeholder="Search payment methods"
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
          dataSource={paymentMethodTrashState}
          rowSelection={rowSelection}
          scroll={{ x: true }}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} Trashed payment methods`,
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
          locale={{ emptyText: "No payment methods in Trash found" }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  paymentMethodTrashState: state.PAYMENT_METHOD_REDUCER.trashIds.map((id: string) => ({
    ...state.PAYMENT_METHOD_REDUCER.trash[id],
    key: id,
  })),
  loading: state.PAYMENT_METHOD_REDUCER.loading,
  total: state.PAYMENT_METHOD_REDUCER.trashCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashPaymentMethods: actionCreators.fetchTrashPaymentMethods,
  singleRecoverPaymentMethod: actionCreators.singleRecoverPaymentMethod,
  multiRecoverPaymentMethods: actionCreators.multiRecoverPaymentMethods,
  multiHardDeletePaymentMethods: actionCreators.multiHardDeletePaymentMethods,
  singleHardDeletePaymentMethod: actionCreators.singleHardDeletePaymentMethod,
    fetchPaymentMethodCount: actionCreators.fetchCount,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(PaymentMethodRecovery);