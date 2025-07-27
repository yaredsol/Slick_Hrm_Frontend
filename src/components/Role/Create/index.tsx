import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/roleActions";
import { ROLE } from "../../../state/actions/actionRole";

interface RoleFormValues {
  id: number;
  roleName: string;
  roleDescription?: string;
  daysUntilHardDelete: number;
}

interface CreateRoleProps {
  viewMode: "new" | "edit";
  selectedRole?: RoleFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createRole: (
    data: ROLE,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateRole: (
    id: number,
    data: Partial<ROLE>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: RoleFormValues = {
  id: 0, // Default ID for new roles
  roleName: "",
  roleDescription: "",
  daysUntilHardDelete: 45,
};

const CreateRole: React.FC<CreateRoleProps> = ({
  viewMode = "new",
  selectedRole,
  closeedit,
  onSuccess,
  createRole,
  updateRole,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<RoleFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedRole) {
      initialValues.current = { ...selectedRole };
      form.setFieldsValue(selectedRole);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedRole]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: RoleFormValues) => {
    try {
      const roleData: ROLE = {
        id: values.id,
        roleName: values.roleName,
        roleDescription: values.roleDescription || undefined,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createRole(
          roleData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else {
        await updateRole(
          roleData.id,
          roleData,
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
        title={viewMode === "new" ? "Create Role" : "Update Role"}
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
          initialValues={initialFieldValues}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="roleName"
                label="Role Name"
                rules={[
                  { required: true, message: "Please input role name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter role name" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="roleDescription" label="Description">
                <Input.TextArea rows={4} placeholder="Enter description" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="daysUntilHardDelete"
                label="Days Until Hard Delete"
                rules={[
                  {
                    required: true,
                    message: "Please enter days until hard delete!",
                  },
                  {
                    type: "number",
                    min: 0,
                    message: "Must be a positive number!",
                  },
                ]}
              >
                <Input
                  type="number"
                  placeholder="Enter days until hard delete"
                />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{ marginRight: 8 }}
                >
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
  createRole: actionCreators.createRole,
  updateRole: actionCreators.updateRole,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateRole);