import React, { useEffect, useState } from "react";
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
  DatePicker,
} from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import dayjs from "dayjs";

import * as actionTransportPerformaCreators from "../../../state/actionCreators/transportperformaAction";
import * as actionCarCreators from "../../../state/actionCreators/carActions";
import * as actionCustomerCreators from "../../../state/actionCreators/customerAction";
import * as actionCompanyAccountCreators from "../../../state/actionCreators/companyaccountActions";
import * as actionCancilationPolucyCreators from "../../../state/actionCreators/cancellationpolicyAction";
import * as actionPaymentMethodCreators from "../../../state/actionCreators/paymentmethodAction";
import * as actionSpecialInstructionsCreators from "../../../state/actionCreators/specialinstractionAction";
import * as actionTermandConditionsCreators from "../../../state/actionCreators/term&conditionAction";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";

interface TransportCarItem {
  carId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface TransportPerformaFormValues {
  id: string;
  performaType: "customer" | "company";
  customerId?: string;
  invoiceNo?: string;
  toCompanyIdId?: string;
  onBehalfcompanyId: string;
  pickupAddress: string;
  deliveryAddress: string;
  isCashSales?: boolean;
  requestedPickupDate?: string;
  deliveryDeadline?: string;
  paymentDue?: string;
  companyAccountIds?: string[];
  cancellationPolicyIds?: string[];
  paymentMethodIds?: string[];
  specialInstructionIds?: string[];
  termAndConditionIds?: string[];
  transportCarItems: TransportCarItem[];
  daysUntilHardDelete: number;
}

interface EditTransportPerformaProps {
  closeedit: () => void;
  onSuccess?: () => void;
  selectedTransportPerforma: TransportPerformaFormValues;
  updateTransportPerforma: (
    id: string,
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
  fetchAllCompanies: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const EditTransportPerforma: React.FC<EditTransportPerformaProps> = ({
  closeedit,
  onSuccess,
  selectedTransportPerforma,
  updateTransportPerforma,
  fetchAllCars,
  fetchAllCustomer,
  fetchAllCompanyAccounts,
  fetchAllCancellationPolicies,
  fetchAllPaymentMethods,
  fetchAllSpecialInstructions,
  fetchAllTermAndConditions,
  fetchAllCompanies,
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
    selectedTransportPerforma.toCompanyIdId &&
      selectedTransportPerforma.toCompanyIdId !==
        "00000000-0000-0000-0000-000000000000"
      ? "company"
      : selectedTransportPerforma.customerId &&
        selectedTransportPerforma.customerId !==
          "00000000-0000-0000-0000-000000000000"
      ? "customer"
      : selectedTransportPerforma.performaType
  );

  const [loading, setLoading] = useState(false);
  const [carIdToNameMap, setCarIdToNameMap] = useState<Record<string, string>>(
    {}
  );

  // Fetch Data + set initial values
  useEffect(() => {
    setLoading(true);

    if (selectedTransportPerforma) {
      const initialValues: any = {
        ...selectedTransportPerforma,

        performaType: selectedTransportPerforma.toCompanyIdId
          ? "company"
          : selectedTransportPerforma.customerId
          ? "customer"
          : selectedTransportPerforma.performaType,

        customerId: selectedTransportPerforma.customerId,
        invoiceNo: selectedTransportPerforma.invoiceNo,
        toCompanyIdId: selectedTransportPerforma.toCompanyIdId,
        onBehalfcompanyId: selectedTransportPerforma.onBehalfcompanyId,
        pickupAddress: selectedTransportPerforma.pickupAddress,
        deliveryAddress: selectedTransportPerforma.deliveryAddress,
        isCashSales: selectedTransportPerforma.isCashSales,
        // Convert stored strings to Dayjs for DatePickers
        requestedPickupDate: selectedTransportPerforma.requestedPickupDate
          ? dayjs(selectedTransportPerforma.requestedPickupDate)
          : undefined,
        deliveryDeadline: selectedTransportPerforma.deliveryDeadline
          ? dayjs(selectedTransportPerforma.deliveryDeadline)
          : undefined,
        paymentDue: selectedTransportPerforma.paymentDue
          ? dayjs(selectedTransportPerforma.paymentDue)
          : undefined,
        companyAccountIds: selectedTransportPerforma.companyAccountIds || [],
        cancellationPolicyIds:
          selectedTransportPerforma.cancellationPolicyIds || [],
        paymentMethodIds: selectedTransportPerforma.paymentMethodIds || [],
        specialInstructionIds:
          selectedTransportPerforma.specialInstructionIds || [],
        termAndConditionIds:
          selectedTransportPerforma.termAndConditionIds || [],
        transportCarItems: selectedTransportPerforma.transportCarItems.map(
          (item) => ({
            ...item,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.totalPrice,
          })
        ),
      };

      form.setFieldsValue(initialValues);

      setSelectedAccountIds(selectedTransportPerforma.companyAccountIds || []);
      setSelectedPolicyIds(
        selectedTransportPerforma.cancellationPolicyIds || []
      );
      setSelectedPaymentIds(selectedTransportPerforma.paymentMethodIds || []);
      setSelectedSpecialIds(
        selectedTransportPerforma.specialInstructionIds || []
      );
      setSelectedTermIds(selectedTransportPerforma.termAndConditionIds || []);
    }

    Promise.all([
      fetchAllCars(
        (data) => {
          const options = data.map((c: any) => ({
            value: c.id,
            label: c.carName,
          }));
          setCarOptions(options);

          const map: Record<string, string> = {};
          data.forEach((car: any) => {
            map[car.id] = car.carName;
          });
          setCarIdToNameMap(map);
        },
        (error) => console.error("Failed to fetch cars:", error)
      ),
      fetchAllCustomer(
        (data) =>
          setCustomerOptions(
            data.map((c: any) => ({ value: c.id, label: c.customerName }))
          ),
        (error) => console.error("Failed to fetch customers:", error)
      ),
      fetchAllCompanies(
        (data) =>
          setCompanyOptions(data.map((c: any) => ({ id: c.id, name: c.name }))),
        (error) => console.error("Failed to fetch companies:", error)
      ),
      fetchAllCompanyAccounts(
        (data) =>
          setCompanyAccounts(
            data.map((c: any) => ({ id: c.id, name: c.accountName }))
          ),
        (error) => console.error("Failed to fetch company accounts:", error)
      ),
      fetchAllCancellationPolicies(
        (data) =>
          setCancellationPolicies(
            data.map((c: any) => ({
              id: c.id,
              name: c.cancilationPolicyDescription,
            }))
          ),
        (error) =>
          console.error("Failed to fetch cancellation policies:", error)
      ),
      fetchAllPaymentMethods(
        (data) =>
          setPaymentMethods(
            data.map((c: any) => ({
              id: c.id,
              name: c.paymentMethodDescription,
            }))
          ),
        (error) => console.error("Failed to fetch payment methods:", error)
      ),
      fetchAllSpecialInstructions(
        (data) =>
          setSpecialInstructions(
            data.map((c: any) => ({
              id: c.id,
              name: c.specialInstructionDescription,
            }))
          ),
        (error) => console.error("Failed to fetch special instructions:", error)
      ),
      fetchAllTermAndConditions(
        (data) =>
          setTermsAndConditions(
            data.map((c: any) => ({
              id: c.id,
              name: c.termandConditionDescription,
            }))
          ),
        (error) => console.error("Failed to fetch terms and conditions:", error)
      ),
    ]).finally(() => setLoading(false));
  }, [selectedTransportPerforma]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const calculateTotalPrice = (quantity: number, unitPrice: number) =>
    (quantity || 0) * (unitPrice || 0);

  const handleReset = () => {
    const currentValues = form.getFieldsValue();

    // Create reset values that preserve structure but clear content
    const resetValues = {
      ...currentValues,
      // Reset all simple fields to undefined or empty
      performaType: undefined,
      customerId: undefined,
      toCompanyIdId: undefined,
      onBehalfcompanyId: undefined,
      isCashSales: undefined,
      pickupAddress: undefined,
      deliveryAddress: undefined,
      requestedPickupDate: undefined,
      deliveryDeadline: undefined,
      paymentDue: undefined,
      companyAccountIds: [],
      cancellationPolicyIds: [],
      paymentMethodIds: [],
      specialInstructionIds: [],
      termAndConditionIds: [],
      // Reset car items but keep the same number of rows
      transportCarItems:
        currentValues.transportCarItems?.map(() => ({
          carId: undefined,
          quantity: undefined,
          unitPrice: undefined,
          totalPrice: undefined,
        })) || [],
    };

    form.setFieldsValue(resetValues);

    // Also reset the state for multi-select fields
    setSelectedAccountIds([]);
    setSelectedPolicyIds([]);
    setSelectedPaymentIds([]);
    setSelectedSpecialIds([]);
    setSelectedTermIds([]);
  };

  const onFinish = async (values: any) => {
    setSubmitting(true); // Start loading
    try {
      const payload: TransportPerformaFormValues = {
        ...values,
        id: selectedTransportPerforma.id,
        invoiceNo: selectedTransportPerforma.invoiceNo,
        isCashSales: values.isCashSales,
        customerId: performaType === "customer" ? values.customerId : undefined,
        toCompanyIdId:
          performaType === "company" ? values.toCompanyIdId : undefined,

        pickupAddress: values.pickupAddress,
        deliveryAddress: values.deliveryAddress,
        requestedPickupDate: values.requestedPickupDate
          ? values.requestedPickupDate.format("YYYY-MM-DD")
          : undefined,
        deliveryDeadline: values.deliveryDeadline
          ? values.deliveryDeadline.format("YYYY-MM-DD")
          : undefined,
        paymentDue: values.paymentDue
          ? values.paymentDue.format("YYYY-MM-DD")
          : undefined,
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

        daysUntilHardDelete: 45,
      };

      await updateTransportPerforma(
        selectedTransportPerforma.id,
        payload,
        () => {
          if (onSuccess) onSuccess();
          closeedit();
        },
        handleError
      );
    } catch (error) {
      handleError(error);
    } finally {
      setSubmitting(false); // Stop loading regardless of success/error
    }
  };

  if (loading) {
    return <Spin size="large" />;
  }

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card title="Edit Transport Performa">
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Row gutter={16}>
            <Col span={12}>
              {/* Type Select */}
              <Form.Item
                name="performaType"
                label="Performa Type"
                rules={[{ required: true }]}
              >
                <Select
                  value={performaType}
                  onChange={(v) => setPerformaType(v)}
                >
                  <Select.Option value="customer">Customer</Select.Option>
                  <Select.Option value="company">Company</Select.Option>
                </Select>
              </Form.Item>

              {/* Conditional Customer or Company */}
              {performaType === "customer" && (
                <Form.Item
                  name="customerId"
                  label="Customer"
                  rules={[{ required: true }]}
                >
                  <Select
                    showSearch
                    placeholder="Select Customer"
                    optionFilterProp="label"
                    options={customerOptions}
                    onChange={(value) =>
                      form.setFieldsValue({ customerId: value })
                    }
                  />
                </Form.Item>
              )}

              {performaType === "company" && (
                <Form.Item
                  name="toCompanyIdId"
                  label="Company"
                  rules={[{ required: true }]}
                >
                  <Select
                    value={selectedCompanyId}
                    onChange={(value) => {
                      form.setFieldsValue({ toCompanyIdId: value });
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

              {/* On behalf company */}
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
              {/* Is Cash Sales - ADD THIS */}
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
              {/* Multi-selects */}
              {/* Transport-specific fields */}
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="pickupAddress"
                    label="Pickup Address"
                    rules={[{ required: true }]}
                  >
                    <Input.TextArea
                      rows={2}
                      placeholder="Enter pickup address"
                    />
                  </Form.Item>

                  <Form.Item
                    name="requestedPickupDate"
                    label="Requested Pickup Date"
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
                </Col>

                <Form.Item
                  name="deliveryDeadline"
                  label="Delivery Deadline"
                  rules={[{ required: true }]}
                >
                  <DatePicker style={{ width: "100%" }} />
                </Form.Item>
              </Row>
            </Col>
            <Col span={12}>
              <Form.Item
                name="deliveryAddress"
                label="Delivery Address"
                rules={[{ required: true }]}
              >
                <Input.TextArea rows={2} placeholder="Enter delivery address" />
              </Form.Item>
              {/* Multi-selects */}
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
          {/* Car Items */}
          <Form.List name="transportCarItems">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }, index) => {
                  const carId = form.getFieldValue([
                    "transportCarItems",
                    name,
                    "carId",
                  ]);
                  const displayValue = carId
                    ? carIdToNameMap[carId] || carId
                    : "";

                  return (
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
                            optionFilterProp="label"
                            options={carOptions}
                            onChange={(value) => {
                              form.setFieldsValue({
                                carItems: form
                                  .getFieldValue("transportCarItems")
                                  .map((item: TransportCarItem, i: number) =>
                                    i === index
                                      ? { ...item, carId: value }
                                      : item
                                  ),
                              });
                            }}
                            value={
                              carId
                                ? { value: carId, label: displayValue }
                                : undefined
                            }
                          />
                        </Form.Item>
                      </Col>

                      <Col span={4}>
                        <Form.Item
                          {...restField}
                          name={[name, "quantity"]}
                          rules={[
                            { required: true, message: "Enter quantity" },
                          ]}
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

                              const newItems = form
                                .getFieldValue("transportCarItems")
                                .map((item: TransportCarItem, i: number) =>
                                  i === index
                                    ? {
                                        ...item,
                                        quantity: value || 0, // ✅ update quantity
                                        totalPrice: calculateTotalPrice(
                                          value || 0,
                                          unitPrice
                                        ),
                                      }
                                    : item
                                );

                              form.setFieldsValue({
                                transportCarItems: newItems,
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

                              const newItems = form
                                .getFieldValue("transportCarItems")
                                .map((item: TransportCarItem, i: number) =>
                                  i === index
                                    ? {
                                        ...item,
                                        unitPrice: value || 0, // ✅ update unitPrice
                                        totalPrice: calculateTotalPrice(
                                          quantity,
                                          value || 0
                                        ),
                                      }
                                    : item
                                );

                              form.setFieldsValue({
                                transportCarItems: newItems,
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
                            style={{
                              fontSize: 20,
                              color: "red",
                              marginRight: 8,
                            }}
                          />
                        )}
                        <PlusOutlined
                          onClick={() => add()}
                          style={{ fontSize: 20, color: "green" }}
                        />
                      </Col>
                    </Row>
                  );
                })}
              </>
            )}
          </Form.List>

          <Form.Item>
            <Button type="primary" htmlType="submit" disabled={submitting}>
              Update
            </Button>
            <Button
              htmlType="button"
              style={{ marginLeft: 8 }}
              onClick={handleReset}
            >
              Reset
            </Button>
            <Button
              htmlType="button"
              style={{ marginLeft: 8 }}
              onClick={closeedit}
            >
              Cancel
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});
const mapActionsToProps = {
  updateTransportPerforma:
    actionTransportPerformaCreators.updateTransportPerforma,
  fetchAllCars: actionCarCreators.fetchCar,
  fetchAllCustomer: actionCustomerCreators.fetchCustomer,
  fetchAllCompanyAccounts: actionCompanyAccountCreators.fetchCompanyAccount,
  fetchAllCancellationPolicies:
    actionCancilationPolucyCreators.fetchCancellationPolicy,
  fetchAllPaymentMethods: actionPaymentMethodCreators.fetchPaymentMethod,
  fetchAllSpecialInstructions:
    actionSpecialInstructionsCreators.fetchSpecialInstruction,
  fetchAllTermAndConditions:
    actionTermandConditionsCreators.fetchTermAndCondition,
  fetchAllCompanies: actionCompanyCreators.fetchCompany,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(EditTransportPerforma);
