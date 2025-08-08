import React, { useEffect, useRef, useState } from "react";
import { Button, Card, Form, Input, notification, Row, Col, Table } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/roleActions";
import * as actionPermission from "../../../state/actionCreators/permissionActions";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import { ROLE } from "../../../state/actions/actionRole";

interface ROLE_FORM {
  roleName: string;
  roleDescription: string;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: any) => void;

interface UpdateRoleProps {
  closeedit: () => void;
  selectedRole: ROLE;
  onSuccess?: () => void;
  updateRole: (
    id: string,
    data: Partial<ROLE>,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchAllPermissionActions: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
  ) => void;
  permissionnamestate: any[];
  total: number;
}

const UpdateRole: React.FC<UpdateRoleProps> = ({
  closeedit,
  selectedRole,
  onSuccess,
  updateRole,
  fetchAllPermissionActions,
  permissionnamestate,
  total,
}) => {
  const [form] = Form.useForm();
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<ROLE_FORM>({
    roleName: selectedRole.roleName || "",
    roleDescription: selectedRole.roleDescription || "",
  });

  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 10,
    filters: [],
  });

  useEffect(() => {
    fetchAllPermissionActions(
      () => {},
      () => {},
      request
    );
  }, [fetchAllPermissionActions, request]);

  useEffect(() => {
    form.setFieldsValue({
      id: selectedRole.id,
      roleName: selectedRole.roleName || "",
      roleDescription: selectedRole.roleDescription || "",
    });
    setSelectedRowKeys(selectedRole.permissionIds || []);
  }, [form, selectedRole]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: ROLE_FORM) => {
    if (selectedRowKeys.length === 0) {
      handleError({ message: "Please select at least one permission." });
      return;
    }

    const roleData: Partial<ROLE> = {
      id: selectedRole.id,
      roleName: values.roleName,
      roleDescription: values.roleDescription,
    };

    await updateRole(
      selectedRole.id,
      roleData,
      () => {
        if (onSuccess) onSuccess();
        closeedit();
        form.resetFields();
        setSelectedRowKeys([]);
      },
      handleError
    );
  };

  const handleReset = () => {
    form.setFieldsValue({
      id: selectedRole.id,
      roleName: selectedRole.roleName || "",
      roleDescription: selectedRole.roleDescription || "",
    });
    setSelectedRowKeys(selectedRole.permissionIds || []);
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
        title="Update Role"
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
        <Form
          form={form}
          layout="vertical"
          className="formcss"
          onFinish={onFinish}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="roleName"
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

              <Form.Item name="roleDescription" label="Description">
                <Input.TextArea rows={4} placeholder="Enter description" />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{ marginRight: 8 }}
                >
                  Update
                </Button>
                <Button htmlType="button" onClick={handleReset}>
                  Reset
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  permissionnamestate: state.PERMISSION_REDUCER.permissionnamestate,
  total: state.PERMISSION_REDUCER.totalCount,
});

const mapActionsToProps = {
  updateRole: actionCreators.updateRole,
  fetchAllPermissionActions: actionPermission.fetchAllPermissionActions,
};

export default connect(mapStateToProps, mapActionsToProps)(UpdateRole);
