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
  AutoComplete,
  Spin,
  Switch,
  DatePicker,
 Checkbox,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/paymentrequestsettlementActions";
import { PAYMENT_REQUEST_SETTLEMENT } from "../../../state/actions/actionPaymentRequestSettlement";
import * as actionPaymentRequestCreators from "../../../state/actionCreators/paymentrequestActions";
import dayjs from "dayjs";

interface PaymentRequestSettlementFormValues {
  id?: string;
  paymentRequestId: string;
  amount: number;
  purchasedFrom: string;
  date: string;
  receiptNo: string;
  description: string;
  checkedStatus: boolean;
  checkedBy: string;
  daysUntilHardDelete?: number;
}

interface CreatePaymentRequestSettlementProps {
  viewMode: "new" | "edit";
  selectedSettlement?: PaymentRequestSettlementFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createSettlement: (
    data: PAYMENT_REQUEST_SETTLEMENT,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateSettlement: (
    id: string,
    data: Partial<PAYMENT_REQUEST_SETTLEMENT>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchPaymentRequests: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: PaymentRequestSettlementFormValues = {
  paymentRequestId: "",
  amount: 0,
  purchasedFrom: "",
  date: dayjs().format("YYYY-MM-DD"),
  receiptNo: "",
  description: "",
  checkedStatus: false,
  checkedBy: "",
  daysUntilHardDelete: 45,
};

const CreatePaymentRequestSettlement: React.FC<CreatePaymentRequestSettlementProps> = ({
  viewMode = "new",
  selectedSettlement,
  closeedit,
  onSuccess,
  createSettlement,
  updateSettlement,
  fetchPaymentRequests,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<PaymentRequestSettlementFormValues>(initialFieldValues);
  const [paymentRequestOptions, setPaymentRequestOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPaymentRequestLabel, setSelectedPaymentRequestLabel] = useState<string>("");

  // Fetch payment requests
  useEffect(() => {
    setIsLoading(true);
    fetchPaymentRequests(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((item: { id: string; requestNo: string }) => ({
              value: item.id,
              label: item.requestNo,
            }))
          : [];
        setPaymentRequestOptions(options);
        setIsLoading(false);

        if (viewMode === "edit" && selectedSettlement?.paymentRequestId) {
          const selectedOption = options.find(
            (option) => option.value === selectedSettlement.paymentRequestId
          );
          if (selectedOption) {
            form.setFieldsValue({
              paymentRequestId: selectedOption.value,
            });
            setSelectedPaymentRequestLabel(selectedOption.label);
          } else {
            console.warn(
              `Payment Request ID ${selectedSettlement.paymentRequestId} not found in options`
            );
          }
        }
      },
      (error) => {
        console.error("Error details:", error);
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch Payment Requests",
          placement: "topRight",
          duration: 4.5,
        });
        setPaymentRequestOptions([]);
        setIsLoading(false);
      }
    );
  }, [fetchPaymentRequests, viewMode, selectedSettlement, form, api]);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedSettlement) {
      const transformedSettlement: PaymentRequestSettlementFormValues = {
        id: selectedSettlement.id,
        paymentRequestId: selectedSettlement.paymentRequestId ?? "",
        amount: selectedSettlement.amount ?? 0,
        purchasedFrom: selectedSettlement.purchasedFrom ?? "",
        date: selectedSettlement.date ?? dayjs().format("YYYY-MM-DD"),
        receiptNo: selectedSettlement.receiptNo ?? "",
        description: selectedSettlement.description ?? "",
        checkedStatus: selectedSettlement.checkedStatus ?? false,
        checkedBy: selectedSettlement.checkedBy ?? "",
        daysUntilHardDelete: selectedSettlement.daysUntilHardDelete ?? 45,
      };
      initialValues.current = transformedSettlement;
      form.setFieldsValue({
        ...transformedSettlement,
        date: dayjs(transformedSettlement.date),
      });
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue({
        ...initialFieldValues,
        date: dayjs(initialFieldValues.date),
      });
    }
  }, [form, viewMode, selectedSettlement]);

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

  const onFinish = async (values: PaymentRequestSettlementFormValues) => {
    try {
      const settlementData: PAYMENT_REQUEST_SETTLEMENT = {
        id: viewMode === "edit" && selectedSettlement?.id ? selectedSettlement.id : "",
        paymentRequestId: values.paymentRequestId,
        amount: values.amount,
        purchasedFrom: values.purchasedFrom,
        date: dayjs(values.date).format("YYYY-MM-DD"),
        receiptNo: values.receiptNo,
        description: values.description,
        checkedStatus: values.checkedStatus,
        checkedBy: values.checkedBy,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createSettlement(
          settlementData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
            setSelectedPaymentRequestLabel("");
          },
          handleError
        );
      } else if (selectedSettlement?.id) {
        await updateSettlement(
          selectedSettlement.id,
          settlementData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            setSelectedPaymentRequestLabel("");
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleReset = () => {
    if (viewMode === "edit" && selectedSettlement) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedSettlement.id,
        date: dayjs(selectedSettlement.date),
      });
      setSelectedPaymentRequestLabel("");
    } else {
      form.setFieldsValue({
        ...initialFieldValues,
        id: generateTempId(),
        date: dayjs(initialFieldValues.date),
      });
      setSelectedPaymentRequestLabel("");
    }
  };

  const handlePaymentRequestChange = (
    value: string,
    option:
      | { value: string; label: string }
      | { value: string; label: string }[]
  ) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    form.setFieldsValue({ paymentRequestId: value });
    setSelectedPaymentRequestLabel(selectedOption.label);
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Settlement" : "Update Settlement"}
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
          initialValues={{
            ...initialFieldValues,
            date: dayjs(initialFieldValues.date),
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="paymentRequestId"
                label="Payment Request"
                rules={[
                  {
                    required: true,
                    message: "Please select a Payment Request!",
                  },
                ]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={paymentRequestOptions}
                    onSelect={handlePaymentRequestChange}
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ paymentRequestId: "" });
                        setSelectedPaymentRequestLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ paymentRequestId: option.value });
                        setSelectedPaymentRequestLabel(option.label);
                      } else {
                        setSelectedPaymentRequestLabel(value);
                      }
                    }}
                    value={selectedPaymentRequestLabel}
                    placeholder="Select Payment Request"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No Payment Requests found"
                    }
                  />
                </Spin>
              </Form.Item>

                            <Form.Item
                  name="amount"
                  label="Amount"
                  rules={[
                    { required: true, message: "Please input the amount!" },
                    {
                      type: 'number',
                      min: 0,
                      message: 'Amount must be positive',
                    },
                  ]}
                >
                  <InputNumber
                    style={{ width: '100%' }}
                    formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    parser={value => value?.replace(/(,*)/g, '') || ''}
                  />
                </Form.Item>
            

              <Form.Item
                name="purchasedFrom"
                label="Purchased From"
                rules={[
                  { required: true, message: "Please input purchased from!" },
                ]}
              >
                <Input placeholder="Enter vendor name" />
              </Form.Item>

              <Form.Item
                name="date"
                label="Date"
                rules={[
                  { required: true, message: "Please select a date!" },
                ]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="receiptNo"
                label="Receipt Number"
                rules={[
                  { required: true, message: "Please input receipt number!" },
                ]}
              >
                <Input placeholder="Enter receipt number" />
              </Form.Item>

              <Form.Item name="description" label="Description">
                <Input.TextArea rows={2} placeholder="Enter description" />
              </Form.Item>
                  <Form.Item
                    name="checkedStatus"
                    label="Checked Status"
                    valuePropName="checked"
                  >
                    <Checkbox />
                  </Form.Item>
              {/* <Form.Item
                name="checkedBy"
                label="Checked By"
                rules={[
                  {
                    required: form.getFieldValue('checkedStatus'),
                    message: "Please input who checked this!",
                  },
                ]}
              >
                <Input placeholder="Enter checker name" />
              </Form.Item>

              <Form.Item
                name="daysUntilHardDelete"
                label="Days Until Hard Delete"
                rules={[
                  {
                    type: 'number',
                    min: 1,
                    message: 'Must be at least 1 day',
                  },
                ]}
              >
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item> */}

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
  createSettlement: actionCreators.createPaymentRequestSettlement,
  updateSettlement: actionCreators.updatePaymentRequestSettlement,
  fetchPaymentRequests: actionPaymentRequestCreators.fetchPaymentRequest,
};

export default connect(mapStateToProps, mapActionsToProps)(CreatePaymentRequestSettlement);