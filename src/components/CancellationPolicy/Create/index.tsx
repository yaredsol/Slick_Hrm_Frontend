import React, { useEffect, useRef } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  notification,
  Row,
  Col,
  InputNumber,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/cancellationpolicyAction";
import { CANCELLATION_POLICY } from "../../../state/actions/actionCancellationPolicy";

interface CancellationPolicyFormValues {
  id: string;
  cancilationPolicyDescription: string;
  daysUntilHardDelete: number;
}

interface CreateCancellationPolicyProps {
  viewMode: "new" | "edit";
  selectedCancellationPolicy?: CancellationPolicyFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createCancellationPolicy: (
    data: CANCELLATION_POLICY,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCancellationPolicy: (
    id: string,
    data: Partial<CANCELLATION_POLICY>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CancellationPolicyFormValues = {
  id: "",
  cancilationPolicyDescription: "",
  daysUntilHardDelete: 45,
};

const CreateCancellationPolicy: React.FC<CreateCancellationPolicyProps> = ({
  viewMode = "new",
  selectedCancellationPolicy,
  closeedit,
  onSuccess,
  createCancellationPolicy,
  updateCancellationPolicy,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues =
    useRef<CancellationPolicyFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedCancellationPolicy) {
      initialValues.current = { ...selectedCancellationPolicy };
      form.setFieldsValue(selectedCancellationPolicy);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedCancellationPolicy]);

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
      const cancellationPolicyData: CANCELLATION_POLICY = {
        id:
          viewMode === "edit" && selectedCancellationPolicy?.id
            ? selectedCancellationPolicy.id
            : "",
        cancilationPolicyDescription: values.cancilationPolicyDescription,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createCancellationPolicy(
          cancellationPolicyData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedCancellationPolicy?.id) {
        await updateCancellationPolicy(
          selectedCancellationPolicy.id,
          cancellationPolicyData,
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
                name="cancilationPolicyDescription"
                label="Cancellation Policy Description"
                rules={[
                  {
                    required: true,
                    message: "Please input cancellation policy description!",
                  },
                  {
                    pattern: /^[a-zA-Z\s,\.]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input.TextArea rows={4} placeholder="Enter description" />
              </Form.Item>
            </Col>
            <Col span={12}></Col>
            <Col span={24} style={{ textAlign: "right", marginTop: 16 }}>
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
