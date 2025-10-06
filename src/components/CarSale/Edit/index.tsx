import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  notification,
  Row,
  Col,
  Select,
  Spin,
  Switch,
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
  onBehalfcompanyId: string;
  carName?: string;
  unitprice: number;
  totalprice: number;
  motorNo: string;
  isCashSales: boolean;
  modelNo: string;
  chassisNo: string;
  soldStatus: boolean;
  approvedstatus: boolean;
  authorizedstatus: boolean;
  daysUntilHardDelete: number;
}

interface EditSalesProps {
  viewMode?: "edit";
  selectedCarSales: CarSalesFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  updateCarSales: (
    id: string,
    data: Partial<CAR_SALE>,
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
  fetchAllCustomer: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllCompanies: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const EditCarSales: React.FC<EditSalesProps> = ({
  viewMode,
  selectedCarSales,
  closeedit,
  onSuccess,
  updateCarSales,
  fetchCars,
  fetchAvailableGRNItems,
  fetchAllCustomer,
  fetchAllCompanies,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();

  // Options
  const [carOptions, setCarOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [customerOptions, setCustomerOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [companyOptions, setCompanyOptions] = useState<
    { value: string; label: string }[]
  >([]);

  const [availableGRNItems, setAvailableGRNItems] = useState<any[]>([]);
  const [selectedMotor, setSelectedMotor] = useState<string | undefined>(
    undefined
  );
  const [selectedCarId, setSelectedCarId] = useState<string | undefined>(
    selectedCarSales.carId
  );
  const [loading, setLoading] = useState(false);

  // Fetch Data and set initial values
  useEffect(() => {
    setLoading(true);

    // Set initial form values first
    if (selectedCarSales) {
      const initialValues = {
        ...selectedCarSales,
        customerId: selectedCarSales.customerId,
        onBehalfcompanyId: selectedCarSales.onBehalfcompanyId,
        carId: selectedCarSales.carId,
        motorNo: selectedCarSales.motorNo,
        modelNo: selectedCarSales.modelNo,
        chassisNo: selectedCarSales.chassisNo,
        isCashSales: selectedCarSales.isCashSales,
        unitprice: selectedCarSales.unitprice,
        totalprice: selectedCarSales.totalprice,
        soldStatus: selectedCarSales.soldStatus,
        approvedstatus: selectedCarSales.approvedstatus,
        authorizedstatus: selectedCarSales.authorizedstatus,
      };

      form.setFieldsValue(initialValues);
      setSelectedMotor(selectedCarSales.motorNo);
      setSelectedCarId(selectedCarSales.carId);
    }

    // Fetch all necessary data
    Promise.all([
      fetchCars(
        (data) => {
          const options = Array.isArray(data)
            ? data.map((car: { id: string; carName: string }) => ({
                value: car.id,
                label: car.carName,
              }))
            : [];
          setCarOptions(options);
        },
        (error) => console.error("Failed to fetch cars:", error)
      ),
      fetchAllCustomer(
        (data) => {
          const options = Array.isArray(data)
            ? data.map((c: any) => ({
                value: c.id,
                label: c.customerName || c.name || "Unknown Customer",
              }))
            : [];
          setCustomerOptions(options);
        },
        (error) => console.error("Failed to fetch customers:", error)
      ),
      fetchAllCompanies(
        (data) => {
          const options = Array.isArray(data)
            ? data.map((c: any) => ({
                value: c.id,
                label: c.companyName || c.name || "Unknown Company",
              }))
            : [];
          setCompanyOptions(options);
        },
        (error) => console.error("Failed to fetch companies:", error)
      ),
    ]).finally(() => setLoading(false));

    // Load GRN items if carId exists
    if (selectedCarSales.carId) {
      fetchAvailableGRNItems(
        selectedCarSales.carId,
        (data) => {
          setAvailableGRNItems(data || []);
        },
        (error) => console.error("Failed to fetch GRN items:", error)
      );
    }
  }, [
    selectedCarSales,
    form,
    fetchCars,
    fetchAllCustomer,
    fetchAllCompanies,
    fetchAvailableGRNItems,
  ]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: CarSalesFormValues) => {
    try {
      const carSalesData: Partial<CAR_SALE> = {
        id: selectedCarSales.id,
        customerId: values.customerId,
        onBehalfcompanyId: values.onBehalfcompanyId,
        carId: values.carId,
        unitprice: values.unitprice,
        totalprice: values.totalprice,
        motorNo: values.motorNo,
        modelNo: values.modelNo,
        isCashSales: values.isCashSales,
        chassisNo: values.chassisNo,
        soldStatus: values.soldStatus,
        approvedstatus: values.approvedstatus,
        authorizedstatus: values.authorizedstatus,
        daysUntilHardDelete: selectedCarSales.daysUntilHardDelete,
      };

      await updateCarSales(
        selectedCarSales.id,
        carSalesData,
        () => {
          if (onSuccess) onSuccess();
          closeedit();
        },
        handleError
      );
    } catch (error) {
      handleError(error);
    }
  };

  const calculateTotalPrice = () => {
    const unitprice = form.getFieldValue("unitprice");
    form.setFieldsValue({ totalprice: unitprice });
  };

  const handleCarChange = (carId: string) => {
    setSelectedCarId(carId);
    setSelectedMotor(undefined);

    // Reset motor, model, chassis numbers and unit price
    form.setFieldsValue({
      motorNo: undefined,
      modelNo: "",
      chassisNo: "",
      unitprice: 0,
      totalprice: 0,
    });

    if (carId) {
      fetchAvailableGRNItems(
        carId,
        (data) => {
          setAvailableGRNItems(data || []);
        },
        (error) =>
          console.error("Failed to load available motor numbers:", error)
      );
    } else {
      setAvailableGRNItems([]);
    }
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
        unitprice: selectedItem.sallingPrice || selectedItem.unitprice || 0,
      });
      calculateTotalPrice();
    }
  };

  if (loading) {
    return (
      <div className="insidefrontcontainer">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title="Update Car Sale"
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={closeedit}
          />
        }
      >
        <Form
          form={form}
          layout="vertical"
          className="formcss"
          onFinish={onFinish}
          initialValues={selectedCarSales}
        >
          <Row gutter={16}>
            <Col span={12}>
              {/* Customer Selection */}
              <Form.Item
                name="customerId"
                label="Customer"
                rules={[
                  { required: true, message: "Please select a customer!" },
                ]}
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

              {/* On Behalf Company */}
              <Form.Item
                name="onBehalfcompanyId"
                label="On Behalf Company"
                rules={[
                  { required: true, message: "Please select a company!" },
                ]}
              >
                <Select
                  showSearch
                  placeholder="Select Company"
                  optionFilterProp="children"
                  filterOption={(input, option) =>
                    (option?.label ?? "")
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
                  options={companyOptions}
                  onChange={(value) => {
                    form.setFieldsValue({ onBehalfcompanyId: value });
                  }}
                />
              </Form.Item>
              {/* Is Cash Sales */}
              <Form.Item
                name="isCashSales"
                label="Is Cash Sales"
                valuePropName="checked" // This is important for Switch component
                rules={[
                  { required: true, message: "Please specify sales type!" },
                ]}
              >
                <Switch
                  checkedChildren="Cash Sale"
                  unCheckedChildren="Credit Sale"
                />
              </Form.Item>
              {/* Car Selection */}
              <Form.Item
                name="carId"
                label="Car"
                rules={[{ required: true, message: "Please select a car!" }]}
              >
                <Select
                  placeholder="Select a car"
                  onChange={handleCarChange}
                  options={carOptions}
                  showSearch
                  optionFilterProp="label"
                  filterOption={(input, option) =>
                    (option?.label ?? "")
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
                />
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
                  disabled={!selectedCarId}
                  options={availableGRNItems.map((item) => ({
                    value: item.motorNo,
                    label: item.motorNo,
                  }))}
                  showSearch
                  optionFilterProp="label"
                  filterOption={(input, option) =>
                    (option?.label ?? "")
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
                />
              </Form.Item>

              {/* Model Number */}
              <Form.Item
                name="modelNo"
                label="Model Number"
                rules={[
                  { required: true, message: "Please input model number!" },
                ]}
              >
                <Input />
              </Form.Item>

              {/* Chassis Number */}
              <Form.Item
                name="chassisNo"
                label="Chassis Number"
                rules={[
                  { required: true, message: "Please input chassis number!" },
                ]}
              >
                <Input />
              </Form.Item>
            </Col>

            <Col span={12}>
              {/* Unit Price */}
              <Form.Item
                name="unitprice"
                label="Unit Price"
                rules={[
                  { required: true, message: "Please input unit price!" },
                  {
                    pattern: /^\d+(\.\d{1,2})?$/,
                    message: "Please enter a valid price!",
                  },
                ]}
              >
                <Input
                  type="number"
                  onChange={calculateTotalPrice}
                  step="0.01"
                  min="0"
                />
              </Form.Item>

              {/* Total Price */}
              <Form.Item name="totalprice" label="Total Price">
                <Input type="number" disabled />
              </Form.Item>

              {/* Buttons */}
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{ marginRight: 8 }}
                >
                  Update
                </Button>
                <Button htmlType="button" onClick={closeedit}>
                  Cancel
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

const mapActionsToProps = {
  updateCarSales: actionCreators.updateCarSale,
  fetchCars: actionCarCreators.fetchCar,
  fetchAvailableGRNItems: actionGRNCreators.fetchAvailableGRNItems,
  fetchAllCustomer: actionCustomerCreators.fetchCustomer,
  fetchAllCompanies: actionCompanyCreators.fetchCompany,
};

export default connect(null, mapActionsToProps)(EditCarSales);
