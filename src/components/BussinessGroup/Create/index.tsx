import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/businessGroupActions";
import { BUSINESSGROUP } from "../../../state/actions/actionBusinessGroup";

interface BusinessGroupFormValues {
  id: string;
  businessGroupName: string;
  businessGroupDescription: string;
  daysUntilHardDelete: number;
}

interface CreateBusinessGroupProps {
  viewMode: "new" | "edit";
  selectedBusinessGroup?: BUSINESSGROUP;
  closeedit: () => void;
  onSuccess?: () => void;
  createBusinessGroup: (
    data: BUSINESSGROUP,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateBusinessGroup: (
    id: string,
    data: Partial<BUSINESSGROUP>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: BusinessGroupFormValues = {
  id: "", // Initialize with empty string for new records
  businessGroupName: "",
  businessGroupDescription: "",
  daysUntilHardDelete: 45,
};

const CreateBusinessGroup: React.FC<CreateBusinessGroupProps> = ({
  viewMode = "new",
  selectedBusinessGroup,
  closeedit,
  onSuccess,
  createBusinessGroup,
  updateBusinessGroup,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<BusinessGroupFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedBusinessGroup) {
      initialValues.current = { 
        id: selectedBusinessGroup.id,
        businessGroupName: selectedBusinessGroup.businessGroupName,
        businessGroupDescription: selectedBusinessGroup.businessGroupDescription,
        daysUntilHardDelete: selectedBusinessGroup.daysUntilHardDelete
      };
      form.setFieldsValue(initialValues.current);
    } else {
      initialValues.current = { 
        ...initialFieldValues,
        id: generateTempId() // Generate a temporary ID for new records
      };
      form.setFieldsValue(initialValues.current);
    }
  }, [form, viewMode, selectedBusinessGroup]);

  // Helper function to generate temporary ID for new records
  const generateTempId = (): string => {
    return `temp-${Math.random().toString(36).substr(2, 9)}`;
  };

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: BusinessGroupFormValues) => {
    try {
      const businessGroupData: BUSINESSGROUP = {
        id: values.id,
        businessGroupName: values.businessGroupName,
        businessGroupDescription: values.businessGroupDescription || "",
        daysUntilHardDelete: values.daysUntilHardDelete,
        companies: [], // Initialize empty array for companies
      };

      if (viewMode === "new") {
        await createBusinessGroup(
          businessGroupData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else {
        await updateBusinessGroup(
          values.id,
          businessGroupData,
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
        title={viewMode === "new" ? "Create Business Group" : "Update Business Group"}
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
          initialValues={initialValues.current}
        >
          {/* Hidden ID field - required but not visible to users */}
          <Form.Item name="id" hidden>
            <Input type="hidden" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="businessGroupName"
                label="Business Group Name"
                rules={[
                  { required: true, message: "Please input business group name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter business group name" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item 
                name="businessGroupDescription" 
                label="Description"
              >
                <Input.TextArea rows={4} placeholder="Enter description" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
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
  createBusinessGroup: actionCreators.createBusinessGroup,
  updateBusinessGroup: actionCreators.updateBusinessGroup,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateBusinessGroup);