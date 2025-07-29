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
  Tag,
} from "antd";
import {
  CloseCircleOutlined,
  SearchOutlined,
} from "@ant-design/icons";

import { CollectionQuery } from "../../../shared/models/collection-query.model";
import { taskControllerActions } from "../../../state/actionCreators/taskcontrollerActions";
import { TASKCONTROLLER } from "../../../state/actions/actionTaskController";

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
    data: TASKCONTROLLER,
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
  taskControllers: TASKCONTROLLER[];
  loading: boolean;
  total: number;
}

interface OwnProps {
  closeedit: () => void;
  onSuccess: () => void;
}

type Props = StateProps & DispatchProps & OwnProps;

const TaskControllerRecovery: React.FC<Props> = ({
  taskControllers = [],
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
        showNotification("error", err || "Failed to fetch task controllers");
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
      title: "Controller Name",
      dataIndex: "taskcontrollerName",
      key: "taskcontrollerName",
    },
    {
      title: "Company Name",
      dataIndex: "taskcontrollercompanyName",
      key: "taskcontrollercompanyName",
    },
    {
      title: "Address",
      dataIndex: "taskcontrollerAddress",
      key: "taskcontrollerAddress",
    },
    {
      title: "Days Until Hard Delete",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (days: number) => (
        <Tag color={days <= 3 ? "red" : days <= 7 ? "orange" : "green"}>
          {days} Days
        </Tag>
      ),
    },
  ];

  return (
    <div className="appcontainer">
      {contextHolder}
      <Card
        title="Task Controllers"
        extra={
          <a onClick={closeedit}>
            <CloseCircleOutlined />
          </a>
        }
      >
        <Input
          placeholder="Search Task Controllers"
          suffix={<SearchOutlined />}
          onChange={(e) => onSearch(e.target.value)}
          style={{ width: 250, marginBottom: 16 }}
          allowClear
        />

        <Table
          rowKey="id"
          loading={loading || isLoading}
          dataSource={taskControllers}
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
  taskControllers: state.taskController.entities ? Object.values(state.taskController.entities) : [],
  loading: state.taskController.loading,
  total: state.taskController.totalCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchAll: taskControllerActions.fetchAll,
  fetch: taskControllerActions.fetch,
  create: taskControllerActions.create,
  fetchById: taskControllerActions.fetchById,
};

export default connect(mapStateToProps, mapDispatchToProps)(TaskControllerRecovery);