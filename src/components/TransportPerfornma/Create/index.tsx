import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Row,
  Col,
  Select,
  notification,
  AutoComplete,
  DatePicker,
} from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCarCreators from "../../../state/actionCreators/carActions";
import * as actionCreators from "../../../state/actionCreators/transportperformaAction";
import * as actionCustomerCreators from "../../../state/actionCreators/customerAction";
import * as actionCompanyAccountCreators from "../../../state/actionCreators/companyaccountActions";
import * as actionCancilationPolucyCreators from "../../../state/actionCreators/cancellationpolicyAction";
import * as actionPaymentMethodCreators from "../../../state/actionCreators/paymentmethodAction";
import * as actionSpecialInstructionsCreators from "../../../state/actionCreators/specialinstractionAction";
import * as actionTermandConditionsCreators from "../../../state/actionCreators/term&conditionAction";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";
import dayjs from "dayjs";
interface TransportCarItem {
  carId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}
interface TransportPerformaFormValues {
  id: string;
  waybillType: "customer" | "company";
  customerId?: string;
  toCompanyIdId?: string;
  onBehalfcompanyId: string;
  pickupAddress: string;
  deliveryAddress: string;
  requestedPickupDate: string;
  deliveryDeadline: string;
  isCashSales: boolean;
  paymentDue: string;
  companyAccountIds?: string[];
  cancellationPolicyIds?: string[];
  paymentMethodIds?: string[];
  specialInstructionIds?: string[];
  termAndConditionIds?: string[];
  transportCarItems: TransportCarItem[];
  daysUntilHardDelete: number;
}
interface CreateTransportPerformaProps {
  closeForm: () => void;
  onSuccess?: () => void;
  createTransportPerforma: (
    data: TransportPerformaFormValues,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllCars: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllCustomer: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllCompanies: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllCompanyAccounts: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllCancellationPolicies: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllPaymentMethods: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllSpecialInstructions: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllTermAndConditions: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const CreateTransportPerforma: React.FC<CreateTransportPerformaProps> = ({
  closeForm,
  onSuccess,
  createTransportPerforma,
  fetchAllCars,
  fetchAllCustomer,
  fetchAllCompanies,
  fetchAllCompanyAccounts,
  fetchAllCancellationPolicies,
  fetchAllPaymentMethods,
  fetchAllSpecialInstructions,
  fetchAllTermAndConditions,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const [submitting, setSubmitting] = useState(false);
  // Options
  const [carOptions, setCarOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [customerOptions, setCustomerOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [companyOptions, setCompanyOptions] = useState<
    { id: string; name: string }[]
  >([]);
  const [companyAccounts, setCompanyAccounts] = useState<
    { id: string; name: string }[]
  >([]);
  const [cancellationPolicies, setCancellationPolicies] = useState<
    { id: string; name: string }[]
  >([]);
  const [paymentMethods, setPaymentMethods] = useState<
    { id: string; name: string }[]
  >([]);
  const [specialInstructions, setSpecialInstructions] = useState<
    { id: string; name: string }[]
  >([]);
  const [termsAndConditions, setTermsAndConditions] = useState<
    { id: string; name: string }[]
  >([]);

  // Selected state
  const [selectedCompanyId, setSelectedCompanyId] = useState<
    string | undefined
  >(undefined);
  const [selectedAccountIds, setSelectedAccountIds] = useState<string[]>([]);
  const [selectedPolicyIds, setSelectedPolicyIds] = useState<string[]>([]);
  const [selectedPaymentIds, setSelectedPaymentIds] = useState<string[]>([]);
  const [selectedSpecialIds, setSelectedSpecialIds] = useState<string[]>([]);
  const [selectedTermIds, setSelectedTermIds] = useState<string[]>([]);
  const [performaType, setPerformaType] = useState<"customer" | "company">(
    "customer"
  );

  useEffect(() => {
    fetchAllCars(
      (data) =>
        setCarOptions(
          data.map((c: any) => ({ value: c.id, label: c.carName }))
        ),
      (error) =>
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch cars",
        })
    );
    fetchAllCustomer(
      (data) =>
        setCustomerOptions(
          data.map((c: any) => ({ value: c.id, label: c.customerName }))
        ),
      (error) =>
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch customers",
        })
    );

    fetchAllCompanies(
      (data) => setCompanyOptions(data),
      (error) =>
        api.error({
          message: "Error",
          description: "Failed to fetch companies",
        })
    );

    fetchAllCompanyAccounts(
      (data) =>
        setCompanyAccounts(
          data.map((c: any) => ({ id: c.id, name: c.accountName }))
        ),
      (error) =>
        api.error({
          message: "Error",
          description: "Failed to fetch company accounts",
        })
    );

    fetchAllCancellationPolicies(
      (data) =>
        setCancellationPolicies(
          data.map((c: any) => ({
            id: c.id,
            name: c.cancilationPolicyDescription,
          }))
        ),
      (error) =>
        api.error({
          message: "Error",
          description: "Failed to fetch cancellation policies",
        })
    );

    fetchAllPaymentMethods(
      (data) =>
        setPaymentMethods(
          data.map((c: any) => ({ id: c.id, name: c.paymentMethodDescription }))
        ),
      (error) =>
        api.error({
          message: "Error",
          description: "Failed to fetch payment methods",
        })
    );

    fetchAllSpecialInstructions(
      (data) =>
        setSpecialInstructions(
          data.map((c: any) => ({
            id: c.id,
            name: c.specialInstructionDescription,
          }))
        ),
      (error) =>
        api.error({
          message: "Error",
          description: "Failed to fetch special instructions",
        })
    );

    fetchAllTermAndConditions(
      (data) =>
        setTermsAndConditions(
          data.map((c: any) => ({
            id: c.id,
            name: c.termandConditionDescription,
          }))
        ),
      (error) =>
        api.error({
          message: "Error",
          description: "Failed to fetch terms and conditions",
        })
    );
  }, []);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
    });
  };

  const calculateTotalPrice = (quantity: number, unitPrice: number) =>
    quantity * unitPrice;

  const onFinish = async (values: any) => {
    setSubmitting(true); // Start loading
    try {
      const payload: TransportPerformaFormValues = {
        ...values,
        id: "",
        customerId: performaType === "customer" ? values.customerId : undefined,
        toCompanyId:
          performaType === "company" ? values.toCompanyId : undefined,
        companyAccountIds: values.companyAccountIds?.length
          ? values.companyAccountIds
          : undefined,
        cancellationPolicyIds: values.cancellationPolicyIds?.length
          ? values.cancellationPolicyIds
          : undefined,
        paymentMethodIds: values.paymentMethodIds?.length
          ? values.paymentMethodIds
          : undefined,
        specialInstructionIds: values.specialInstructionIds?.length
          ? values.specialInstructionIds
          : undefined,
        termAndConditionIds: values.termAndConditionIds?.length
          ? values.termAndConditionIds
          : undefined,
        requestedPickupDate: values.requestedPickupDate
          ? dayjs(values.requestedPickupDate).format("YYYY-MM-DD")
          : "",
        deliveryDeadline: values.deliveryDeadline
          ? dayjs(values.deliveryDeadline).format("YYYY-MM-DD")
          : "",
        paymentDue: values.paymentDue
          ? dayjs(values.paymentDue).format("YYYY-MM-DD")
          : "",
        pickupAddress: values.pickupAddress,
        deliveryAddress: values.deliveryAddress,
        daysUntilHardDelete: 45,
      };
      await createTransportPerforma(
        payload,
        () => {
          if (onSuccess) onSuccess();
          closeForm();
          form.resetFields();
          setSelectedCompanyId(undefined);
          setSelectedAccountIds([]);
          setSelectedPolicyIds([]);
          setSelectedPaymentIds([]);
          setSelectedSpecialIds([]);
          setSelectedTermIds([]);
        },
        handleError
      );
    } catch (error) {
      handleError(error);
    } finally {
      setSubmitting(false); // Stop loading regardless of success/error
    }
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card title="Create WayBill">
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            transportCarItems: [{}],
            performaType: "customer",
            isCashSales: false,
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="waybillType"
                label="For Waybill Type"
                rules={[{ required: true }]}
              >
                <Select
                  value={performaType}
                  onChange={(value) => setPerformaType(value)}
                >
                  <Select.Option value="customer">Customer</Select.Option>
                  <Select.Option value="company">Company</Select.Option>
                </Select>
              </Form.Item>

              {performaType === "customer" && (
                <Form.Item name="customerId" label="Customer">
                  <Select
                    showSearch
                    placeholder="Select Customer"
                    optionFilterProp="children"
                    filterOption={(input, option) =>
                      String(option?.children ?? "")
                        .toLowerCase()
                        .includes(input.toLowerCase())
                    }
                  >
                    {customerOptions.map((c) => (
                      <Select.Option key={c.value} value={c.value}>
                        {c.label}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )}

              {performaType === "company" && (
                <Form.Item name="toCompanyId" label="Company">
                  <Select
                    value={selectedCompanyId}
                    onChange={(value) => {
                      form.setFieldsValue({ toCompanyId: value });
                      setSelectedCompanyId(value);
                    }}
                  >
                    {companyOptions.map((c) => (
                      <Select.Option key={c.id} value={c.id}>
                        {c.name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )}
              <Form.Item
                name="onBehalfcompanyId"
                label="On Behalf Company"
                rules={[{ required: true }]}
              >
                <Select
                  value={selectedCompanyId}
                  onChange={(value) => {
                    form.setFieldsValue({ onBehalfcompanyId: value });
                    setSelectedCompanyId(value);
                  }}
                >
                  {companyOptions.map((c) => (
                    <Select.Option key={c.id} value={c.id}>
                      {c.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item
                name="pickupAddress"
                label="Pickup Address"
                rules={[{ required: true }]}
              >
                <Input.TextArea rows={2} placeholder="Enter pickup address" />
              </Form.Item>
              {/* Is Cash Sales */}
              <Form.Item
                name="isCashSales"
                label="Is Cash Sales"
                rules={[{ required: true }]}
              >
                <Select>
                  <Select.Option value={true}>Yes</Select.Option>
                  <Select.Option value={false}>No</Select.Option>
                </Select>
              </Form.Item>
              <Form.Item
                name="deliveryAddress"
                label="Delivery Address"
                rules={[{ required: true }]}
              >
                <Input.TextArea rows={2} placeholder="Enter delivery address" />
              </Form.Item>

              <Form.Item
                name="requestedPickupDate"
                label="Requested Pickup Date"
                rules={[{ required: true }]}
              >
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="deliveryDeadline"
                label="Delivery Deadline"
                rules={[{ required: true }]}
              >
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>

              <Form.Item
                name="paymentDue"
                label="Payment Due Date"
                rules={[{ required: true }]}
              >
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
              <Form.Item name="companyAccountIds" label="Company Accounts">
                <Select
                  mode="multiple"
                  placeholder="Select accounts"
                  value={selectedAccountIds}
                  onChange={(values) => {
                    setSelectedAccountIds(values);
                    form.setFieldsValue({ companyAccountIds: values });
                  }}
                >
                  {companyAccounts.map((acc) => (
                    <Select.Option key={acc.id} value={acc.id}>
                      {acc.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item
                name="cancellationPolicyIds"
                label="Cancellation Policies"
              >
                <Select
                  mode="multiple"
                  placeholder="Select policies"
                  value={selectedPolicyIds}
                  onChange={(values) => {
                    setSelectedPolicyIds(values);
                    form.setFieldsValue({ cancellationPolicyIds: values });
                  }}
                >
                  {cancellationPolicies.map((p) => (
                    <Select.Option key={p.id} value={p.id}>
                      {p.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item name="paymentMethodIds" label="Payment Methods">
                <Select
                  mode="multiple"
                  placeholder="Select payment methods"
                  value={selectedPaymentIds}
                  onChange={(values) => {
                    setSelectedPaymentIds(values);
                    form.setFieldsValue({ paymentMethodIds: values });
                  }}
                >
                  {paymentMethods.map((p) => (
                    <Select.Option key={p.id} value={p.id}>
                      {p.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item
                name="specialInstructionIds"
                label="Special Instructions"
              >
                <Select
                  mode="multiple"
                  placeholder="Select special instructions"
                  value={selectedSpecialIds}
                  onChange={(values) => {
                    setSelectedSpecialIds(values);
                    form.setFieldsValue({ specialInstructionIds: values });
                  }}
                >
                  {specialInstructions.map((p) => (
                    <Select.Option key={p.id} value={p.id}>
                      {p.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item name="termAndConditionIds" label="Terms & Conditions">
                <Select
                  mode="multiple"
                  placeholder="Select terms and conditions"
                  value={selectedTermIds}
                  onChange={(values) => {
                    setSelectedTermIds(values);
                    form.setFieldsValue({ termAndConditionIds: values });
                  }}
                >
                  {termsAndConditions.map((p) => (
                    <Select.Option key={p.id} value={p.id}>
                      {p.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          {/* Car Items Section */}
          <Form.List name="transportCarItems">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }, index) => (
                  <Row
                    key={key}
                    gutter={16}
                    align="middle"
                    style={{ marginBottom: 8 }}
                  >
                    <Col span={8}>
                      <Form.Item
                        {...restField}
                        name={[name, "carId"]}
                        rules={[{ required: true, message: "Select a car" }]}
                      >
                        <Select
                          showSearch
                          placeholder="Select Car"
                          optionFilterProp="children"
                          filterOption={(input, option) =>
                            String(option?.children ?? "")
                              .toLowerCase()
                              .includes(input.toLowerCase())
                          }
                        >
                          {carOptions.map((car) => (
                            <Select.Option key={car.value} value={car.value}>
                              {car.label}
                            </Select.Option>
                          ))}
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col span={4}>
                      <Form.Item
                        {...restField}
                        name={[name, "quantity"]}
                        rules={[{ required: true, message: "Enter quantity" }]}
                      >
                        <InputNumber
                          min={0}
                          placeholder="Quantity"
                          style={{ width: "100%" }}
                          onChange={(value) => {
                            const unitPrice =
                              form.getFieldValue([
                                "transportCarItems",
                                index,
                                "unitPrice",
                              ]) || 0;
                            form.setFieldsValue({
                              transportCarItems: form
                                .getFieldValue("transportCarItems")
                                .map((item: TransportCarItem, i: number) =>
                                  i === index
                                    ? {
                                        ...item,
                                        totalPrice: calculateTotalPrice(
                                          value || 0,
                                          unitPrice
                                        ),
                                      }
                                    : item
                                ),
                            });
                          }}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={4}>
                      <Form.Item
                        {...restField}
                        name={[name, "unitPrice"]}
                        rules={[
                          { required: true, message: "Enter unit price" },
                        ]}
                      >
                        <InputNumber
                          min={0}
                          placeholder="Unit Price"
                          style={{ width: "100%" }}
                          onChange={(value) => {
                            const quantity =
                              form.getFieldValue([
                                "transportCarItems",
                                index,
                                "quantity",
                              ]) || 0;
                            form.setFieldsValue({
                              transportCarItems: form
                                .getFieldValue("transportCarItems")
                                .map((item: TransportCarItem, i: number) =>
                                  i === index
                                    ? {
                                        ...item,
                                        totalPrice: calculateTotalPrice(
                                          quantity,
                                          value || 0
                                        ),
                                      }
                                    : item
                                ),
                            });
                          }}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={4}>
                      <Form.Item {...restField} name={[name, "totalPrice"]}>
                        <InputNumber
                          disabled
                          placeholder="Total Price"
                          style={{ width: "100%" }}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={4}>
                      {fields.length > 1 && (
                        <MinusCircleOutlined
                          onClick={() => remove(name)}
                          style={{ fontSize: 20, color: "red", marginRight: 8 }}
                        />
                      )}
                      <PlusOutlined
                        onClick={() => add()}
                        style={{ fontSize: 20, color: "green" }}
                      />
                    </Col>
                  </Row>
                ))}
              </>
            )}
          </Form.List>

          <Form.Item>
            <Button type="primary" htmlType="submit" disabled={submitting}>
              Submit
            </Button>
            <Button
              htmlType="button"
              style={{ marginLeft: 8 }}
              onClick={() => form.resetFields()}
            >
              Reset
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});
const mapActionsToProps = {
  createTransportPerforma: actionCreators.createTransportPerforma,
  fetchAllCars: actionCarCreators.fetchCar,
  fetchAllCustomer: actionCustomerCreators.fetchCustomer,
  fetchAllCompanies: actionCompanyCreators.fetchCompany,
  fetchAllCompanyAccounts: actionCompanyAccountCreators.fetchCompanyAccount,
  fetchAllCancellationPolicies:
    actionCancilationPolucyCreators.fetchCancellationPolicy,
  fetchAllPaymentMethods: actionPaymentMethodCreators.fetchPaymentMethod,
  fetchAllSpecialInstructions:
    actionSpecialInstructionsCreators.fetchSpecialInstruction,
  fetchAllTermAndConditions:
    actionTermandConditionsCreators.fetchTermAndCondition,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateTransportPerforma);
