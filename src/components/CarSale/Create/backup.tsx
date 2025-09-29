import React, { useEffect, useState, useRef } from "react";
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
import { CAR_SALE } from "../../../state/actions/actionCarSale";
import * as actionCarCreators from "../../../state/actionCreators/carActions";
import * as actionGRNCreators from "../../../state/actionCreators/grnActions";

interface CarSalesFormValues {
  id: string;
  carId: string;
  carName?: string;
  unitPrice: number;
  totalPrice: number;
  motorNo: string;
  modelNo: string;
  chassisNo: string;
  soldStatus: boolean;
  approvedstatus: boolean;
  authorizedstatus: boolean;
  daysUntilHardDelete: number;
}

interface CreateSalesProps {
  viewMode: "new" | "edit";
  selectedCarSales?: CarSalesFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createCarSales: (
    data: CAR_SALE,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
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
}

const initialFieldValues: CarSalesFormValues = {
  id: "",
  carId: "",
  carName: "",
  unitPrice: 0,
  totalPrice: 0,
  motorNo: "",
  modelNo: "",
  chassisNo: "",
  soldStatus: false,
  approvedstatus: false,
  authorizedstatus: false,
  daysUntilHardDelete: 45,
};

const CreateCarSales: React.FC<CreateSalesProps> = ({
  viewMode = "new",
  selectedCarSales,
  closeedit,
  onSuccess,
  createCarSales,
  updateCarSales,
  fetchCars,
  fetchAvailableGRNItems,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CarSalesFormValues>(initialFieldValues);
  const [fetchCarOptions, setCarOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCarLabel, setSelectedCarLabel] = useState<string>("");
  const [availableGRNItems, setAvailableGRNItems] = useState<any[]>([]);
  const [selectedMotor, setSelectedMotor] = useState<string | undefined>(
    undefined
  );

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

        if (viewMode === "edit" && selectedCarSales?.carId) {
          const selectedOption = options.find(
            (option) => option.value === selectedCarSales.carId
          );
          if (selectedOption) {
            form.setFieldsValue({
              carId: selectedOption.value,
              carName: selectedOption.label,
            });
            setSelectedCarLabel(selectedOption.label);
          } else {
            console.warn(
              `Car ID ${selectedCarSales.carId} not found in options`
            );
          }
        }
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
  }, [fetchCars, viewMode, selectedCarSales, form, api]);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedCarSales) {
      const transformedCarSales: CarSalesFormValues = {
        id: selectedCarSales.id,
        carId: selectedCarSales.carId ?? "",
        carName: selectedCarSales.carName ?? "",
        unitPrice: selectedCarSales.unitPrice ?? 0,
        totalPrice: selectedCarSales.totalPrice ?? 0,
        motorNo: selectedCarSales.motorNo ?? "",
        modelNo: selectedCarSales.modelNo ?? "",
        chassisNo: selectedCarSales.chassisNo ?? "",
        soldStatus: selectedCarSales.soldStatus ?? false,
        approvedstatus: selectedCarSales.approvedstatus ?? false,
        authorizedstatus: selectedCarSales.authorizedstatus ?? false,
        daysUntilHardDelete: selectedCarSales.daysUntilHardDelete,
      };
      initialValues.current = transformedCarSales;
      form.setFieldsValue(transformedCarSales);
      setSelectedMotor(transformedCarSales.motorNo);

      if (transformedCarSales.carId) {
        fetchAvailableGRNItems(
          transformedCarSales.carId,
          (data) => setAvailableGRNItems(data || []),
          (error) => console.error(error)
        );
      }
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedCarSales, fetchAvailableGRNItems]);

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
    try {
      const carSalesData: CAR_SALE = {
        id:
          viewMode === "edit" && selectedCarSales?.id
            ? selectedCarSales.id
            : "",
        carId: values.carId,
        unitPrice: values.unitPrice,
        totalPrice: values.totalPrice,
        motorNo: values.motorNo,
        modelNo: values.modelNo,
        chassisNo: values.chassisNo,
        soldStatus: values.soldStatus,
        approvedstatus: values.approvedstatus,
        authorizedstatus: values.authorizedstatus,
        daysUntilHardDelete: 45,
      };

      if (viewMode === "new") {
        await createCarSales(
          carSalesData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
            setSelectedCarLabel("");
            setSelectedMotor(undefined);
            setAvailableGRNItems([]);
          },
          handleError
        );
      } else if (selectedCarSales?.id) {
        await updateCarSales(
          selectedCarSales.id,
          carSalesData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            setSelectedCarLabel("");
            setSelectedMotor(undefined);
            setAvailableGRNItems([]);
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleReset = () => {
    if (viewMode === "edit" && selectedCarSales) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedCarSales.id,
      });
      setSelectedCarLabel("");
      setSelectedMotor(undefined);
      setAvailableGRNItems([]);
    } else {
      form.setFieldsValue({
        ...initialFieldValues,
        id: generateTempId(),
      });
      setSelectedCarLabel("");
      setSelectedMotor(undefined);
      setAvailableGRNItems([]);
    }
  };

  const handleCarChange = (
    value: string,
    option:
      | { value: string; label: string }
      | { value: string; label: string }[]
  ) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;

    form.setFieldsValue({
      carId: value,
      carName: selectedOption.label,
      motorNo: "",
      chassisNo: "",
      modelNo: "",
      unitPrice: 0,
      totalPrice: 0,
    });
    setSelectedCarLabel(selectedOption.label);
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

  const calculateTotalPrice = () => {
    const unitPrice = form.getFieldValue("unitPrice") || 0;
    form.setFieldsValue({ totalPrice: unitPrice });
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Car Sale" : "Update Car Sale"}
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
                        form.setFieldsValue({
                          carId: "",
                          carName: "",
                          motorNo: "",
                          chassisNo: "",
                          modelNo: "",
                          unitPrice: 0,
                          totalPrice: 0,
                        });
                        setSelectedCarLabel("");
                        setSelectedMotor(undefined);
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
                  onChange={(motor: string) => {
                    setSelectedMotor(motor);
                    const selectedItem = availableGRNItems.find(
                      (item) => item.motorNo === motor
                    );
                    if (selectedItem) {
                      form.setFieldsValue({
                        motorNo: selectedItem.motorNo,
                        chassisNo: selectedItem.chassisNo,
                        modelNo: selectedItem.modelNo,
                        unitPrice: Math.max(
                          form.getFieldValue("unitPrice") || 0,
                          selectedItem.sallingPrice
                        ),
                      });
                      calculateTotalPrice();
                    }
                  }}
                  options={availableGRNItems.map((item) => ({
                    value: item.motorNo,
                    label: item.motorNo,
                  }))}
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
            </Col>

            <Col span={12}>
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
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      const motorNo = getFieldValue("motorNo");
                      const selectedItem = availableGRNItems.find(
                        (item) => item.motorNo === motorNo
                      );
                      if (selectedItem && value <= selectedItem.sallingPrice) {
                        return Promise.reject(
                          new Error(
                            `Unit price must be greater than ${selectedItem.sallingPrice}`
                          )
                        );
                      }
                      return Promise.resolve();
                    },
                  }),
                ]}
                validateTrigger={["onChange", "onBlur"]} // Important to validate on typing
              >
                <Input
                  type="number"
                  placeholder="Enter unit price"
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    calculateTotalPrice(); // updates total price
                    form.validateFields(["unitPrice"]); // trigger validator
                  }}
                />
              </Form.Item>

              {/* Total Price */}
              <Form.Item name="totalPrice" label="Total Price">
                <Input type="number" placeholder="Total price" disabled />
              </Form.Item>

              {/* Sold Status */}
              <Form.Item
                name="soldStatus"
                label="Sold Status"
                valuePropName="checked"
              >
                <Switch checkedChildren="Sold" unCheckedChildren="Available" />
              </Form.Item>

              {/* Approved Status */}
              <Form.Item
                name="approvedstatus"
                label="Approved Status"
                valuePropName="checked"
              >
                <Switch
                  checkedChildren="Approved"
                  unCheckedChildren="Not Approved"
                />
              </Form.Item>

              {/* Authorized Status */}
              <Form.Item
                name="authorizedstatus"
                label="Authorized Status"
                valuePropName="checked"
              >
                <Switch
                  checkedChildren="Authorized"
                  unCheckedChildren="Not Authorized"
                />
              </Form.Item>

              {/* Buttons */}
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
  createCarSales: actionCreators.createCarSale,
  updateCarSales: actionCreators.updateCarSale,
  fetchCars: actionCarCreators.fetchCar,
  fetchAvailableGRNItems: actionGRNCreators.fetchAvailableGRNItems,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCarSales);
