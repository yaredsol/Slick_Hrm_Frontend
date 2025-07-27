import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, InputNumber, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/rolepermissionActions";
import { ROLE_PERMISSION } from "../../../state/actions/actionRolePermission";

interface RolePermissionFormValues {
  id?: number;
  roleId: number;
  permissionId: number;
  daysUntilHardDelete: number;
}

interface CreateRolePermissionProps {
  viewMode: "new" | "edit";
  selectedRolePermission?: RolePermissionFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createRolePermission: (
    data: ROLE_PERMISSION,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateRolePermission: (
    id: number,
    data: Partial<ROLE_PERMISSION>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: RolePermissionFormValues = {
  roleId: 0,
  permissionId: 0,
  daysUntilHardDelete: 45,
};

const CreateRolePermission: React.FC<CreateRolePermissionProps> = ({
  viewMode = "new",
  selectedRolePermission,
  closeedit,
  onSuccess,
  createRolePermission,
  updateRolePermission,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<RolePermissionFormValues>(initialFieldValues);

  useEffect(() => {
    if (viewMode === "edit" && selectedRolePermission) {
      initialValues.current = { ...selectedRolePermission };
      form.setFieldsValue(selectedRolePermission);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedRolePermission]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: RolePermissionFormValues) => {
    try {
      const rolePermissionData: ROLE_PERMISSION = {
        id: selectedRolePermission?.id ?? 0,
        roleId: values.roleId,
        permissionId: values.permissionId,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createRolePermission(
          rolePermissionData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedRolePermission?.id) {
        await updateRolePermission(
          selectedRolePermission.id,
          rolePermissionData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleReset = () => {
    form.setFieldsValue(initialFieldValues);
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Role Permission" : "Update Role Permission"}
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
        <Form form={form} layout="vertical" className="formcss" onFinish={onFinish}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="roleId"
                label="Role ID"
                rules={[{ required: true, message: "Please enter Role ID!" }]}
              >
                <InputNumber style={{ width: "100%" }} min={1} />
              </Form.Item>

              <Form.Item
                name="permissionId"
                label="Permission ID"
                rules={[{ required: true, message: "Please enter Permission ID!" }]}
              >
                <InputNumber style={{ width: "100%" }} min={1} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="daysUntilHardDelete"
                label="Days Until Hard Delete"
                rules={[
                  { required: true, message: "Please enter days until hard delete!" },
                  { type: "number", min: 0, message: "Must be a positive number!" },
                ]}
              >
                <InputNumber style={{ width: "100%" }} min={0} />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
                  {viewMode === "new" ? "Submit" : "Update"}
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

const mapStateToProps = (state: any) => ({});

const mapActionsToProps = {
  createRolePermission: actionCreators.createRolePermission,
  updateRolePermission: actionCreators.updateRolePermission,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateRolePermission);
