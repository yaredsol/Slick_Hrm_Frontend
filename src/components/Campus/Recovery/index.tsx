import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/campusActions";
import { Card, Table, Button, Input, Space, notification, Modal } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../collection-query/collection.model";

const Recovery = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(5);
  const [pageNumber, setPageNumber] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [api, contextHolder] = notification.useNotification();
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  });

  const showNotification = (type: "success" | "error", message: string) => {
    api[type]({
      message: type === "success" ? "Success" : "Error",
      description: message,
    });
  };

  const onSearch = (query: string) => {
    setRequest((prev) => ({ ...prev, search: query }));
  };

  useEffect(() => {
    setIsLoading(true);
    props.fetchTrashCampus(
      () => setIsLoading(false),
      () => setIsLoading(false),
      request
    );
  }, [request]);

  const columns = [
    {
      title: "Campus",
      dataIndex: "campusName",
      key: "campusName",
      sorter: (a: any, b: any) => a.campusName.localeCompare(b.campusName),
    },
    {
      title: "Action",
      key: "action",
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button
            type="primary"
            onClick={() => onSingleRecoveryCampus(record.id)}
          >
            Recover
          </Button>
        </Space>
      ),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys);
    },
  };

  const onBulkDelete = () => {
    Modal.confirm({
      title: "Confirm Hard Delete",
      content: "Are you sure you want to permanently delete these campuses?",
      onOk: () => {
        setIsLoading(true);
        props.multiHardDeleteCampus(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Campuses deleted successfully!");
            setSelectedRowKeys([]);
          },
          (error: string) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to delete campuses");
          }
        );
      },
    });
  };

  const onMultiRecoveryCampus = () => {
    setIsLoading(true);
    props.multiRecovoryCampus(
      selectedRowKeys,
      () => {
        setIsLoading(false);
        showNotification("success", "Campuses recovered successfully!");
        setSelectedRowKeys([]);
      },
      () => {
        setIsLoading(false);
        showNotification("error", "Failed to recover campuses");
      }
    );
  };

  const onSingleRecoveryCampus = (id: string) => {
    setIsLoading(true);
    props.singleRecovoryCampus(
      id,
      () => {
        setIsLoading(false);
        showNotification("success", "Campus recovered successfully!");
      },
      () => {
        setIsLoading(false);
        showNotification("error", "Failed to recover campus");
      }
    );
  };

  const onClose = () => {
    props.fetchAllCampus(
      () => setIsLoading(false),
      () => setIsLoading(false),
      request
    );
    props.closeedit();
  };

  return (
    <div className="appcontainer">
      {contextHolder}
      <Card
        title="Campus Trash"
        extra={
          <a onClick={onClose}>
            <CloseCircleOutlined />
          </a>
        }
      >
        {selectedRowKeys.length > 0 && (
          <Space style={{ marginBottom: 16 }}>
            <Button
              type="primary"
              danger
              onClick={onBulkDelete}
              loading={isLoading}
            >
              Hard Delete
            </Button>
            <Button
              type="primary"
              onClick={onMultiRecoveryCampus}
              loading={isLoading}
            >
              Multi-Recover
            </Button>
          </Space>
        )}

        <div style={{ marginBottom: 16 }}>
          <Input
            placeholder="Search campuses"
            suffix={<SearchOutlined />}
            onChange={(e) => onSearch(e.target.value)}
            style={{ width: 200 }}
          />
        </div>

        <Table
          rowKey="id"
          loading={isLoading}
          columns={columns}
          dataSource={props.campustrashstate}
          rowSelection={rowSelection}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: props.total,
            showSizeChanger: true,
            onChange: (page, pageSize) => {
              setPageNumber(page);
              setPageSize(pageSize);
              setRequest((prev) => ({ ...prev, pageNumber: page, pageSize }));
            },
          }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  campustrashstate: state.CAMPUS_REDUCER.campustrashstate,
  loading: state.CAMPUS_REDUCER.loading,
  total: state.CAMPUS_REDUCER.total,
});

const mapActionsToProps = {
  fetchTrashCampus: actionCreators.fetchTrashCampuses,
  fetchAllCampus: actionCreators.fetchAllCampuses,
  singleRecovoryCampus: actionCreators.singleRecoverCampus,
  multiRecovoryCampus: actionCreators.multiRecoverCampuses,
  multiHardDeleteCampus: actionCreators.multiHardDeleteCampuses,
};

export default connect(mapStateToProps, mapActionsToProps)(Recovery);
