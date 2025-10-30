import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Form,
  InputNumber,
  notification,
  Row,
  Col,
  Spin,
  Select,
} from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCarPerformaCreators from "../../../state/actionCreators/carperformaAction";
import * as actionCarCreators from "../../../state/actionCreators/carActions";
import * as actionCustomerCreators from "../../../state/actionCreators/customerAction";
import * as actionCompanyAccountCreators from "../../../state/actionCreators/companyaccountActions";
import * as actionCancilationPolucyCreators from "../../../state/actionCreators/cancellationpolicyAction";
import * as actionPaymentMethodCreators from "../../../state/actionCreators/paymentmethodAction";
import * as actionSpecialInstructionsCreators from "../../../state/actionCreators/specialinstractionAction";
import * as actionTermandConditionsCreators from "../../../state/actionCreators/term&conditionAction";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";

interface CarItem {
  carId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface CarPerformaFormValues {
  id: string;
  performaType: "customer" | "company";
  customerId?: string;
  invoiceNumber?: string;
  toCompanyId?: string;
  onBehalfCompanyId: string;
  isCashSales?: boolean;
  companyAccountIds?: string[];
  cancellationPolicyIds?: string[];
  paymentMethodIds?: string[];
  specialInstructionIds?: string[];
  termAndConditionIds?: string[];
  carItems: CarItem[];
  daysUntilHardDelete: number;
}

interface EditCarPerformaProps {
  closeedit: () => void;
  onSuccess?: () => void;
  selectedCarperforma: CarPerformaFormValues;
  updateCarPerforma: (
    id: string,
    data: CarPerformaFormValues,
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

const EditCarPerforma: React.FC<EditCarPerformaProps> = ({
  closeedit,
  onSuccess,
  selectedCarperforma,
  updateCarPerforma,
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
    selectedCarperforma.toCompanyId
      ? "company"
      : selectedCarperforma.customerId
      ? "customer"
      : selectedCarperforma.performaType
  );
  const [loading, setLoading] = useState(false);
  const [carIdToNameMap, setCarIdToNameMap] = useState<Record<string, string>>(
    {}
  );

  // Reset function using your approach
  const handleReset = () => {
    const currentValues = form.getFieldsValue();

    // Create reset values that preserve structure but clear content
    const resetValues = {
      ...currentValues,
      // Reset all simple fields to undefined or empty
      performaType: undefined,
      customerId: undefined,
      toCompanyId: undefined,
      onBehalfCompanyId: undefined,
      isCashSales: undefined,
      companyAccountIds: [],
      cancellationPolicyIds: [],
      paymentMethodIds: [],
      specialInstructionIds: [],
      termAndConditionIds: [],
      // Reset car items but keep the same number of rows
      carItems:
        currentValues.carItems?.map(() => ({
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
    setSelectedCompanyId(undefined);
  };

  // Fetch Data
  useEffect(() => {
    setLoading(true);

    // Set initial form values
    if (selectedCarperforma) {
      const initialValues = {
        ...selectedCarperforma,
        performaType: selectedCarperforma.toCompanyId
          ? "company"
          : selectedCarperforma.customerId
          ? "customer"
          : selectedCarperforma.performaType,
        customerId: selectedCarperforma.customerId,
        invoiceNumber: selectedCarperforma.invoiceNumber,
        toCompanyId: selectedCarperforma.toCompanyId,
        onBehalfCompanyId: selectedCarperforma.onBehalfCompanyId,
        isCashSales: selectedCarperforma.isCashSales,
        companyAccountIds: selectedCarperforma.companyAccountIds || [],
        cancellationPolicyIds: selectedCarperforma.cancellationPolicyIds || [],
        paymentMethodIds: selectedCarperforma.paymentMethodIds || [],
        specialInstructionIds: selectedCarperforma.specialInstructionIds || [],
        termAndConditionIds: selectedCarperforma.termAndConditionIds || [],
        carItems: selectedCarperforma.carItems.map((item) => ({
          ...item,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          totalPrice: item.totalPrice,
        })),
      };

      form.setFieldsValue(initialValues);

      // Set selected states
      setSelectedAccountIds(selectedCarperforma.companyAccountIds || []);
      setSelectedPolicyIds(selectedCarperforma.cancellationPolicyIds || []);
      setSelectedPaymentIds(selectedCarperforma.paymentMethodIds || []);
      setSelectedSpecialIds(selectedCarperforma.specialInstructionIds || []);
      setSelectedTermIds(selectedCarperforma.termAndConditionIds || []);
    }

    // Fetch all necessary data
    Promise.all([
      fetchAllCars(
        (data) => {
          const options = data.map((c: any) => ({
            value: c.id,
            label: c.carName,
          }));
          setCarOptions(options);

          // Create a mapping of car ID to car name for display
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
  }, [selectedCarperforma]);

  console.log("new aman by aman ", selectedCarperforma);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const calculateTotalPrice = (quantity: number, unitPrice: number) =>
    quantity * unitPrice;

  const onFinish = async (values: any) => {
    setSubmitting(true);
    try {
      const payload: CarPerformaFormValues = {
        ...values,
        id: selectedCarperforma.id,
        invoiceNumber: selectedCarperforma.invoiceNumber,
        customerId: performaType === "customer" ? values.customerId : undefined,
        toCompanyId:
          performaType === "company" ? values.toCompanyId : undefined,
        isCashSales: values.isCashSales,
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

      await updateCarPerforma(
        selectedCarperforma.id,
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
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Spin size="large" />;
  }

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card title="Edit Car Performa">
        <Form form={form} layout="vertical" onFinish={onFinish}>
          {/* Type Select */}
          <Form.Item
            name="performaType"
            label="Performa Type"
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
                optionFilterProp="children"
                filterOption={(input, option) =>
                  (option?.label ?? "")
                    .toLowerCase()
                    .includes(input.toLowerCase())
                }
                options={customerOptions}
                onChange={(value) => {
                  form.setFieldsValue({ customerId: value });
                }}
              />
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

          {/* On behalf company */}
          <Form.Item
            name="onBehalfCompanyId"
            label="On Behalf Company"
            rules={[{ required: true }]}
          >
            <Select
              value={selectedCompanyId}
              onChange={(value) => {
                form.setFieldsValue({ onBehalfCompanyId: value });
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

          <Form.Item name="cancellationPolicyIds" label="Cancellation Policies">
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

          <Form.Item name="specialInstructionIds" label="Special Instructions">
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

          {/* Car Items */}
          <Form.List name="carItems">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }, index) => {
                  const carId = form.getFieldValue(["carItems", name, "carId"]);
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
                            optionFilterProp="children"
                            filterOption={(input, option) =>
                              (option?.label ?? "")
                                .toLowerCase()
                                .includes(input.toLowerCase())
                            }
                            options={carOptions}
                            onChange={(value) => {
                              form.setFieldsValue({
                                carItems: form
                                  .getFieldValue("carItems")
                                  .map((item: CarItem, i: number) =>
                                    i === index
                                      ? {
                                          ...item,
                                          carId: value,
                                        }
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
                                  "carItems",
                                  index,
                                  "unitPrice",
                                ]) || 0;
                              form.setFieldsValue({
                                carItems: form
                                  .getFieldValue("carItems")
                                  .map((item: CarItem, i: number) =>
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
                          rules={[{ required: true, message: "unitrice" }]}
                        >
                          <InputNumber
                            min={0}
                            placeholder="Unit Price"
                            style={{ width: "100%" }}
                            onChange={(value) => {
                              const quantity =
                                form.getFieldValue([
                                  "carItems",
                                  index,
                                  "quantity",
                                ]) || 0;
                              form.setFieldsValue({
                                carItems: form
                                  .getFieldValue("carItems")
                                  .map((item: CarItem, i: number) =>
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
                            placeholder="Total Price with VAT"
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
  updateCarPerforma: actionCarPerformaCreators.updateCarPerforma,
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

export default connect(mapStateToProps, mapActionsToProps)(EditCarPerforma);
