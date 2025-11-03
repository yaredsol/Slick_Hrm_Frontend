import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/paymentrequestsettlementActions";
import { Card, Table, Button, Input, Space, notification, Modal } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import { PAYMENT_REQUEST_SETTLEMENT } from "../../../state/actions/actionPaymentRequestSettlement";

interface PaymentRequestSettlement {
  id: string;
  requestName?: string;
  paymentRequestId: string;
  amount: number;
  vendorName: string;
  vendorTin: string;
  vendorPhone: string;
  note?: string;
  status?: boolean | null;
  rejectionReason?: string;
  daysUntilHardDelete?: number;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchTrashSettlements: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverSettlement: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverSettlements: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeleteSettlements: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeleteSettlement: (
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
  settlementTrashState: PaymentRequestSettlement[];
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

const SettlementRecovery: React.FC<Props> = ({
  settlementTrashState = [],
  loading = false,
  total = 0,
  fetchTrashSettlements,
  singleRecoverSettlement,
  multiRecoverSettlements,
  multiHardDeleteSettlements,
  singleHardDeleteSettlement,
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
    fetchTrashSettlements(
      () => setIsLoading(false),
      (error) => {
        setIsLoading(false);
        showNotification("error", error || "Failed to fetch trash settlements");
      },
      request
    );
    fetchTrashCount(
      () => {},
      (error) =>
        showNotification("error", error || "Failed to fetch trash count")
    );
  };

  useEffect(() => {
    setIsLoading(true);
    refreshData();
  }, [request, fetchTrashSettlements]);

  const handleSingleRecovery = (id: string) => {
    if (!id) {
      showNotification("error", "Invalid settlement ID");
      return;
    }
    setRecoveryLoading(id);
    singleRecoverSettlement(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Settlement recovered successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover settlement");
      }
    );
  };

  const handleSingleHardDelete = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Permanent Delete",
      subTitle: "Are you sure you want to permanently delete this settlement?",
      onConfirm: () => {
        setRecoveryLoading(id + "-delete");
        singleHardDeleteSettlement(
          id,
          () => {
            setRecoveryLoading(null);
            showNotification("success", "Settlement permanently deleted!");
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setRecoveryLoading(null);
            showNotification("error", error || "Failed to delete settlement");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const handleMultiRecovery = () => {
    if (selectedRowKeys.length === 0) {
      showNotification("error", "No settlements selected");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Recovery",
      subTitle: `Recover ${selectedRowKeys.length} settlements?`,
      onConfirm: () => {
        setIsLoading(true);
        multiRecoverSettlements(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Settlements recovered successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to recover settlements");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const handleBulkDelete = () => {
    if (selectedRowKeys.length === 0) return;
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Hard Delete",
      subTitle: `Are you sure you want to permanently delete ${selectedRowKeys.length} settlements?`,
      onConfirm: () => {
        setIsLoading(true);
        multiHardDeleteSettlements(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Settlements deleted successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to delete settlements");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const columns = [
    { title: "Request Name", dataIndex: "requestName", key: "requestName" },
    {
      title: "Payment Request ID",
      dataIndex: "paymentRequestId",
      key: "paymentRequestId",
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount: number) => `ETB ${amount.toFixed(2)}`,
    },
    { title: "Vendor Name", dataIndex: "vendorName", key: "vendorName" },
    { title: "Vendor Tin", dataIndex: "vendorTin", key: "vendorTin" },
    { title: "Vendor Phone", dataIndex: "vendorPhone", key: "vendorPhone" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: boolean | null) =>
        status === null ? "Pending" : status ? "Approved" : "Rejected",
    },
    {
      title: "Remaining Time",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (days: number) => (
        <span style={{ color: "red" }}>{days} Days</span>
      ),
    },
    {
      title: "Action",
      key: "action",
      fixed: "right" as const,
      width: 220,
      render: (_: any, record: PaymentRequestSettlement) => (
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
    onChange: (newSelectedRowKeys: React.Key[]) =>
      setSelectedRowKeys(newSelectedRowKeys as string[]),
    getCheckboxProps: (record: PaymentRequestSettlement) => ({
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
        title="Payment Request Settlements Trash"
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
            placeholder="Search settlements"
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
          dataSource={settlementTrashState}
          rowSelection={rowSelection}
          scroll={{ x: true }}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} Trashed settlements`,
            onChange: (page, size) => {
              setPageNumber(page);
              setPageSize(size);
              setRequest((prev) => ({
                ...prev,
                pageNumber: page,
                pageSize: size,
              }));
            },
          }}
          locale={{ emptyText: "No settlements in Trash found" }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  settlementTrashState: state.PAYMENT_REQUEST_SETTLEMENT_REDUCER.trashIds.map(
    (id: string) => ({
      ...state.PAYMENT_REQUEST_SETTLEMENT_REDUCER.trash[id],
      key: id,
    })
  ),
  loading: state.PAYMENT_REQUEST_SETTLEMENT_REDUCER.loading,
  total: state.PAYMENT_REQUEST_SETTLEMENT_REDUCER.trashCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashSettlements: actionCreators.fetchTrashPaymentRequestSettlements,
  singleRecoverSettlement: actionCreators.singleRecoverPaymentRequestSettlement,
  multiRecoverSettlements: actionCreators.multiRecoverPaymentRequestSettlements,
  multiHardDeleteSettlements:
    actionCreators.multiHardDeletePaymentRequestSettlements,
  singleHardDeleteSettlement:
    actionCreators.singleHardDeletePaymentRequestSettlement,
  fetchTrashCount: actionCreators.fetchCount,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(SettlementRecovery);
