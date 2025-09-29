// components/CarSale/Recovery/index.tsx

import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/carSaleActions";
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
  RedoOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import { CAR_SALE } from "../../../state/actions/actionCarSale";

interface CarSale {
  id: string;
  carId: string;
  carName?: string;
  unitPrice: number;
  totalPrice: number;
  motorNumber: string;
  modelNumber: string;
  chassisNo: string;
  soldStatus: boolean;
  approvedstatus: boolean;
  authorizedstatus: boolean;
  daysUntilHardDelete?: number;
  [key: string]: any;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchTrashCarSales: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverCarSale: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverCarSales: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeleteCarSales: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeleteCarSale: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  fetchCarSaleCount: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
}

interface OwnProps {
  closeRecovery: () => void;
  onSuccess: () => void;
  viewMode: string;
}

interface StateProps {
  carSaleTrashState: CarSale[];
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

const RecoveryCarSales: React.FC<Props> = ({
  carSaleTrashState = [],
  loading = false,
  total = 0,
  fetchTrashCarSales,
  singleRecoverCarSale,
  multiRecoverCarSales,
  multiHardDeleteCarSales,
  singleHardDeleteCarSale,
  fetchCarSaleCount,
  closeRecovery,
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
      placement: "topRight",
    });
  };

  // Format price with dollar sign and commas
  const formatPrice = (price: number) => {
    return `$ ${
      price?.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }) || "0.00"
    }`;
  };

  const onSearch = (query: string) => {
    setRequest((prev) => ({ ...prev, search: query, pageNumber: 1 }));
    setPageNumber(1);
  };

  const refreshData = () => {
    fetchTrashCarSales(
      () => setIsLoading(false),
      (error) => {
        setIsLoading(false);
        showNotification("error", error || "Failed to fetch trash car sales");
      },
      request
    );
    fetchCarSaleCount(
      () => {},
      (error) => showNotification("error", error || "Failed to fetch count")
    );
  };

  useEffect(() => {
    setIsLoading(true);
    refreshData();
  }, [request, fetchTrashCarSales]);

  const handleSingleRecovery = (id: string) => {
    if (!id) {
      showNotification("error", "Invalid car sale ID");
      return;
    }
    setRecoveryLoading(id);
    singleRecoverCarSale(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Car sale recovered successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover car sale");
        console.error("Recovery failed:", error);
      }
    );
  };

  const handleSingleHardDelete = (
    id: string,
    carName: string = "this car sale"
  ) => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Permanent Delete",
      subTitle: `Are you sure you want to permanently delete "${carName}"? This action cannot be undone.`,
      onConfirm: () => {
        setRecoveryLoading(id + "-delete");
        singleHardDeleteCarSale(
          id,
          () => {
            setRecoveryLoading(null);
            showNotification("success", "Car sale permanently deleted!");
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setRecoveryLoading(null);
            showNotification("error", error || "Failed to delete car sale");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const handleMultiRecovery = () => {
    if (selectedRowKeys.length === 0) {
      showNotification("error", "No car sales selected");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Recovery",
      subTitle: `Recover ${selectedRowKeys.length} car sales?`,
      onConfirm: () => {
        setIsLoading(true);
        multiRecoverCarSales(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Car sales recovered successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to recover car sales");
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
      subTitle: `Are you sure you want to permanently delete ${selectedRowKeys.length} car sales? This action cannot be undone.`,
      onConfirm: () => {
        setIsLoading(true);
        multiHardDeleteCarSales(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Car sales deleted successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to delete car sales");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const columns = [
    {
      title: "Car Name",
      dataIndex: "carName",
      key: "carName",
      sorter: (a: CarSale, b: CarSale) =>
        (a.carName || "").localeCompare(b.carName || ""),
    },
    {
      title: "Model Number",
      dataIndex: "modelNumber",
      key: "modelNumber",
      sorter: (a: CarSale, b: CarSale) =>
        (a.modelNumber || "").localeCompare(b.modelNumber || ""),
    },
    {
      title: "Unit Price",
      dataIndex: "unitPrice",
      key: "unitPrice",
      render: (price: number) => formatPrice(price),
      sorter: (a: CarSale, b: CarSale) =>
        (a.unitPrice || 0) - (b.unitPrice || 0),
    },
    {
      title: "Status",
      key: "status",
      render: (_: any, record: CarSale) => (
        <Space direction="vertical" size="small">
          <Tag
            color={record.soldStatus ? "green" : "blue"}
            style={{ margin: 0 }}
          >
            {record.soldStatus ? "Sold" : "Available"}
          </Tag>
          <Tag
            color={record.approvedstatus ? "green" : "orange"}
            style={{ margin: 0 }}
          >
            {record.approvedstatus ? "Approved" : "Pending"}
          </Tag>
        </Space>
      ),
    },
    {
      title: "Remaining Time",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (days: number) => (
        <span
          style={{ color: days < 10 ? "red" : "orange", fontWeight: "bold" }}
        >
          {days} Days Remaining
        </span>
      ),
      sorter: (a: CarSale, b: CarSale) =>
        (a.daysUntilHardDelete || 0) - (b.daysUntilHardDelete || 0),
    },
    {
      title: "Action",
      key: "action",
      fixed: "right" as const,
      width: 200,
      render: (_: any, record: CarSale) => (
        <Space size="middle">
          <Button
            type="primary"
            icon={<RedoOutlined />}
            onClick={() => handleSingleRecovery(record.id)}
            loading={recoveryLoading === record.id}
            size="small"
          >
            Recover
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleSingleHardDelete(record.id, record.carName)}
            loading={recoveryLoading === record.id + "-delete"}
            size="small"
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
    getCheckboxProps: (record: CarSale) => ({
      disabled: !record.id,
      id: record.id,
    }),
  };

  return (
    <div className="insidefrontcontainer">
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
        title="Car Sale Recovery"
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={closeRecovery}
          />
        }
        style={{ minHeight: "80vh" }}
      >
        {selectedRowKeys.length > 0 && (
          <Space style={{ marginBottom: 16 }}>
            <Button
              type="primary"
              danger
              icon={<DeleteOutlined />}
              onClick={handleBulkDelete}
              loading={isLoading}
            >
              Hard Delete ({selectedRowKeys.length})
            </Button>
            <Button
              type="primary"
              icon={<RedoOutlined />}
              onClick={handleMultiRecovery}
              loading={isLoading}
            >
              Recover Selected ({selectedRowKeys.length})
            </Button>
          </Space>
        )}

        <div style={{ marginBottom: 16 }}>
          <Input
            placeholder="Search car sales..."
            suffix={<SearchOutlined />}
            onChange={(e) => onSearch(e.target.value)}
            style={{ width: 250 }}
            allowClear
          />
        </div>

        <Table
          rowKey="id"
          loading={isLoading}
          columns={columns}
          dataSource={carSaleTrashState}
          rowSelection={rowSelection}
          scroll={{ x: 800 }}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} trashed car sales`,
            onChange: (page, pageSize) => {
              setPageNumber(page);
              setPageSize(pageSize || 10);
              setRequest((prev) => ({
                ...prev,
                pageNumber: page,
                pageSize: pageSize || 10,
              }));
            },
          }}
          locale={{ emptyText: "No car sales in trash found" }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  carSaleTrashState:
    state.CARSALE_REDUCER?.trashIds?.map((id: string) => ({
      ...state.CARSALE_REDUCER?.trash?.[id],
      key: id,
    })) || [],
  loading: state.CARSALE_REDUCER?.loading || false,
  total: state.CARSALE_REDUCER?.trashCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashCarSales: actionCreators.fetchTrashCarSales,
  singleRecoverCarSale: actionCreators.singleRecoverCarSale,
  multiRecoverCarSales: actionCreators.multiRecoverCarSales,
  multiHardDeleteCarSales: actionCreators.multiHardDeleteCarSales,
  singleHardDeleteCarSale: actionCreators.singleHardDeleteCarSale,
  fetchCarSaleCount: actionCreators.fetchCount,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(RecoveryCarSales);
