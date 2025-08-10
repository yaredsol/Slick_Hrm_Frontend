import React, { useEffect, useState, useRef } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  notification,
  Row,
  Col,
  Spin,
  Select,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/cancellationpolicyAction";
import { CANCELLATIONPOLICY } from "../../../state/actions/actionCancellationPolicy";

interface CancellationPolicyFormValues {
  id: string;
  TransportPerforma: string;
  CancilationPolcy: string;
  daysUntilHardDelete: number;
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
  id: "",
  TransportPerforma: "",
  CancilationPolcy: "",
  daysUntilHardDelete: 45,
};

// const transportPerformaOptions = [
//   { value: "Standard", label: "Standard" },
//   { value: "Express", label: "Express" },
//   { value: "Premium", label: "Premium" },
// ];

// const cancellationPolicyOptions = [
//   { value: "Flexible", label: "Flexible" },
//   { value: "Moderate", label: "Moderate" },
//   { value: "Strict", label: "Strict" },
// ];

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
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (viewMode === "edit" && selectedPolicy) {
      const transformedPolicy: CancellationPolicyFormValues = {
        id: selectedPolicy.id,
        TransportPerforma: selectedPolicy.TransportPerforma || "",
        CancilationPolcy: selectedPolicy.CancilationPolcy || "",
        daysUntilHardDelete: selectedPolicy.daysUntilHardDelete || 45,
      };
      initialValues.current = transformedPolicy;
      form.setFieldsValue(transformedPolicy);
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(newValues);
    }
  }, [form, viewMode, selectedPolicy]);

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

  const onFinish = async (values: CancellationPolicyFormValues) => {
    try {
      setIsLoading(true);
      const policyData: CANCELLATIONPOLICY = {
        id: values.id,
        TransportPerforma: values.TransportPerforma,
        CancilationPolcy: values.CancilationPolcy,
        daysUntilHardDelete: values.daysUntilHardDelete,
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
      } else {
        await updateCancellationPolicy(
          values.id,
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
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    if (viewMode === "edit" && selectedPolicy) {
      form.setFieldsValue(selectedPolicy);
    } else {
      form.setFieldsValue({
        ...initialFieldValues,
        id: generateTempId(),
      });
    }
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
            disabled={isLoading}
          />
        }
      >
        <Spin spinning={isLoading}>
          <Form
            form={form}
            layout="vertical"
            className="formcss"
            onFinish={onFinish}
          >
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="TransportPerforma"
                  label="Transport Performa"
                  rules={[
                    { required: true, message: "Please select transport performa!" },
                  ]}
                >
                  <Select
                    // options={transportPerformaOptions}
                    placeholder="Select transport performa"
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item name="CancilationPolcy" label="CancilationPolcy">
                <Input placeholder="Enter Transmission type" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={12}>
          
              </Col>
            </Row>

            <Row>
              <Col span={24}>
                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    style={{ marginRight: 8 }}
                    loading={isLoading}
                  >
                    {viewMode === "new" ? "Submit" : "Update"}
                  </Button>
                  <Button htmlType="button" onClick={handleReset} disabled={isLoading}>
                    Reset
                  </Button>
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Spin>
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