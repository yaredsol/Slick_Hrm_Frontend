import React, { useEffect, useState } from "react";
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
  Switch,
  Select,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/carSaleActions";
import * as actionCarCreators from "../../../state/actionCreators/carActions";
import * as actionGRNCreators from "../../../state/actionCreators/grnActions";
import { CAR_SALE } from "../../../state/actions/actionCarSale";
import * as actionCustomerCreators from "../../../state/actionCreators/customerAction";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";

interface CarSalesFormValues {
  id: string;
  carId: string;
  customerId: string;
  companyId: string;
  carName?: string;
  unitPrice: number;
  totalPrice: number;
  motorNo: string;
  modelNo: string;
  chassisNo: string;
  checkedStatus: boolean;
  approvedStatus: boolean;
  authorizedStatus: boolean;
  daysUntilHardDelete: number;
  isCashSales?: boolean;
}

interface CreateSalesProps {
  viewMode?: "new"; // optional, always "new"
  closeedit: () => void;
  onSuccess?: () => void;
  createCarSales: (
    data: CAR_SALE,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCars: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAvailableGRNItems: (
    carId: string,
    onSuccess: (data: any[]) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllCompanies: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllCustomer: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CarSalesFormValues = {
  id: "",
  carId: "",
  carName: "",
  companyId: "",
  customerId: "",
  unitPrice: 0,
  totalPrice: 0,
  motorNo: "",
  modelNo: "",
  chassisNo: "",
  checkedStatus: false,
  approvedStatus: false,
  authorizedStatus: false,
  isCashSales: false,
  daysUntilHardDelete: 45,
};

const CreateCarSales: React.FC<CreateSalesProps> = ({
  viewMode,
  closeedit,
  onSuccess,
  createCarSales,
  fetchCars,
  fetchAvailableGRNItems,
  fetchAllCustomer,
  fetchAllCompanies,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const [fetchCarOptions, setCarOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [customerOptions, setCustomerOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [companyOptions, setCompanyOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingCustomers, setIsLoadingCustomers] = useState(false);
  const [isLoadingCompanies, setIsLoadingCompanies] = useState(false);
  const [selectedCarLabel, setSelectedCarLabel] = useState<string>("");
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>("");
  const [availableGRNItems, setAvailableGRNItems] = useState<any[]>([]);
  const [selectedMotor, setSelectedMotor] = useState<string | undefined>(
    undefined
  );
  const [submitting, setSubmitting] = useState(false);

  // Fetch customers and companies
  useEffect(() => {
    setIsLoadingCustomers(true);
    fetchAllCustomer(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((c: any) => ({
              value: c.id,
              label: c.customerName || c.name || "Unknown Customer",
            }))
          : [];
        setCustomerOptions(options);
        setIsLoadingCustomers(false);
      },
      (error) => {
        console.error("Error fetching customers:", error);
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch customers",
          placement: "topRight",
          duration: 4.5,
        });
        setCustomerOptions([]);
        setIsLoadingCustomers(false);
      }
    );

    setIsLoadingCompanies(true);
    fetchAllCompanies(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((c: any) => ({
              value: c.id,
              label: c.companyName || c.name || "Unknown Company",
            }))
          : [];
        setCompanyOptions(options);
        setIsLoadingCompanies(false);
      },
      (error) => {
        console.error("Error fetching companies:", error);
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch companies",
          placement: "topRight",
          duration: 4.5,
        });
        setCompanyOptions([]);
        setIsLoadingCompanies(false);
      }
    );
  }, [fetchAllCustomer, fetchAllCompanies, api]);

