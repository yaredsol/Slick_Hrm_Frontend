import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/campusActions";
import { Card, Table, Button, Input, Space, notification, Modal } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";

interface Campus {
  id: string;
  campusName: string;
  campusCode: string;
  deletedDate?: string;
  [key: string]: any;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchTrashCampus: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverCampus: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverCampuses: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeleteCampuses: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeleteCampus: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
}

interface OwnProps {
  closeedit: () => void;
  onSuccess: () => void;
  viewMode: string;
}

interface StateProps {
  campustrashstate: Campus[];
  loading: boolean;
  total: number;
}

type Props = StateProps & DispatchProps & OwnProps;

const Recovery: React.FC<Props> = ({
  campustrashstate = [],
  loading = false,
  total = 0,
  fetchTrashCampus,
  singleRecoverCampus,
  multiRecoverCampuses,
  multiHardDeleteCampuses,
  singleHardDeleteCampus,
  closeedit,
  onSuccess,
}) => {
  const [pageSize, setPageSize] = useState<number>(5);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [api, contextHolder] = notification.useNotification();
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  });
  const [recoveryLoading, setRecoveryLoading] = useState<string | null>(null);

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

  useEffect(() => {
    setIsLoading(true);
    fetchTrashCampus(
      () => setIsLoading(false),
      (error) => {
        setIsLoading(false);
        showNotification("error", error || "Failed to fetch trash");
      },
      request
    );
  }, [request, fetchTrashCampus]);

  const onSingleRecoveryCampus = (id: string) => {
    setRecoveryLoading(id);
    singleRecoverCampus(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Campus recovered successfully!");
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover campus");
      }
    );
  };

  const onSingleHardDeleteCampus = (id: string) => {
    Modal.confirm({
      title: "Confirm Permanent Delete",
      content: "Are you sure you want to permanently delete this campus?",
      okText: "Delete",
      okButtonProps: { danger: true },
      onOk: () => {
        setRecoveryLoading(id + "-delete");
        singleHardDeleteCampus(
          id,
          () => {
            setRecoveryLoading(null);
            showNotification("success", "Campus permanently deleted!");
            onSuccess();
          },
          (error) => {
            setRecoveryLoading(null);
            showNotification("error", error || "Failed to delete campus");
          }
        );
      },
    });
  };

  const onMultiRecoveryCampus = () => {
    Modal.confirm({
      title: "Confirm Recovery",
      content: `Recover ${selectedRowKeys.length} campuses?`,
      onOk: () => {
        setIsLoading(true);
        multiRecoverCampuses(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Campuses recovered successfully!");
            setSelectedRowKeys([]);
            onSuccess();
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to recover campuses");
          }
        );
      },
    });
  };

  const onBulkDelete = () => {
    Modal.confirm({
      title: "Confirm Hard Delete",
      content: `Are you sure you want to permanently delete ${selectedRowKeys.length} campuses?`,
      okText: "Delete",
      okButtonProps: { danger: true },
      onOk: () => {
        setIsLoading(true);
        multiHardDeleteCampuses(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Campuses deleted successfully!");
            setSelectedRowKeys([]);
            onSuccess();
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to delete campuses");
          }
        );
      },
    });
  };

  const columns = [
    {
      title: "Campus Name",
      dataIndex: "campusName",
      key: "campusName",
      sorter: (a: Campus, b: Campus) =>
        (a.campusName || "").localeCompare(b.campusName || ""),
    },
    {
      title: "Campus Code",
      dataIndex: "campusCode",
      key: "campusCode",
      sorter: (a: Campus, b: Campus) =>
        (a.campusCode || "").localeCompare(b.campusCode || ""),
    },
    {
      title: "Action",
      key: "action",
      fixed: "right" as const,
      width: 220,
      render: (_: any, record: Campus) => (
        <Space size="middle">
          <Button
            type="primary"
            onClick={() => onSingleRecoveryCampus(record.id)}
            loading={recoveryLoading === record.id}
          >
            Recover
          </Button>
          <Button
            danger
            onClick={() => onSingleHardDeleteCampus(record.id)}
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
    getCheckboxProps: (record: Campus) => ({
      disabled: !record.id,
      id: record.id,
    }),
  };

  return (
    <div className="appcontainer">
      {contextHolder}
      <Card
        title="Campus Trash"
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
              onClick={onBulkDelete}
              loading={isLoading}
            >
              Hard Delete ({selectedRowKeys.length})
            </Button>
            <Button
              type="primary"
              onClick={onMultiRecoveryCampus}
              loading={isLoading}
            >
              Recover Selected ({selectedRowKeys.length})
            </Button>
          </Space>
        )}

        <div style={{ marginBottom: 16 }}>
          <Input
            placeholder="Search campuses"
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
          dataSource={campustrashstate}
          rowSelection={rowSelection}
          scroll={{ x: true }}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            pageSizeOptions: ["5", "10", "20", "50"],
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
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  campustrashstate: state.CAMPUS_REDUCER.trashIds.map((id: string) => ({
    ...state.CAMPUS_REDUCER.trash[id],
    key: id,
  })),
  loading: state.CAMPUS_REDUCER.loading,
  total: state.CAMPUS_REDUCER.totalCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashCampus: actionCreators.fetchTrashCampuses,
  singleRecoverCampus: actionCreators.singleRecoverCampus,
  multiRecoverCampuses: actionCreators.multiRecoverCampuses,
  multiHardDeleteCampuses: actionCreators.multiHardDeleteCampuses,
  singleHardDeleteCampus: actionCreators.singleHardDeleteCampus,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(Recovery);
