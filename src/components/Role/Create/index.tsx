import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import { ROLE } from "../../../state/actions/actionRole";
import * as actionCreators from "../../../state/actionCreators/roleActions";

interface RoleFormValues {
  id?: string;
  roleName: string;
  description?: string;
  permissions?: string[];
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
    id: string,
    data: Partial<ROLE>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: RoleFormValues = {
  roleName: "",
  description: "",
  permissions: [],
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
        id: viewMode === "edit" && selectedRole?.id ? selectedRole.id : "",
        roleName: values.roleName,
        description: values.description || "",
        permissions: values.permissions || [],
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
      } else if (selectedRole?.id) {
        await updateRole(
          selectedRole.id,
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
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="roleName"
                label="Role Name"
                rules={[{ required: true, message: "Please input role name!" }]}
              >
                <Input placeholder="Enter role name" />
              </Form.Item>

              <Form.Item
                name="description"
                label="Description"
              >
                <Input.TextArea placeholder="Enter description" rows={4} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="daysUntilHardDelete"
                label="Days Until Hard Delete"
                rules={[
                  { required: true, message: "Please enter days!" },
                  {
                    type: "number",
                    min: 0,
                    message: "Must be a positive number!",
                    transform: (value) => Number(value),
                  },
                ]}
              >
                <Input type="number" placeholder="e.g., 45" />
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

const mapDispatchToProps = {
  createRole: actionCreators.createRole,
  updateRole: actionCreators.updateRole,
};

export default connect(mapStateToProps, mapDispatchToProps)(CreateRole);