  // Fetch cars for autocomplete
  useEffect(() => {
    setIsLoading(true);
    fetchCars(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((car: { id: string; carName: string }) => ({
              value: car.id,
              label: car.carName,
            }))
          : [];
        setCarOptions(options);
        setIsLoading(false);
      },
      (error) => {
        console.error("Error details:", error);
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch cars",
          placement: "topRight",
          duration: 4.5,
        });
        setCarOptions([]);
        setIsLoading(false);
      }
    );

    // set default values
    form.setFieldsValue({ ...initialFieldValues, id: generateTempId() });
  }, [fetchCars, form, api]);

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

  const onFinish = async (values: CarSalesFormValues) => {
    setSubmitting(true); // Start loading
    try {
      const carSalesData: CAR_SALE = {
        id: "", // new item, backend will assign id
        customerId: values.customerId,
        companyId: values.companyId,
        carId: values.carId,
        isCashSales: values.isCashSales,
        unitPrice: values.unitPrice,
        totalPrice: values.totalPrice,
        motorNo: values.motorNo,
        modelNo: values.modelNo,
        chassisNo: values.chassisNo,
        checkedStatus: values.checkedStatus,
        approvedStatus: values.approvedStatus,
        authorizedStatus: values.authorizedStatus,
        daysUntilHardDelete: 45,
      };

      await createCarSales(
        carSalesData,
        () => {
          if (onSuccess) onSuccess();
          closeedit();
          form.resetFields();
          setSelectedCarLabel("");
          setSelectedCompanyId("");
          setSelectedMotor(undefined);
          setAvailableGRNItems([]);
          // Reset form with initial values
          form.setFieldsValue({ ...initialFieldValues, id: generateTempId() });
        },
        handleError
      );
    } catch (error) {
      handleError(error);
    } finally {
      setSubmitting(false); // Stop loading regardless of success/error
    }
  };

  const handleReset = () => {
    form.setFieldsValue({ ...initialFieldValues, id: generateTempId() });
    setSelectedCarLabel("");
    setSelectedCompanyId("");
    setSelectedMotor(undefined);
    setAvailableGRNItems([]);
  };

  const handleCarChange = (
    value: string,
    option: { value: string; label: string }
  ) => {
    form.setFieldsValue({
      carId: value,
      carName: option.label,
      motorNo: "",
      chassisNo: "",
      modelNo: "",
      unitPrice: 0,
      totalPrice: 0,
    });
    setSelectedCarLabel(option.label);
    setSelectedMotor(undefined);
    setAvailableGRNItems([]);

    if (value) {
      fetchAvailableGRNItems(
        value,
        (data) => setAvailableGRNItems(data || []),
        (error) => console.error("Failed to fetch items:", error)
      );
    }
  };

  const handleCompanyChange = (value: string) => {
    form.setFieldsValue({ companyId: value });
    setSelectedCompanyId(value);
  };

  const handleMotorChange = (motor: string) => {
    setSelectedMotor(motor);
    const selectedItem = availableGRNItems.find(
      (item) => item.motorNo === motor
    );
    if (selectedItem) {
      form.setFieldsValue({
        motorNo: selectedItem.motorNo,
        chassisNo: selectedItem.chassisNo,
        modelNo: selectedItem.modelNo,
        unitPrice: selectedItem.sellingPrice,
      });
      calculateTotalPrice();
    }
  };

  const calculateTotalPrice = () => {
    const unitPrice = form.getFieldValue("unitPrice") || 0;
    form.setFieldsValue({ totalPrice: unitPrice });
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title="Create Car Sale"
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
                rules={[
                  { required: true, message: "Please select a customer!" },
                ]}
              >
                <Spin spinning={isLoadingCustomers}>
                  <Select
                    showSearch
                    placeholder="Select Customer"
                    optionFilterProp="children"
                    onChange={(value) =>
                      form.setFieldsValue({ customerId: value })
                    } // ✅ add this
                    filterOption={(input, option) =>
                      String(option?.children ?? "")
                        .toLowerCase()
                        .includes(input.toLowerCase())
                    }
                    loading={isLoadingCustomers}
                    notFoundContent={
                      isLoadingCustomers ? "Loading..." : "No customers found"
                    }
                    allowClear
                  >
                    {customerOptions.map((customer) => (
                      <Select.Option
                        key={customer.value}
                        value={customer.value}
                      >
                        {customer.label}
                      </Select.Option>
                    ))}
                  </Select>
                </Spin>
              </Form.Item>

              {/* On behalf company */}
              <Form.Item
                name="companyId"
                label="On Behalf Company"
                rules={[
                  { required: true, message: "Please select a company!" },
                ]}
              >
                <Spin spinning={isLoadingCompanies}>
                  <Select
                    showSearch
                    placeholder="Select Company"
                    optionFilterProp="children"
                    value={selectedCompanyId}
                    onChange={handleCompanyChange}
                    filterOption={(input, option) =>
                      String(option?.children ?? "")
                        .toLowerCase()
                        .includes(input.toLowerCase())
                    }
                    loading={isLoadingCompanies}
                    notFoundContent={
                      isLoadingCompanies ? "Loading..." : "No companies found"
                    }
                  >
                    {companyOptions.map((company) => (
                      <Select.Option key={company.value} value={company.value}>
                        {company.label}
                      </Select.Option>
                    ))}
                  </Select>
                </Spin>
              </Form.Item>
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
              {/* Car Selection */}
              <Form.Item
                name="carId"
                label="Car"
                rules={[{ required: true, message: "Please select a car!" }]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={fetchCarOptions}
                    onSelect={handleCarChange}
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ carId: "" });
                        setSelectedCarLabel("");
                        setAvailableGRNItems([]);
                      } else if (!Array.isArray(option) && option) {
                        handleCarChange(value, option);
                      } else {
                        setSelectedCarLabel(value);
                      }
                    }}
                    value={selectedCarLabel}
                    placeholder="Select Car"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                    notFoundContent={isLoading ? "Loading..." : "No cars found"}
                  />
                </Spin>
              </Form.Item>

              {/* Motor Number */}
              <Form.Item
                name="motorNo"
                label="Motor Number"
                rules={[
                  { required: true, message: "Please select motor number!" },
                ]}
              >
                <Select
                  placeholder="Select Motor Number"
                  value={selectedMotor}
                  onChange={handleMotorChange}
                  loading={isLoading}
                  notFoundContent="No motor numbers available"
                >
                  {availableGRNItems.map((item) => (
                    <Select.Option key={item.motorNo} value={item.motorNo}>
                      {item.motorNo}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={12}>
              {/* Model Number */}
              <Form.Item
                name="modelNo"
                label="Model Number"
                rules={[
                  { required: true, message: "Please input model number!" },
                ]}
              >
                <Input placeholder="Enter model number" />
              </Form.Item>

              {/* Chassis Number */}
              <Form.Item
                name="chassisNo"
                label="Chassis Number"
                rules={[
                  { required: true, message: "Please input chassis number!" },
                ]}
              >
                <Input placeholder="Enter chassis number" />
              </Form.Item>
              {/* Unit Price */}
              <Form.Item
                name="unitPrice"
                label="Unit Price"
                rules={[
                  { required: true, message: "Please input unit price!" },
                  {
                    pattern: /^\d+(\.\d{1,2})?$/,
                    message: "Please enter a valid price!",
                  },
                ]}
                validateTrigger={["onChange", "onBlur"]}
              >
                <Input
                  type="number"
                  placeholder="Enter unit price"
                  onChange={calculateTotalPrice}
                />
              </Form.Item>

              {/* Total Price */}
              <Form.Item name="totalPrice" label="Total Price">
                <Input type="number" placeholder="Total price" disabled />
              </Form.Item>

              {/* Buttons */}
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{ marginRight: 8 }}
                  disabled={submitting}
                >
                  Submit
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
  createCarSales: actionCreators.createCarSale,
  fetchCars: actionCarCreators.fetchCar,
  fetchAvailableGRNItems: actionGRNCreators.fetchAvailableGRNItems,
  fetchAllCustomer: actionCustomerCreators.fetchCustomer,
  fetchAllCompanies: actionCompanyCreators.fetchCompany,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCarSales);
