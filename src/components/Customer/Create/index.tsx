import React, { useEffect, useRef } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  Row,
  Col,
  notification,
  InputNumber,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/customerAction";
import { CUSTOMER } from "../../../state/actions/actionCustomer";

interface CustomerFormValues {
  id: string;
  customerName: string;
  customerAddress?: string;
  website?: string;
  email?: string;
  mobileNo?: string;
  officePhone?: string;
  tinNo: string;
  daysUntilHardDelete: number;
}

interface CreateCustomerProps {
  viewMode: "new" | "edit";
  selectedCustomer?: CUSTOMER;
  closeedit: () => void;
  onSuccess?: () => void;
  createCustomer: (
    data: CUSTOMER,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCustomer: (
    id: string,
    data: Partial<CUSTOMER>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CustomerFormValues = {
  id: "",
  customerName: "",
  customerAddress: "",
  website: "",
  email: "",
  mobileNo: "",
  officePhone: "",
  tinNo: "",
  daysUntilHardDelete: 45,
};

const CreateCustomer: React.FC<CreateCustomerProps> = ({
  viewMode = "new",
  selectedCustomer,
  closeedit,
  onSuccess,
  createCustomer,
  updateCustomer,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CustomerFormValues>(initialFieldValues);

  useEffect(() => {
    if (viewMode === "edit" && selectedCustomer) {
      initialValues.current = { ...selectedCustomer };
      form.setFieldsValue(selectedCustomer);
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(newValues);
    }
  }, [form, viewMode, selectedCustomer]);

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

  const onFinish = async (values: CustomerFormValues) => {
    try {
      const customerData: CUSTOMER = {
        id: values.id,
        customerName: values.customerName,
        customerAddress: values.customerAddress,
        website: values.website,
        email: values.email,
        mobileNo: values.mobileNo,
        officePhone: values.officePhone,
        tinNo: values.tinNo,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createCustomer(
          customerData,
          () => {
            onSuccess?.();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else {
        await updateCustomer(
          values.id,
          customerData,
          () => {
            onSuccess?.();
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
    if (viewMode === "edit" && selectedCustomer) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedCustomer.id,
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
        title={viewMode === "new" ? "Create Customer" : "Update Customer"}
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
          <Form.Item name="id" hidden>
            <Input type="hidden" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="customerName"
                label="Customer Name"
                rules={[
                  { required: true, message: "Please input customer name!" },
                  {
                    pattern: /^[a-zA-Z\s&]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter customer name" />
              </Form.Item>

              <Form.Item
                name="tinNo"
                label="TIN Number"
                rules={[
                  { required: true, message: "Please input TIN number!" },
                  {
                    pattern: /^[0-9]*$/,
                    message: "Use numbers only!",
                  },
                ]}
              >
                <Input placeholder="Enter TIN number" />
              </Form.Item>

              <Form.Item
                name="email"
                label="Email"
                rules={[
                  {
                    type: "email",
                    message: "Enter a valid email address!",
                  },
                ]}
              >
                <Input placeholder="Enter email address" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="customerAddress" label="Address">
                <Input.TextArea rows={2} placeholder="Enter address" />
              </Form.Item>

              <Form.Item
                name="mobileNo"
                label="Mobile Number"
                rules={[
                  {
                    pattern: /^[0-9]*$/,
                    message: "Numbers only!",
                  },
                ]}
              >
                <Input placeholder="Enter mobile number" />
              </Form.Item>

              <Form.Item
                name="officePhone"
                label="Office Phone"
                rules={[
                  {
                    pattern: /^[0-9]*$/,
                    message: "Numbers only!",
                  },
                ]}
              >
                <Input placeholder="Enter office phone" />
              </Form.Item>

              <Form.Item name="website" label="Website">
                <Input placeholder="Enter website URL" />
              </Form.Item>
            </Col>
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
  createCustomer: actionCreators.createCustomer,
  updateCustomer: actionCreators.updateCustomer,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCustomer);
