import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col, Select } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/paymentmethodAction";
import { PAYMENTMETHOD } from "../../../state/actions/actionPaymentmethod";

interface PaymentMethodFormValues {
  id?: string;
  methodName: string;
  description: string;
  paymentType: string;
  processingFee: number;
  isActive: boolean;
  daysUntilHardDelete?: number;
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
  methodName: "",
  description: "",
  paymentType: "",
  processingFee: 0,
  isActive: true,
    daysUntilHardDelete: 0,
};

const paymentTypes = [
  { value: "credit_card", label: "Credit Card" },
  { value: "debit_card", label: "Debit Card" },
  { value: "bank_transfer", label: "Bank Transfer" },
  { value: "digital_wallet", label: "Digital Wallet" },
  { value: "other", label: "Other" },
];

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

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedPaymentMethod) {
      initialValues.current = { ...selectedPaymentMethod };
      form.setFieldsValue(selectedPaymentMethod);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedPaymentMethod]);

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
        id: viewMode === "edit" && selectedPaymentMethod?.id ? selectedPaymentMethod.id : "",
        methodName: values.methodName,
        description: values.description || "",
        daysUntilHardDelete: values.daysUntilHardDelete ?? 0,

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
    form.setFieldsValue(initialFieldValues);
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Payment Method" : "Update Payment Method"}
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
                name="methodName"
                label="Method Name"
                rules={[
                  { required: true, message: "Please input payment method name!" },
                  {
                    pattern: /^[a-zA-Z0-9\s-]*$/,
                    message: "Please use only letters, numbers, spaces, and hyphens!",
                  },
                ]}
              >
                <Input placeholder="Enter payment method name" />
              </Form.Item>

              <Form.Item
                name="paymentType"
                label="Payment Type"
                rules={[
                  { required: true, message: "Please select payment type!" },
                ]}
              >
                <Select placeholder="Select payment type" options={paymentTypes} />
              </Form.Item>
                                  <Form.Item
                      name="daysUntilHardDelete"
                      label="Days Until Hard Delete"
                      rules={[{ required: true, message: "Please input days until hard delete!" }]}
                    >
                      <Input type="number" placeholder="Enter days until hard delete" />
                    </Form.Item>


              <Form.Item
                name="processingFee"
                label="Processing Fee (%)"
                rules={[
                  { required: true, message: "Please input processing fee!" },
                  {
                    type: "number",
                    min: 0,
                    max: 100,
                    message: "Must be between 0 and 100!"
                  }
                ]}
              >
                <Input type="number" placeholder="Enter processing fee percentage" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="description" label="Description">
                <Input.TextArea rows={4} placeholder="Enter description" />
              </Form.Item>

              <Form.Item
                name="isActive"
                label="Status"
                rules={[{ required: true, message: "Please select status!" }]}
              >
                <Select placeholder="Select status">
                  <Select.Option value={true}>Active</Select.Option>
                  <Select.Option value={false}>Inactive</Select.Option>
                </Select>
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
  createPaymentMethod: actionCreators.createPaymentMethod,
  updatePaymentMethod: actionCreators.updatePaymentMethod,
};

export default connect(mapStateToProps, mapActionsToProps)(CreatePaymentMethod);