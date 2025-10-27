import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/paymentrequestActions";
import { Card, Table, Button, Input, Space, notification, Modal } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";

interface PaymentRequest {
  id: string;
  requestName: string;
  transportperformaid: string;
  amount: number;
  companyId?: string;
  companyName?: string;
  daysUntilHardDelete?: number;
  [key: string]: any;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchTrashPaymentRequests: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverPaymentRequest: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverPaymentRequests: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeletePaymentRequests: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeletePaymentRequest: (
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
  paymentRequestTrashState: PaymentRequest[];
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

const PaymentRequestRecovery: React.FC<Props> = ({
  paymentRequestTrashState = [],
  loading = false,
  total = 0,
  fetchTrashPaymentRequests,
  singleRecoverPaymentRequest,
  multiRecoverPaymentRequests,
  multiHardDeletePaymentRequests,
  singleHardDeletePaymentRequest,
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
    fetchTrashPaymentRequests(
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
  }, [request, fetchTrashPaymentRequests]);

  const handleSingleRecovery = (id: string) => {
    if (!id) {
      showNotification("error", "Invalid payment request ID");
      return;
    }
    setRecoveryLoading(id);
    singleRecoverPaymentRequest(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Payment request recovered successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover payment request");
        console.error("Recovery failed:", error);
      }
    );
  };

  const handleSingleHardDelete = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Permanent Delete",
      subTitle:
        "Are you sure you want to permanently delete this payment request?",
      onConfirm: () => {
        setRecoveryLoading(id + "-delete");
        singleHardDeletePaymentRequest(
          id,
          () => {
            setRecoveryLoading(null);
            showNotification("success", "Payment request permanently deleted!");
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setRecoveryLoading(null);
            showNotification(
              "error",
              error || "Failed to delete payment request"
            );
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const handleMultiRecovery = () => {
    if (selectedRowKeys.length === 0) {
      showNotification("error", "No payment requests selected");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Recovery",
      subTitle: `Recover ${selectedRowKeys.length} payment requests?`,
      onConfirm: () => {
        setIsLoading(true);
        multiRecoverPaymentRequests(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification(
              "success",
              "Payment requests recovered successfully!"
            );
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification(
              "error",
              error || "Failed to recover payment requests"
            );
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
      subTitle: `Are you sure you want to permanently delete ${selectedRowKeys.length} payment requests?`,
      onConfirm: () => {
        setIsLoading(true);
        multiHardDeletePaymentRequests(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification(
              "success",
              "Payment requests deleted successfully!"
            );
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification(
              "error",
              error || "Failed to delete payment requests"
            );
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const columns = [
    {
      title: "Request Name",
      dataIndex: "requestName",
      key: "requestName",
      sorter: (a: PaymentRequest, b: PaymentRequest) =>
        (a.requestName || "").localeCompare(b.requestName || ""),
    },
    {
      title: "Company",
      dataIndex: "companyName",
      key: "companyName",
      render: (companyName: string) => companyName || "N/A",
      sorter: (a: PaymentRequest, b: PaymentRequest) =>
        (a.companyName || "").localeCompare(b.companyName || ""),
    },
    {
      title: "Transport Performa ID",
      dataIndex: "transportperformaid",
      key: "transportperformaid",
      sorter: (a: PaymentRequest, b: PaymentRequest) =>
        (a.transportperformaid || "").localeCompare(
          b.transportperformaid || ""
        ),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount: number) => `$${amount?.toFixed(2) || '0.00'}`,
      sorter: (a: PaymentRequest, b: PaymentRequest) =>
        (a.amount || 0) - (b.amount || 0),
    },
    {
      title: "Remaining Time",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (days: number) => (
        <span style={{ color: "red" }}>{days} Days Remaining</span>
      ),
      sorter: (a: PaymentRequest, b: PaymentRequest) =>
        (a.daysUntilHardDelete || 0) - (b.daysUntilHardDelete || 0),
    },
    {
      title: "Action",
      key: "action",
      fixed: "right" as const,
      width: 220,
      render: (_: any, record: PaymentRequest) => (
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
    getCheckboxProps: (record: PaymentRequest) => ({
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
        title="Payment Request Trash"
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
            placeholder="Search payment requests"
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
          dataSource={paymentRequestTrashState}
          rowSelection={rowSelection}
          scroll={{ x: true }}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} Trashed payment requests`,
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
          locale={{ emptyText: "No payment requests in Trash found" }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  paymentRequestTrashState: state.PAYMENT_REQUEST_REDUCER.trashIds.map(
    (id: string) => ({
      ...state.PAYMENT_REQUEST_REDUCER.trash[id],
      key: id,
    })
  ),
  loading: state.PAYMENT_REQUEST_REDUCER.loading,
  total: state.PAYMENT_REQUEST_REDUCER.trashCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashPaymentRequests: actionCreators.fetchTrashPaymentRequests,
  singleRecoverPaymentRequest: actionCreators.singleRecoverPaymentRequest,
  multiRecoverPaymentRequests: actionCreators.multiRecoverPaymentRequests,
  multiHardDeletePaymentRequests: actionCreators.multiHardDeletePaymentRequests,
  singleHardDeletePaymentRequest: actionCreators.singleHardDeletePaymentRequest,
  fetchCount: actionCreators.fetchCount,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(PaymentRequestRecovery);