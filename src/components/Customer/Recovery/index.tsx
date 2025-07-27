import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/customerAction";
import { Card, Table, Button, Input, Space, notification, Modal } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";

interface Customer {
  id: string;
  customerName: string;
  customerAddress?: string;
  website?: string;
  email?: string;
  mobileNo?: string;
  officePhone?: string;
  tinNo: string;
  daysUntilHardDelete?: number;
  [key: string]: any;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchTrashCustomers: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverCustomer: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverCustomers: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeleteCustomers: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeleteCustomer: (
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
  customertrashstate: Customer[];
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

const CustomerRecovery: React.FC<Props> = ({
  customertrashstate = [],
  loading = false,
  total = 0,
  fetchTrashCustomers,
  singleRecoverCustomer,
  multiRecoverCustomers,
  multiHardDeleteCustomers,
  singleHardDeleteCustomer,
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
    fetchTrashCustomers(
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
  }, [request, fetchTrashCustomers]);

  const handleSingleRecovery = (id: string) => {
    if (!id) {
      showNotification("error", "Invalid customer ID");
      return;
    }
    setRecoveryLoading(id);
    singleRecoverCustomer(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Customer recovered successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover customer");
        console.error("Recovery failed:", error);
      }
    );
  };

  const handleSingleHardDelete = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Permanent Delete",
      subTitle: "Are you sure you want to permanently delete this customer?",
      onConfirm: () => {
        setRecoveryLoading(id + "-delete");
        singleHardDeleteCustomer(
          id,
          () => {
            setRecoveryLoading(null);
            showNotification("success", "Customer permanently deleted!");
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setRecoveryLoading(null);
            showNotification("error", error || "Failed to delete customer");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const handleMultiRecovery = () => {
    if (selectedRowKeys.length === 0) {
      showNotification("error", "No customers selected");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Recovery",
      subTitle: `Recover ${selectedRowKeys.length} customers?`,
      onConfirm: () => {
        setIsLoading(true);
        multiRecoverCustomers(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Customers recovered successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to recover customers");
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
      subTitle: `Are you sure you want to permanently delete ${selectedRowKeys.length} customers?`,
      onConfirm: () => {
        setIsLoading(true);
        multiHardDeleteCustomers(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Customers deleted successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to delete customers");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const columns = [
    {
      title: "Customer Name",
      dataIndex: "customerName",
      key: "customerName",
      sorter: (a: Customer, b: Customer) =>
        (a.customerName || "").localeCompare(b.customerName || ""),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      sorter: (a: Customer, b: Customer) =>
        (a.email || "").localeCompare(b.email || ""),
    },
    {
      title: "Phone",
      dataIndex: "mobileNo",
      key: "mobileNo",
      sorter: (a: Customer, b: Customer) =>
        (a.mobileNo || "").localeCompare(b.mobileNo || ""),
    },
    {
      title: "TIN No",
      dataIndex: "tinNo",
      key: "tinNo",
      sorter: (a: Customer, b: Customer) =>
        (a.tinNo || "").localeCompare(b.tinNo || ""),
    },
    {
      title: "Remaining Time",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (days: number) => (
        <span style={{ color: "red" }}>{days} Days Remaining</span>
      ),
      sorter: (a: Customer, b: Customer) =>
        (a.daysUntilHardDelete || 0) - (b.daysUntilHardDelete || 0),
    },
    {
      title: "Action",
      key: "action",
      fixed: "right" as const,
      width: 220,
      render: (_: any, record: Customer) => (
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
    getCheckboxProps: (record: Customer) => ({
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
        title="Customer Trash"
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
            placeholder="Search customers"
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
          dataSource={customertrashstate}
          rowSelection={rowSelection}
          scroll={{ x: true }}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} Trashed customers`,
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
          locale={{ emptyText: "No customers on Trash found" }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  customertrashstate: state.CUSTOMER_REDUCER.trashIds.map((id: string) => ({
    ...state.CUSTOMER_REDUCER.trash[id],
    key: id,
  })),
  loading: state.CUSTOMER_REDUCER.loading,
  total: state.CUSTOMER_REDUCER.trashCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashCustomers: actionCreators.fetchTrashCustomers,
  singleRecoverCustomer: actionCreators.singleRecoverCustomer,
  multiRecoverCustomers: actionCreators.multiRecoverCustomers,
  multiHardDeleteCustomers: actionCreators.multiHardDeleteCustomers,
  singleHardDeleteCustomer: actionCreators.singleHardDeleteCustomer,
  fetchCount: actionCreators.fetchCount,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(CustomerRecovery);