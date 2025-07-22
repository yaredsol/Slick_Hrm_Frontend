import React, { useEffect, useRef } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  notification,
  Row,
  Col,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/cancellationpolicyAction";
import { CANCELLATIONPOLICY } from "../../../state/actions/actionCancellationPolicy";

interface CancellationPolicyFormValues {
  id?: string;
  policyName: string;
  description: string;
  penaltyPercentage: number;
  daysBeforeCancellationAllowed: number;
}

interface CreateCancellationPolicyProps {
  viewMode: "new" | "edit";
  selectedPolicy?: CancellationPolicyFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createCancellationPolicy: (
    data: CANCELLATIONPOLICY,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCancellationPolicy: (
    id: string,
    data: Partial<CANCELLATIONPOLICY>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CancellationPolicyFormValues = {
  policyName: "",
  description: "",
  penaltyPercentage: 0,
  daysBeforeCancellationAllowed: 0,
};

const CreateCancellationPolicy: React.FC<CreateCancellationPolicyProps> = ({
  viewMode = "new",
  selectedPolicy,
  closeedit,
  onSuccess,
  createCancellationPolicy,
  updateCancellationPolicy,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CancellationPolicyFormValues>(initialFieldValues);

  useEffect(() => {
    if (viewMode === "edit" && selectedPolicy) {
      initialValues.current = { ...selectedPolicy };
      form.setFieldsValue(selectedPolicy);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedPolicy]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: CancellationPolicyFormValues) => {
    try {
      const policyData: CANCELLATIONPOLICY = {
        id: viewMode === "edit" && selectedPolicy?.id ? selectedPolicy.id : "",
        policyName: values.policyName,
        policyDescription: values.description || "",
        penaltyPercentage: values.penaltyPercentage,
        daysBeforeCancellationAllowed: values.daysBeforeCancellationAllowed,
        daysUntilHardDelete: 45, // you can adjust this default value as needed
      };

      if (viewMode === "new") {
        await createCancellationPolicy(
          policyData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedPolicy?.id) {
        await updateCancellationPolicy(
          selectedPolicy.id,
          policyData,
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
        title={
          viewMode === "new"
            ? "Create Cancellation Policy"
            : "Update Cancellation Policy"
        }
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
                name="policyName"
                label="Policy Name"
                rules={[
                  { required: true, message: "Please input policy name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter policy name" />
              </Form.Item>

              <Form.Item
                name="penaltyPercentage"
                label="Penalty Percentage (%)"
                rules={[
                  { required: true, message: "Please input penalty percentage!" },
                  {
                    type: "number",
                    min: 0,
                    max: 100,
                    message: "Must be between 0 and 100",
                  },
                ]}
              >
                <InputNumber
                  min={0}
                  max={100}
                  style={{ width: "100%" }}
                  placeholder="Enter penalty percentage"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="daysBeforeCancellationAllowed"
                label="Days Before Cancellation Allowed"
                rules={[
                  { required: true, message: "Please input days allowed!" },
                  {
                    type: "number",
                    min: 0,
                    message: "Must be a positive number!",
                  },
                ]}
              >
                <InputNumber
                  min={0}
                  style={{ width: "100%" }}
                  placeholder="Enter days allowed for cancellation"
                />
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
  createCancellationPolicy: actionCreators.createCancellationPolicy,
  updateCancellationPolicy: actionCreators.updateCancellationPolicy,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateCancellationPolicy);
