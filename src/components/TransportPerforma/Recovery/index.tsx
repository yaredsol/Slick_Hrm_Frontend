import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/transportperformaAction";
import { Card, Table, Button, Input, Space, notification, Modal } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";

interface TransportPerforma {
  id: string;
  transportPerformaNo: string;
  transportDate: string;
  vehiclePlateNo: string;
  driverName: string;
  performedBy: string;
  daysUntilHardDelete: number;
  [key: string]: any;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchTrashTransportPerformas: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverTransportPerforma: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverTransportPerformas: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeleteTransportPerformas: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeleteTransportPerforma: (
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
  trashTransportPerformas: TransportPerforma[];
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

const RecoveryTransportPerforma: React.FC<Props> = ({
  trashTransportPerformas = [],
  loading = false,
  total = 0,
  fetchTrashTransportPerformas,
  singleRecoverTransportPerforma,
  multiRecoverTransportPerformas,
  multiHardDeleteTransportPerformas,
  singleHardDeleteTransportPerforma,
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
    fetchTrashTransportPerformas(
      () => setIsLoading(false),
      (error) => {
        setIsLoading(false);
        showNotification("error", error || "Failed to fetch trashed items");
      },
      request
    );
    fetchTrashCount(
      () => {},
      (error) => showNotification("error", error || "Failed to fetch count")
    );
  };

  useEffect(() => {
    setIsLoading(true);
    refreshData();
  }, [request, fetchTrashTransportPerformas]);

  const handleSingleRecovery = (id: string) => {
    if (!id) {
      showNotification("error", "Invalid transport performa ID");
      return;
    }
    setRecoveryLoading(id);
    singleRecoverTransportPerforma(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Transport Performa recovered successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover transport performa");
      }
    );
  };

  const handleSingleHardDelete = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Permanent Delete",
      subTitle: "Are you sure you want to permanently delete this transport performa?",
      onConfirm: () => {
        setRecoveryLoading(id + "-delete");
        singleHardDeleteTransportPerforma(
          id,
          () => {
            setRecoveryLoading(null);
            showNotification("success", "Transport Performa permanently deleted!");
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setRecoveryLoading(null);
            showNotification("error", error || "Failed to delete transport performa");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const handleMultiRecovery = () => {
    if (selectedRowKeys.length === 0) {
      showNotification("error", "No transport performas selected");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Recovery",
      subTitle: `Recover ${selectedRowKeys.length} transport performas?`,
      onConfirm: () => {
        setIsLoading(true);
        multiRecoverTransportPerformas(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Transport Performas recovered successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to recover transport performas");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const handleBulkDelete = () => {
    if (selectedRowKeys.length === 0) {
      showNotification("error", "No transport performas selected");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Hard Delete",
      subTitle: `Are you sure you want to permanently delete ${selectedRowKeys.length} transport performas?`,
      onConfirm: () => {
        setIsLoading(true);
        multiHardDeleteTransportPerformas(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Transport Performas deleted successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to delete transport performas");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const columns = [
    {
      title: "Performa No",
      dataIndex: "transportPerformaNo",
      key: "transportPerformaNo",
      sorter: (a: TransportPerforma, b: TransportPerforma) =>
        a.transportPerformaNo.localeCompare(b.transportPerformaNo),
    },
    {
      title: "Transport Date",
      dataIndex: "transportDate",
      key: "transportDate",
      sorter: (a: TransportPerforma, b: TransportPerforma) =>
        a.transportDate.localeCompare(b.transportDate),
    },
    {
      title: "Vehicle Plate No",
      dataIndex: "vehiclePlateNo",
      key: "vehiclePlateNo",
      sorter: (a: TransportPerforma, b: TransportPerforma) =>
        a.vehiclePlateNo.localeCompare(b.vehiclePlateNo),
    },
    {
      title: "Driver Name",
      dataIndex: "driverName",
      key: "driverName",
      sorter: (a: TransportPerforma, b: TransportPerforma) =>
        a.driverName.localeCompare(b.driverName),
    },
    {
      title: "Performed By",
      dataIndex: "performedBy",
      key: "performedBy",
      sorter: (a: TransportPerforma, b: TransportPerforma) =>
        a.performedBy.localeCompare(b.performedBy),
    },
    {
      title: "Remaining Time",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (days: number) => <span style={{ color: "red" }}>{days} Days Remaining</span>,
      sorter: (a: TransportPerforma, b: TransportPerforma) =>
        (a.daysUntilHardDelete || 0) - (b.daysUntilHardDelete || 0),
    },
    {
      title: "Action",
      key: "action",
      fixed: "right" as const,
      width: 220,
      render: (_: any, record: TransportPerforma) => (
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
    getCheckboxProps: (record: TransportPerforma) => ({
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
        onCancel={() => setConfirmDialog({ isOpen: false, title: "", subTitle: "" })}
        okText="Confirm"
        okType="danger"
        cancelText="Cancel"
      >
        <p>{confirmDialog.subTitle}</p>
      </Modal>

      <Card
        title="Transport Performa Trash"
        extra={<a onClick={closeedit}><CloseCircleOutlined /></a>}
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
            <Button type="primary" onClick={handleMultiRecovery} loading={isLoading}>
              Recover Selected ({selectedRowKeys.length})
            </Button>
          </Space>
        )}

        <div style={{ marginBottom: 16 }}>
          <Input
            placeholder="Search transport performas"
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
          dataSource={trashTransportPerformas}
          rowSelection={rowSelection}
          scroll={{ x: true }}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} trashed transport performas`,
            onChange: (page, pageSize) => {
              setPageNumber(page);
              setPageSize(pageSize);
              setRequest((prev) => ({ ...prev, pageNumber: page, pageSize }));
            },
          }}
          locale={{ emptyText: "No trashed transport performas found" }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  trashTransportPerformas: state.TRANSPORT_PERFORMA_REDUCER.trashIds.map((id: string) => ({
    ...state.TRANSPORT_PERFORMA_REDUCER.trash[id],
    key: id,
  })),
  loading: state.TRANSPORT_PERFORMA_REDUCER.loading,
  total: state.TRANSPORT_PERFORMA_REDUCER.trashCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashTransportPerformas: actionCreators.fetchTrashTransportPerformas,
  singleRecoverTransportPerforma: actionCreators.singleRecoverTransportPerforma,
  multiRecoverTransportPerformas: actionCreators.multiRecoverTransportPerformas,
  multiHardDeleteTransportPerformas: actionCreators.multiHardDeleteTransportPerformas,
  singleHardDeleteTransportPerforma: actionCreators.singleHardDeleteTransportPerforma,
  fetchTrashCount: actionCreators.fetchCount,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(RecoveryTransportPerforma);
