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
  Select,
  Checkbox,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/paymentrequestActions";
import { PAYMENT_REQUEST } from "../../../state/actions/actionPaymentRequest";
import * as actionTransportPerformaCreators from "../../../state/actionCreators/transportperformaAction";

const { Option } = Select;

interface PaymentRequestFormValues {
  id?: string;
  transportperformaid: string;
  requestName: string;
  amount: number;
  reason: string;
  checkedBy: string;
  approvedBy: string;
  authorizedBy: string;
  checkedStatus: string;
  approvedStatus: string;
  authorizedStatus: string;
  settlementStatus: string;
  settledAmount: number;
  remainingAmount: number;
}

interface CreatePaymentRequestProps {
  viewMode: "new" | "edit";
  selectedPaymentRequest?: PaymentRequestFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createPaymentRequest: (
    data: PAYMENT_REQUEST,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updatePaymentRequest: (
    id: string,
    data: Partial<PAYMENT_REQUEST>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchTransportPerforma: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: PaymentRequestFormValues = {
  transportperformaid: "",
  requestName: "",
  amount: 0,
  reason: "",
  checkedBy: "",
  approvedBy: "",
  authorizedBy: "",
  checkedStatus: "",
  approvedStatus: "",
  authorizedStatus: "",
  settlementStatus: "",
  settledAmount: 0,
  remainingAmount: 0,
};

const statusOptions = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

const CreatePaymentRequest: React.FC<CreatePaymentRequestProps> = ({
  viewMode = "new",
  selectedPaymentRequest,
  closeedit,
  onSuccess,
  createPaymentRequest,
  updatePaymentRequest,
  fetchTransportPerforma,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<PaymentRequestFormValues>(initialFieldValues);
  const [transportPerformaOptions, setTransportPerformaOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTransportPerformaLabel, setSelectedTransportPerformaLabel] =
    useState<string>("");

  // Fetch transport performa
  useEffect(() => {
    setIsLoading(true);
    fetchTransportPerforma(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((item: { id: string; invoiceNo: string }) => ({
              value: item.id,
              label: item.invoiceNo,
            }))
          : [];
        setTransportPerformaOptions(options);
        setIsLoading(false);

        if (
          viewMode === "edit" &&
          selectedPaymentRequest?.transportperformaid
        ) {
          const selectedOption = options.find(
            (option) =>
              option.value === selectedPaymentRequest.transportperformaid
          );
          if (selectedOption) {
            form.setFieldsValue({
              transportperformaid: selectedOption.value,
            });
            setSelectedTransportPerformaLabel(selectedOption.label);
          }
        }
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch Transport Performa",
          placement: "topRight",
          duration: 4.5,
        });
        setTransportPerformaOptions([]);
        setIsLoading(false);
      }
    );
  }, [fetchTransportPerforma, viewMode, selectedPaymentRequest, form, api]);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedPaymentRequest) {
      const transformedPaymentRequest: PaymentRequestFormValues = {
        id: selectedPaymentRequest.id,
        transportperformaid: selectedPaymentRequest.transportperformaid,
        requestName: selectedPaymentRequest.requestName,
        amount: selectedPaymentRequest.amount,
        reason: selectedPaymentRequest.reason,
        checkedBy: selectedPaymentRequest.checkedBy,
        approvedBy: selectedPaymentRequest.approvedBy,
        authorizedBy: selectedPaymentRequest.authorizedBy,
        checkedStatus: selectedPaymentRequest.checkedStatus,
        approvedStatus: selectedPaymentRequest.approvedStatus,
        authorizedStatus: selectedPaymentRequest.authorizedStatus,
        settlementStatus: selectedPaymentRequest.settlementStatus,
        settledAmount: selectedPaymentRequest.settledAmount,
        remainingAmount: selectedPaymentRequest.remainingAmount,
      };
      initialValues.current = transformedPaymentRequest;
      form.setFieldsValue(transformedPaymentRequest);
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedPaymentRequest]);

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

  const onFinish = async (values: PaymentRequestFormValues) => {
    try {
      const paymentRequestData: PAYMENT_REQUEST = {
        id:
          viewMode === "edit" && selectedPaymentRequest?.id
            ? selectedPaymentRequest.id
            : "",
        transportperformaid: values.transportperformaid,
        requestName: values.requestName,
        amount: values.amount,
        reason: values.reason,
        checkedBy: values.checkedBy,
        approvedBy: values.approvedBy,
        authorizedBy: values.authorizedBy,
        checkedStatus: values.checkedStatus,
        approvedStatus: values.approvedStatus,
        authorizedStatus: values.authorizedStatus,
        settlementStatus: values.settlementStatus,
        settledAmount: values.settledAmount,
        remainingAmount: values.remainingAmount,
      };

      if (viewMode === "new") {
        await createPaymentRequest(
          paymentRequestData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
            setSelectedTransportPerformaLabel("");
          },
          handleError
        );
      } else if (selectedPaymentRequest?.id) {
        await updatePaymentRequest(
          selectedPaymentRequest.id,
          paymentRequestData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            setSelectedTransportPerformaLabel("");
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleReset = () => {
    if (viewMode === "edit" && selectedPaymentRequest) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedPaymentRequest.id,
      });
      setSelectedTransportPerformaLabel("");
    } else {
      form.setFieldsValue({
        ...initialFieldValues,
        id: generateTempId(),
      });
      setSelectedTransportPerformaLabel("");
    }
  };

  const handleTransportPerformaChange = (
    value: string,
    option:
      | { value: string; label: string }
      | { value: string; label: string }[]
  ) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    form.setFieldsValue({ transportperformaid: value });
    setSelectedTransportPerformaLabel(selectedOption.label);
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={
          viewMode === "new"
            ? "Create Payment Request"
            : "Update Payment Request"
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
                name="requestName"
                label="Request Name"
                rules={[
                  { required: true, message: "Please input request name!" },
                ]}
              >
                <Input placeholder="Enter request name" />
              </Form.Item>

              <Form.Item
                name="transportperformaid"
                label="Transport Performa"
                rules={[
                  {
                    required: true,
                    message: "Please select transport performa!",
                  },
                ]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={transportPerformaOptions}
                    onSelect={handleTransportPerformaChange}
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ transportperformaid: "" });
                        setSelectedTransportPerformaLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({
                          transportperformaid: option.value,
                        });
                        setSelectedTransportPerformaLabel(option.label);
                      } else {
                        setSelectedTransportPerformaLabel(value);
                      }
                    }}
                    value={selectedTransportPerformaLabel}
                    placeholder="Select Transport Performa"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No Transport Performa found"
                    }
                  />
                </Spin>
              </Form.Item>

              <Form.Item
                name="amount"
                label="Amount"
                rules={[
                  { required: true, message: "Please input amount!" },
                  {
                    type: "number",
                    min: 0,
                    message: "Amount must be positive",
                  },
                ]}
              >
                <InputNumber
                  style={{ width: "100%" }}
                  placeholder="Enter amount"
                />
              </Form.Item>

              <Form.Item
                name="reason"
                label="Reason"
                rules={[{ required: true, message: "Please input reason!" }]}
              >
                <Input.TextArea rows={2} placeholder="Enter reason" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="checkedStatus"
                label="Checked Status"
                valuePropName="checked"
                rules={[
                  {
                    validator: (_, value) =>
                      value
                        ? Promise.resolve()
                        : Promise.reject("Please acknowledge checked status!"),
                  },
                ]}
              >
                <Checkbox>Checked</Checkbox>
              </Form.Item>

              <Form.Item
                name="approvedStatus"
                label="Approved Status"
                valuePropName="checked"
                rules={[
                  {
                    validator: (_, value) =>
                      value
                        ? Promise.resolve()
                        : Promise.reject("Please acknowledge approved status!"),
                  },
                ]}
              >
                <Checkbox>Approved</Checkbox>
              </Form.Item>

              <Form.Item
                name="authorizedStatus"
                label="Authorized Status"
                valuePropName="checked"
                rules={[
                  {
                    validator: (_, value) =>
                      value
                        ? Promise.resolve()
                        : Promise.reject(
                            "Please acknowledge authorized status!"
                          ),
                  },
                ]}
              >
                <Checkbox>Authorized</Checkbox>
              </Form.Item>

              {/* <Form.Item
                name="settlementStatus"
                label="Settlement Status"
              >
                <Input placeholder="Enter settlement status" />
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
  createPaymentRequest: actionCreators.createPaymentRequest,
  updatePaymentRequest: actionCreators.updatePaymentRequest,
  fetchTransportPerforma:
    actionTransportPerformaCreators.fetchTransportPerforma,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreatePaymentRequest);
