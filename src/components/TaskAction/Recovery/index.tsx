import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import {
  Button,
  Card,
  Input,
  Modal,
  notification,
  Space,
  Table,
} from "antd";
import {
  CloseCircleOutlined,
  SearchOutlined,
} from "@ant-design/icons";

import { CollectionQuery } from "../../../shared/models/collection-query.model";
import * as taskActionActions from "../../../state/actionCreators/taskactionActions";

interface TaskAction {
  id: number;
  actionName: string;
  actionDesciption?: string;
  daysUntilHardDelete: number;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchAll: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  fetch: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  create: (
    data: TaskAction,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  fetchById: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
}

interface StateProps {
  taskActions: TaskAction[];
  loading: boolean;
  total: number;
}

interface OwnProps {
  closeedit: () => void;
  onSuccess: () => void;
}

type Props = StateProps & DispatchProps & OwnProps;

const TaskActionRecovery: React.FC<Props> = ({
  taskActions = [],
  loading = false,
  total = 0,
  fetchAll,
  fetch,
  create,
  fetchById,
  closeedit,
  onSuccess,
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [api, contextHolder] = notification.useNotification();

  const showNotification = (type: "success" | "error", message: string) => {
    api[type]({
      message: type === "success" ? "Success" : "Error",
      description: message,
    });
  };

  const refreshData = () => {
    setIsLoading(true);
    fetchAll(
      () => setIsLoading(false),
      (err) => {
        setIsLoading(false);
        showNotification("error", err || "Failed to fetch data");
      },
      { pageNumber, pageSize, search: searchQuery, filters: [] }
    );
  };

  useEffect(() => {
    refreshData();
  }, [pageNumber, pageSize, searchQuery]);

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setPageNumber(1);
  };

  const columns = [
    {
      title: "Action Name",
      dataIndex: "actionName",
      key: "actionName",
    },
    {
      title: "Description",
      dataIndex: "actionDesciption",
      key: "actionDesciption",
    },
    {
      title: "Remaining Time",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (days: number) => <span style={{ color: "red" }}>{days} Days</span>,
    },
  ];

  return (
    <div className="appcontainer">
      {contextHolder}
      <Card
        title="Task Actions"
        extra={
          <a onClick={closeedit}>
            <CloseCircleOutlined />
          </a>
        }
      >
        <Input
          placeholder="Search Task Actions"
          suffix={<SearchOutlined />}
          onChange={(e) => onSearch(e.target.value)}
          style={{ width: 250, marginBottom: 16 }}
          allowClear
        />

        <Table
          rowKey="id"
          loading={loading || isLoading}
          dataSource={taskActions}
          columns={columns}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            onChange: (page, size) => {
              setPageNumber(page);
              setPageSize(size);
            },
          }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  taskActions: state.TASKACTION_REDUCER.taskActions || [],
  loading: state.TASKACTION_REDUCER.loading,
  total: state.TASKACTION_REDUCER.totalCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchAll: taskActionActions.fetchAllTaskActions,
  fetch: taskActionActions.fetchTaskAction,
  create: taskActionActions.createTaskAction,
  fetchById: taskActionActions.fetchTaskActionById,
};

export default connect(mapStateToProps, mapDispatchToProps)(TaskActionRecovery);
