import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/employeeAction";
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  notification,
  Modal,
  Typography,
} from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import dayjs from "dayjs";

const { Text } = Typography;

interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  username: string;
  position: string;
  companyid: string;
  roleid: string;
  dateOfBirth: string;
  employmentIdNumber: string;
  tinNumber: string;
  daysUntilHardDelete?: number;
  [key: string]: any;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface DispatchProps {
  fetchTrashEmployees: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  singleRecoverEmployee: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiRecoverEmployees: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  multiHardDeleteEmployees: (
    ids: string[],
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  singleHardDeleteEmployee: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  fetchEmployeeTrashCount: (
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
  employeetrashstate: Employee[];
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

const EmployeeRecovery: React.FC<Props> = ({
  employeetrashstate = [],
  loading = false,
  total = 0,
  fetchTrashEmployees,
  singleRecoverEmployee,
  multiRecoverEmployees,
  multiHardDeleteEmployees,
  singleHardDeleteEmployee,
  fetchEmployeeTrashCount,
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
    fetchTrashEmployees(
      () => setIsLoading(false),
      (error) => {
        setIsLoading(false);
        showNotification("error", error || "Failed to fetch trash");
      },
      request
    );
    fetchEmployeeTrashCount(
      () => {},
      (error) => showNotification("error", error || "Failed to fetch count")
    );
  };

  useEffect(() => {
    setIsLoading(true);
    refreshData();
  }, [request, fetchTrashEmployees]);

  const formatDate = (dateString: string) => {
    return dateString ? dayjs(dateString).format("YYYY-MM-DD") : "N/A";
  };

  const handleSingleRecovery = (id: string) => {
    if (!id) {
      showNotification("error", "Invalid employee ID");
      return;
    }
    setRecoveryLoading(id);
    singleRecoverEmployee(
      id,
      () => {
        setRecoveryLoading(null);
        showNotification("success", "Employee recovered successfully!");
        refreshData();
        onSuccess();
      },
      (error) => {
        setRecoveryLoading(null);
        showNotification("error", error || "Failed to recover employee");
        console.error("Recovery failed:", error);
      }
    );
  };

  const handleSingleHardDelete = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Permanent Delete",
      subTitle:
        "Are you sure you want to permanently delete this employee? This action cannot be undone.",
      onConfirm: () => {
        setRecoveryLoading(id + "-delete");
        singleHardDeleteEmployee(
          id,
          () => {
            setRecoveryLoading(null);
            showNotification("success", "Employee permanently deleted!");
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setRecoveryLoading(null);
            showNotification("error", error || "Failed to delete employee");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const handleMultiRecovery = () => {
    if (selectedRowKeys.length === 0) {
      showNotification("error", "No employees selected");
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "Confirm Recovery",
      subTitle: `Recover ${selectedRowKeys.length} employees?`,
      onConfirm: () => {
        setIsLoading(true);
        multiRecoverEmployees(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Employees recovered successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to recover employees");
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
      subTitle: `Are you sure you want to permanently delete ${selectedRowKeys.length} employees? This action cannot be undone.`,
      onConfirm: () => {
        setIsLoading(true);
        multiHardDeleteEmployees(
          selectedRowKeys,
          () => {
            setIsLoading(false);
            showNotification("success", "Employees deleted successfully!");
            setSelectedRowKeys([]);
            refreshData();
            onSuccess();
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          },
          (error) => {
            setIsLoading(false);
            showNotification("error", error || "Failed to delete employees");
            setConfirmDialog({ isOpen: false, title: "", subTitle: "" });
          }
        );
      },
    });
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "firstName",
      key: "name",
      render: (_: any, record: Employee) => (
        <Text>{`${record.firstName} ${record.lastName}`}</Text>
      ),
      sorter: (a: Employee, b: Employee) =>
        `${a.firstName} ${a.lastName}`.localeCompare(
          `${b.firstName} ${b.lastName}`
        ),
    },
    {
      title: "Username",
      dataIndex: "userName",
      key: "userName",
      sorter: (a: Employee, b: Employee) =>
        (a.userName || "").localeCompare(b.userName || ""),
    },
    {
      title: "Position",
      dataIndex: "position",
      key: "position",
      sorter: (a: Employee, b: Employee) =>
        (a.position || "").localeCompare(b.position || ""),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      sorter: (a: Employee, b: Employee) =>
        (a.email || "").localeCompare(b.email || ""),
    },
    {
      title: "Date of Birth",
      dataIndex: "dateofBirth",
      key: "dateofBirth",
      render: (date: string) => formatDate(date),
      sorter: (a: Employee, b: Employee) =>
        dayjs(a.dateofBirth).unix() - dayjs(b.dateofBirth).unix(),
    },
    {
      title: "Remaining Time",
      dataIndex: "daysUntilHardDelete",
      key: "daysUntilHardDelete",
      render: (days: number) => (
        <Text type="danger">{days} Days Remaining</Text>
      ),
      sorter: (a: Employee, b: Employee) =>
        (a.daysUntilHardDelete || 0) - (b.daysUntilHardDelete || 0),
    },
    {
      title: "Action",
      key: "action",
      fixed: "right" as const,
      width: 220,
      render: (_: any, record: Employee) => (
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
    getCheckboxProps: (record: Employee) => ({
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
        title="Employee Trash"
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
            placeholder="Search employees"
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
          dataSource={employeetrashstate}
          rowSelection={rowSelection}
          scroll={{ x: true }}
          pagination={{
            current: pageNumber,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} Trashed employees`,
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
          locale={{ emptyText: "No employees in trash found" }}
        />
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any): StateProps => ({
  employeetrashstate: state.EMPLOYEE_REDUCER.trashIds.map((id: string) => ({
    ...state.EMPLOYEE_REDUCER.trash[id],
    key: id,
  })),
  loading: state.EMPLOYEE_REDUCER.loading,
  total: state.EMPLOYEE_REDUCER.trashCount || 0,
});

const mapDispatchToProps: DispatchProps = {
  fetchTrashEmployees: actionCreators.fetchTrashEmployees,
  singleRecoverEmployee: actionCreators.singleRecoverEmployee,
  multiRecoverEmployees: actionCreators.multiRecoverEmployees,
  multiHardDeleteEmployees: actionCreators.multiHardDeleteEmployees,
  singleHardDeleteEmployee: actionCreators.singleHardDeleteEmployee,
  fetchEmployeeTrashCount: actionCreators.fetchEmployeeTrashCount,
};

export default connect<StateProps, DispatchProps, OwnProps>(
  mapStateToProps,
  mapDispatchToProps
)(EmployeeRecovery);
