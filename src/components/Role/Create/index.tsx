import React, { useEffect, useRef, useState } from "react";
import { Button, Card, Form, Input, notification, Row, Col, Table } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/roleActions";
import * as actionPermission from "../../../state/actionCreators/permissionActions";
import { ROLE } from "../../../state/actions/actionRole";

interface ROLE_FORM {
  id?: string;
  name: string;
  description: string;
  permissionIds: string[];
  daysUntilHardDelete: number;
}

interface CreateRoleProps {
  viewMode: "new" | "edit";
  selectedRole?: ROLE;
  closeedit: () => void;
  onSuccess?: () => void;
  createRole: (
    data: ROLE,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateRole: (
    id: string,
    data: Partial<ROLE>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllPermissionActions: (
    onSuccess: () => void,
    onError: (error: string) => void
  ) => void;
  entities: Record<string, any>;
  activeIds: string[];
  loading: boolean;
}

const initialFieldValues: ROLE_FORM = {
  name: "",
  description: "",
  permissionIds: [],
  daysUntilHardDelete: 45,
};

const CreateRole: React.FC<CreateRoleProps> = ({
  viewMode = "new",
  selectedRole,
  closeedit,
  onSuccess,
  createRole,
  updateRole,
  fetchAllPermissionActions,
  entities,
  activeIds,
  loading,
}) => {
  const [form] = Form.useForm();
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [searchText, setSearchText] = useState("");
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<ROLE_FORM>(initialFieldValues);

  const dataSource = activeIds
    .map((id) => ({ ...entities[id], id }))
    .filter((permission) => {
      if (!searchText) return true;
      return permission.permissionTitle
        .toLowerCase()
        .includes(searchText.toLowerCase());
    });

  useEffect(() => {
    fetchAllPermissionActions(
      () => {},
      (error) => {
        api.error({
          message: "Error",
          description: error,
          placement: "topRight",
          duration: 4.5,
        });
      }
    );
  }, [fetchAllPermissionActions]);

  useEffect(() => {
    if (viewMode === "edit" && selectedRole) {
      form.setFieldsValue({
        name: selectedRole.name,
        description: selectedRole.description,
        daysUntilHardDelete: selectedRole.daysUntilHardDelete,
      });
      setSelectedRowKeys(selectedRole.permissionIds);
    } else {
      form.setFieldsValue(initialFieldValues);
      setSelectedRowKeys([]);
    }
  }, [viewMode, selectedRole, form]);
  const handleError = (error: any) => {
    const errorMessage = error.data;
    api.error({
      message: "Error",
      description: errorMessage,
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: ROLE_FORM) => {
    if (selectedRowKeys.length === 0) {
      handleError({ message: "Please select at least one permission." });
      return;
    }

    if (viewMode === "edit" && selectedRole && updateRole) {
      // ID is passed from selectedRole
      await updateRole(
        selectedRole.id,
        {
          id: selectedRole.id,
          name: values.name,
          description: values.description,
          permissionIds: selectedRowKeys,
          daysUntilHardDelete: values.daysUntilHardDelete,
        },
        () => {
          if (onSuccess) onSuccess();
          closeedit();
          form.resetFields();
          setSelectedRowKeys([]);
        },
        handleError
      );
    } else {
      await createRole(
        {
          id: "", // new role
          name: values.name,
          description: values.description,
          permissionIds: selectedRowKeys,
          daysUntilHardDelete: values.daysUntilHardDelete,
        },
        () => {
          if (onSuccess) onSuccess();
          closeedit();
          form.resetFields();
          setSelectedRowKeys([]);
        },
        handleError
      );
    }
  };

  const handleReset = () => {
    form.resetFields();
    setSelectedRowKeys([]);
    setSearchText("");
  };

  const columns = [
    {
      title: "Permission",
      dataIndex: "permissionTitle",
      key: "permissionTitle",
      sorter: (a: any, b: any) =>
        a.permissionTitle.localeCompare(b.permissionTitle),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: (selectedKeys: React.Key[]) =>
      setSelectedRowKeys(selectedKeys as string[]),
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "edit" ? "Edit Role" : "Create Role"}
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={() => {
              closeedit();
              handleReset();
            }}
          />
        }
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="name"
                label="Role Name"
                rules={[
                  { required: true, message: "Please input role name!" },
                  {
                    pattern: /^[a-zA-Z\s-_]*$/,
                    message:
                      "Only letters, hyphens, underscores and spaces allowed",
                  },
                ]}
              >
                <Input placeholder="Enter role name" />
              </Form.Item>

              <Form.Item name="description" label="Description">
                <Input.TextArea rows={4} placeholder="Enter description" />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{ marginRight: 8 }}
                >
                  {viewMode === "edit" ? "Update" : "Submit"}
                </Button>
                <Button htmlType="button" onClick={handleReset}>
                  Reset
                </Button>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Select Permissions">
                <Input
                  placeholder="Search permissions"
                  prefix={<SearchOutlined />}
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  style={{ marginBottom: 16 }}
                />
                <Table
                  rowKey="id"
                  columns={columns}
                  dataSource={dataSource}
                  rowSelection={rowSelection}
                  loading={loading}
                  pagination={{
                    pageSize: 10,
                    showSizeChanger: true,
                    pageSizeOptions: ["10", "20", "50"],
                  }}
                  size="small"
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  entities: state.PERMISSION_REDUCER.entities,
  activeIds: state.PERMISSION_REDUCER.activeIds,
  loading: state.PERMISSION_REDUCER.loading,
  totalCount: state.PERMISSION_REDUCER.totalCount,
});

const mapActionsToProps = {
  createRole: actionCreators.createRole,
  updateRole: actionCreators.updateRole,
  fetchAllPermissionActions: actionPermission.fetchAllPermissionActions,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateRole);
