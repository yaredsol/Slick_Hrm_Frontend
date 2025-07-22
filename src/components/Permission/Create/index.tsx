import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/permissionActions";
import { PERMISSION } from "../../../state/actions/actionPermisson";

interface PermissionFormValues {
  id?: string;
  permissionName: string;
  permissionAddress: string;
  permissioncompanyName: string;
  daysUntilHardDelete: number;
}

interface CreatePermissionProps {
  viewMode: "new" | "edit";
  selectedPermission?: PermissionFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createPermission: (
    data: PERMISSION,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updatePermission?: (
    id: string,
    data: Partial<PERMISSION>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: PermissionFormValues = {
  permissionName: "",
  permissionAddress: "",
  permissioncompanyName: "",
  daysUntilHardDelete: 45,
};

const CreatePermission: React.FC<CreatePermissionProps> = ({
  viewMode = "new",
  selectedPermission,
  closeedit,
  onSuccess,
  createPermission,
  updatePermission,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<PermissionFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedPermission) {
      initialValues.current = { ...selectedPermission };
      form.setFieldsValue(selectedPermission);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedPermission]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: PermissionFormValues) => {
    try {
      const permissionData: PERMISSION = {
        id: viewMode === "edit" && selectedPermission?.id ? selectedPermission.id : "",
        permissionName: values.permissionName,
        permissionAddress: values.permissionAddress,
        permissioncompanyName: values.permissioncompanyName,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createPermission(
          permissionData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedPermission?.id && updatePermission) {
        await updatePermission(
          selectedPermission.id,
          permissionData,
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
        title={viewMode === "new" ? "Create Permission" : "Update Permission"}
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
                name="permissionName"
                label="Permission Name"
                rules={[
                  { required: true, message: "Please input permission name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter permission name" />
              </Form.Item>
              
              <Form.Item
                name="permissionAddress"
                label="Permission Address"
                rules={[
                  { required: true, message: "Please input permission address!" },
                ]}
              >
                <Input placeholder="Enter permission address" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="permissioncompanyName"
                label="Company Name"
                rules={[
                  { required: true, message: "Please input company name!" },
                ]}
              >
                <Input placeholder="Enter company name" />
              </Form.Item>

              <Form.Item
                name="daysUntilHardDelete"
                label="Days Until Hard Delete"
                rules={[
                  { required: true, message: "Please enter days until hard delete!" },
                  {
                    type: "number",
                    min: 0,
                    message: "Must be a positive number!"
                  }
                ]}
              >
                <Input type="number" placeholder="Enter days until hard delete" />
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
  createPermission: actionCreators.createPermissionAction,
};

export default connect(mapStateToProps, mapActionsToProps)(CreatePermission);