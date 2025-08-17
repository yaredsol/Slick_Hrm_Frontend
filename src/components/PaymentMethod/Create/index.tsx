import React, { useEffect, useState, useRef } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  notification,
  Row,
  Col,
  Spin,
  InputNumber,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/paymentmethodAction";
import { PAYMENTMETHOD } from "../../../state/actions/actionPaymentmethod";

interface PaymentMethodFormValues {
  id?: string;
  paymentMethodDescription: string;
  daysUntilHardDelete: number;
}

interface CreatePaymentMethodProps {
  viewMode: "new" | "edit";
  selectedPaymentMethod?: PaymentMethodFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createPaymentMethod: (
    data: PAYMENTMETHOD,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updatePaymentMethod: (
    id: string,
    data: Partial<PAYMENTMETHOD>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: PaymentMethodFormValues = {
  paymentMethodDescription: "",
  daysUntilHardDelete: 45,
};

const CreatePaymentMethod: React.FC<CreatePaymentMethodProps> = ({
  viewMode = "new",
  selectedPaymentMethod,
  closeedit,
  onSuccess,
  createPaymentMethod,
  updatePaymentMethod,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<PaymentMethodFormValues>(initialFieldValues);
  const [isLoading, setIsLoading] = useState(false);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedPaymentMethod) {
      const transformedPaymentMethod: PaymentMethodFormValues = {
        id: selectedPaymentMethod.id,
        paymentMethodDescription:
          selectedPaymentMethod.paymentMethodDescription ?? "",
        daysUntilHardDelete: selectedPaymentMethod.daysUntilHardDelete ?? 45,
      };
      initialValues.current = transformedPaymentMethod;
      form.setFieldsValue(transformedPaymentMethod);
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedPaymentMethod]);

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

  const onFinish = async (values: PaymentMethodFormValues) => {
    try {
      const paymentMethodData: PAYMENTMETHOD = {
        id:
          viewMode === "edit" && selectedPaymentMethod?.id
            ? selectedPaymentMethod.id
            : "",
        paymentMethodDescription: values.paymentMethodDescription,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createPaymentMethod(
          paymentMethodData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedPaymentMethod?.id) {
        await updatePaymentMethod(
          selectedPaymentMethod.id,
          paymentMethodData,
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
    if (viewMode === "edit" && selectedPaymentMethod) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedPaymentMethod.id,
      });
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
          viewMode === "new" ? "Create Payment Method" : "Update Payment Method"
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
                name="paymentMethodDescription"
                label="Payment Method Description"
                rules={[
                  {
                    required: true,
                    message: "Please input payment method description!",
                  },
                  {
                    pattern: /^[a-zA-Z0-9\s%]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter payment method description" />
              </Form.Item>
            </Col>
            <Col span={12}></Col>
            <Col span={24} style={{ textAlign: "right", marginTop: 16 }}>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{ marginRight: 4 }}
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
  createPaymentMethod: actionCreators.createPaymentMethod,
  updatePaymentMethod: actionCreators.updatePaymentMethod,
};

export default connect(mapStateToProps, mapActionsToProps)(CreatePaymentMethod);
