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
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/paymentrequestsettlementActions";
import * as actionPaymentRequestCreators from "../../../state/actionCreators/paymentrequestActions";
import { PAYMENT_REQUEST_SETTLEMENT } from "../../../state/actions/actionPaymentRequestSettlement";

interface PaymentRequestSettlementFormValues {
  id?: string;
  paymentRequestId: string;
  amount: number;
  vendorName: string;
  vendorTin: string;
  vendorPhone: string;
  rejectionReason?: string;
  note?: string;
  status?: string;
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
  vendorName: "",
  vendorTin: "",
  vendorPhone: "",
  note: "",
  daysUntilHardDelete: 45,
};

const CreatePaymentRequestSettlement: React.FC<
  CreatePaymentRequestSettlementProps
> = ({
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
  const initialValues =
    useRef<PaymentRequestSettlementFormValues>(initialFieldValues);
  const [paymentRequestOptions, setPaymentRequestOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPaymentRequestLabel, setSelectedPaymentRequestLabel] =
    useState<string>("");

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
            (o) => o.value === selectedSettlement.paymentRequestId
          );
          if (selectedOption) {
            form.setFieldsValue({ paymentRequestId: selectedOption.value });
            setSelectedPaymentRequestLabel(selectedOption.label);
          }
        }
      },
      (error) => {
        console.error("Error fetching payment requests:", error);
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
      const transformed: PaymentRequestSettlementFormValues = {
        id: selectedSettlement.id,
        paymentRequestId: selectedSettlement.paymentRequestId ?? "",
        amount: selectedSettlement.amount ?? 0,
        vendorName: selectedSettlement.vendorName ?? "",
        vendorTin: selectedSettlement.vendorTin ?? "",
        vendorPhone: selectedSettlement.vendorPhone ?? "",
        note: selectedSettlement.note ?? "",
        rejectionReason: selectedSettlement.rejectionReason ?? "",
        status: selectedSettlement.status ?? "",
        daysUntilHardDelete: selectedSettlement.daysUntilHardDelete ?? 45,
      };
      initialValues.current = transformed;
      form.setFieldsValue(transformed);
    } else {
      const newValues = { ...initialFieldValues, id: generateTempId() };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedSettlement]);

  const generateTempId = (): string =>
    `temp-${Math.random().toString(36).substr(2, 9)}`;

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
        id:
          viewMode === "edit" && selectedSettlement?.id
            ? selectedSettlement.id
            : "",
        paymentRequestId: values.paymentRequestId,
        amount: values.amount,
        vendorName: values.vendorName,
        vendorTin: values.vendorTin,
        vendorPhone: values.vendorPhone,
        note: values.note,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createSettlement(
          settlementData,
          () => {
            onSuccess?.();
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
            onSuccess?.();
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
      });
      setSelectedPaymentRequestLabel("");
    } else {
      form.setFieldsValue({
        ...initialFieldValues,
        id: generateTempId(),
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
        title={
          viewMode === "new"
            ? "Create Payment Request Settlement"
            : "Update Payment Request Settlement"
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
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="paymentRequestId"
                label="Payment Request"
                rules={[{ required: true, message: "Please select request!" }]}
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
                      isLoading ? "Loading..." : "No payment requests found"
                    }
                  />
                </Spin>
              </Form.Item>

              <Form.Item
                name="amount"
                label="Amount"
                rules={[{ required: true, message: "Please input amount!" }]}
              >
                <InputNumber min={0} style={{ width: "100%" }} />
              </Form.Item>

              <Form.Item
                name="vendorName"
                label="Vendor Name"
                rules={[{ required: true, message: "Enter vendor name!" }]}
              >
                <Input placeholder="Enter vendor name" />
              </Form.Item>

              <Form.Item
                name="vendorTin"
                label="Vendor TIN"
                rules={[{ required: true, message: "Enter vendor TIN!" }]}
              >
                <Input placeholder="Enter vendor TIN" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="vendorPhone"
                label="Vendor Phone"
                rules={[{ required: true, message: "Enter vendor phone!" }]}
              >
                <Input placeholder="Enter vendor phone" />
              </Form.Item>

              <Form.Item name="note" label="Note">
                <Input.TextArea rows={3} placeholder="Enter note (optional)" />
              </Form.Item>

              <Form.Item
                name="daysUntilHardDelete"
                label="Days Until Hard Delete"
              >
                <InputNumber min={1} style={{ width: "100%" }} />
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

// Redux connection
const mapStateToProps = (state: any) => ({});

const mapActionsToProps = {
  createSettlement: actionCreators.createPaymentRequestSettlement,
  updateSettlement: actionCreators.updatePaymentRequestSettlement,
  fetchPaymentRequests: actionPaymentRequestCreators.fetchPaymentRequest,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreatePaymentRequestSettlement);
