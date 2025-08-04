import React, { useEffect, useRef, useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  notification,
  Row,
  Col,
  AutoComplete,
  Spin,
  DatePicker,
  Select,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/transportperformaAction";
import { TRANSPORT_PERFORMA } from "../../../state/actions/actionTransportPerforma";
import * as actionCustomerCreators from "../../../state/actionCreators/customerAction";
import dayjs from "dayjs";

interface TransportPerformaFormValues {
  id?: string;
  customerId: string;
  pickupAddress: string;
  deliveryAddress: string;
  requestedPickupDate: string;
  deliveryDeadline: string;
  paymentDue: string;
  invoiceNumber: string;
  status: string;
  authorizedBy: string;
  approvedBy: string;
  checkedBy: string;
  daysUntilHardDelete: number;
}

type SuccessCallback = (data?: any) => void;
type ErrorCallback = (error: any) => void;

interface CreateTransportPerformaProps {
  viewMode: "new" | "edit";
  selectedTransportPerforma?: TRANSPORT_PERFORMA;
  closeedit: () => void;
  onSuccess?: () => void;
  createTransportPerforma: (
    data: TRANSPORT_PERFORMA,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  updateTransportPerforma: (
    id: string,
    data: Partial<TRANSPORT_PERFORMA>,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchCustomers: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
}

const initialFieldValues: TransportPerformaFormValues = {
  customerId: "",
  pickupAddress: "",
  deliveryAddress: "",
  requestedPickupDate: "",
  deliveryDeadline: "",
  paymentDue: "",
  invoiceNumber: "",
  status: "pending",
  authorizedBy: "",
  approvedBy: "",
  checkedBy: "",
  daysUntilHardDelete: 45,
};

const statusOptions = [
  { value: "pending", label: "Pending" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

const CreateTransportPerforma: React.FC<CreateTransportPerformaProps> = ({
  viewMode = "new",
  selectedTransportPerforma,
  closeedit,
  onSuccess,
  createTransportPerforma,
  updateTransportPerforma,
  fetchCustomers,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<TransportPerformaFormValues>(initialFieldValues);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCustomerLabel, setSelectedCustomerLabel] = useState<string>("");
  const [customerOptions, setCustomerOptions] = useState<
    { value: string; label: string }[]
  >([]);

  // Fetch customers on component mount
  useEffect(() => {
    setIsLoading(true);
    fetchCustomers(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((customer: { id: string; name: string }) => ({
              value: customer.id,
              label: customer.name,
            }))
          : [];
        setCustomerOptions(options);
        setIsLoading(false);

        if (viewMode === "edit" && selectedTransportPerforma?.customerId) {
          const selectedOption = options.find(
            (option) => option.value === selectedTransportPerforma.customerId
          );
          if (selectedOption) {
            form.setFieldsValue({
              customerId: selectedOption.value,
            });
            setSelectedCustomerLabel(selectedOption.label);
          }
        }
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch customers",
          placement: "topRight",
          duration: 4.5,
        });
        setCustomerOptions([]);
        setIsLoading(false);
      }
    );
  }, [fetchCustomers, viewMode, selectedTransportPerforma, form, api]);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedTransportPerforma) {
      const transformedData: TransportPerformaFormValues = {
        id: selectedTransportPerforma.id,
        customerId: selectedTransportPerforma.customerId,
        pickupAddress: selectedTransportPerforma.pickupAddress,
        deliveryAddress: selectedTransportPerforma.deliveryAddress,
        requestedPickupDate: selectedTransportPerforma.requestedPickupDate,
        deliveryDeadline: selectedTransportPerforma.deliveryDeadline,
        paymentDue: selectedTransportPerforma.paymentDue,
        invoiceNumber: selectedTransportPerforma.invoiceNumber,
        status: selectedTransportPerforma.status,
        authorizedBy: selectedTransportPerforma.authorizedBy,
        approvedBy: selectedTransportPerforma.approvedBy,
        checkedBy: selectedTransportPerforma.checkedBy,
        daysUntilHardDelete: selectedTransportPerforma.daysUntilHardDelete,
      };
      initialValues.current = transformedData;
      form.setFieldsValue({
        ...transformedData,
        requestedPickupDate: dayjs(transformedData.requestedPickupDate),
        deliveryDeadline: dayjs(transformedData.deliveryDeadline),
        paymentDue: dayjs(transformedData.paymentDue),
      });
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedTransportPerforma]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: any) => {
    try {
      const transportPerformaData: TRANSPORT_PERFORMA = {
        id: viewMode === "edit" && selectedTransportPerforma?.id 
          ? selectedTransportPerforma.id 
          : "",
        customerId: values.customerId,
        pickupAddress: values.pickupAddress,
        deliveryAddress: values.deliveryAddress,
        requestedPickupDate: values.requestedPickupDate.format("YYYY-MM-DD"),
        deliveryDeadline: values.deliveryDeadline.format("YYYY-MM-DD"),
        paymentDue: values.paymentDue.format("YYYY-MM-DD"),
        invoiceNumber: values.invoiceNumber,
        status: values.status,
        authorizedBy: values.authorizedBy,
        approvedBy: values.approvedBy,
        checkedBy: values.checkedBy,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createTransportPerforma(
          transportPerformaData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedTransportPerforma?.id) {
        await updateTransportPerforma(
          selectedTransportPerforma.id,
          transportPerformaData,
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
    setSelectedCustomerLabel("");
  };

  const handleCustomerChange = (
    value: string,
    option: { value: string; label: string } | { value: string; label: string }[]
  ) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    form.setFieldsValue({ customerId: value });
    setSelectedCustomerLabel(selectedOption.label);
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Transport Performa" : "Update Transport Performa"}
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
                name="customerId"
                label="Customer"
                rules={[{ required: true, message: "Please select a customer!" }]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={customerOptions}
                    onSelect={handleCustomerChange}
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ customerId: "" });
                        setSelectedCustomerLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ customerId: option.value });
                        setSelectedCustomerLabel(option.label);
                      } else {
                        setSelectedCustomerLabel(value);
                      }
                    }}
                    value={selectedCustomerLabel}
                    placeholder="Select Customer"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No customers found"
                    }
                  />
                </Spin>
              </Form.Item>

              <Form.Item
                name="pickupAddress"
                label="Pickup Address"
                rules={[{ required: true, message: "Please input pickup address!" }]}
              >
                <Input.TextArea rows={2} placeholder="Enter pickup address" />
              </Form.Item>

              <Form.Item
                name="deliveryAddress"
                label="Delivery Address"
                rules={[{ required: true, message: "Please input delivery address!" }]}
              >
                <Input.TextArea rows={2} placeholder="Enter delivery address" />
              </Form.Item>

              <Form.Item
                name="requestedPickupDate"
                label="Requested Pickup Date"
                rules={[{ required: true, message: "Please select pickup date!" }]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="deliveryDeadline"
                label="Delivery Deadline"
                rules={[{ required: true, message: "Please select delivery deadline!" }]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>

              <Form.Item
                name="paymentDue"
                label="Payment Due Date"
                rules={[{ required: true, message: "Please select payment due date!" }]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>

              <Form.Item
                name="invoiceNumber"
                label="Invoice Number"
                rules={[{ required: true, message: "Please input invoice number!" }]}
              >
                <Input placeholder="Enter invoice number" />
              </Form.Item>

              <Form.Item
                name="status"
                label="Status"
                rules={[{ required: true, message: "Please select status!" }]}
              >
                <Select options={statusOptions} />
              </Form.Item>

              <Form.Item name="authorizedBy" label="Authorized By" rules={[{ required: true, message: "Please select Authorized By!" }]}>
                <Input placeholder="Enter authorized by" />
              </Form.Item>

              <Form.Item name="approvedBy" label="Approved By" rules={[{ required: true, message: "Please select Approved By!" }]}>
                <Input placeholder="Enter approved by" />
              </Form.Item>

              <Form.Item name="checkedBy" label="Checked By" rules={[{ required: true, message: "Please select Checked By!" }]}>
                <Input placeholder="Enter checked by" />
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
  createTransportPerforma: actionCreators.createTransportPerforma,
  updateTransportPerforma: actionCreators.updateTransportPerforma,
  fetchCustomers: actionCustomerCreators.fetchCustomer,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateTransportPerforma);