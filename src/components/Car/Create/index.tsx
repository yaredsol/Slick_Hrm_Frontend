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
  Select,
  InputNumber,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/carActions";
import { CAR } from "../../../state/actions/actionCar";
import * as actionBodyTypeCreators from "../../../state/actionCreators/carBodyTypeActions";
import * as actionBrandCreators from "../../../state/actionCreators/carBrandActions";
import * as actionColorCreators from "../../../state/actionCreators/carColorActions";
import * as actionDriveTypeCreators from "../../../state/actionCreators/carDriveTypeActions";
import * as actionFuelTypeCreators from "../../../state/actionCreators/fuelTypeActions";

const { TextArea } = Input;

interface CarFormValues {
  id: string;
  carName: string;
  carShortName: string;
  CarBodyTypeId: string;
  CarBrandId: string;
  CarColorId: string;
  CarDriveTypeId: string;
  FuelTypeId: string;
  carBodyTypeName?: string;
  brandName?: string;
  colorName?: string;
  driveTypeName?: string;
  name?: string;
  engineDescription?: string;
  batteryCapacity?: string;
  batteryFuelRange?: string;
  topSpeed?: string;
  year?: string;
  transmission?: string;
  noOfSeat?: string;
  otherSpec?: string;
  daysUntilHardDelete: number;
}

type SuccessCallback = (data?: any) => void;
type ErrorCallback = (error: any) => void;

interface CreateCarProps {
  viewMode: "new" | "edit";
  selectedCar?: CAR;
  closeedit: () => void;
  onSuccess?: () => void;
  createCar: (
    data: CAR,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  updateCar: (
    id: string,
    data: Partial<CAR>,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchCarBodyTypes: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request?: any
  ) => Promise<void>;
  fetchCarBrand: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request?: any
  ) => Promise<void>;
  fetchCarColor: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request?: any
  ) => Promise<void>;
  fetchCarDriveType: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request?: any
  ) => Promise<void>;
  fetchFuelType: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request?: any
  ) => Promise<void>;
}

const initialFieldValues: CarFormValues = {
  id: "",
  carName: "",
  carShortName: "",
  CarBodyTypeId: "",
  CarBrandId: "",
  CarColorId: "",
  CarDriveTypeId: "",
  FuelTypeId: "",
  daysUntilHardDelete: 45,
};

const CreateCar: React.FC<CreateCarProps> = ({
  viewMode = "new",
  selectedCar,
  closeedit,
  onSuccess,
  createCar,
  updateCar,
  fetchCarBodyTypes,
  fetchCarBrand,
  fetchCarColor,
  fetchCarDriveType,
  fetchFuelType,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CarFormValues>(initialFieldValues);
  const [isLoading, setIsLoading] = useState(false);

  const [selectedBodyTypeLabel, setSelectedBodyTypeLabel] = useState("");
  const [selectedBrandLabel, setSelectedBrandLabel] = useState("");
  const [selectedColorLabel, setSelectedColorLabel] = useState("");
  const [selectedDriveTypeLabel, setSelectedDriveTypeLabel] = useState("");
  const [selectedFuelTypeLabel, setSelectedFuelTypeLabel] = useState("");

  const [bodyTypeOptions, setBodyTypeOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [brandOptions, setBrandOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [colorOptions, setColorOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [driveTypeOptions, setDriveTypeOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [FuelTypeIdOptions, setFuelTypeOptions] = useState<
    { value: string; label: string }[]
  >([]);

  // Fetch all dropdown data
  useEffect(() => {
    const fetchAllData = async () => {
      setIsLoading(true);

      try {
        await fetchCarBodyTypes(
          (data) => {
            const options = Array.isArray(data)
              ? data.map((type: { id: string; carBodyTypeName: string }) => ({
                  value: type.id,
                  label: type.carBodyTypeName,
                }))
              : [];
            setBodyTypeOptions(options);
          },
          (error) => handleFetchError(error, " Car body types")
        );

        await fetchCarBrand(
          (data) => {
            const options = Array.isArray(data)
              ? data.map((type: { id: string; brandName: string }) => ({
                  value: type.id,
                  label: type.brandName,
                }))
              : [];
            setBrandOptions(options);
          },
          (error) => handleFetchError(error, "brands")
        );

        await fetchCarColor(
          (data) => {
            const options = Array.isArray(data)
              ? data.map((type: { id: string; colorName: string }) => ({
                  value: type.id,
                  label: type.colorName,
                }))
              : [];
            setColorOptions(options);
          },
          (error) => handleFetchError(error, "colors")
        );

        await fetchCarDriveType(
          (data) => {
            const options = Array.isArray(data)
              ? data.map((type: { id: string; driveTypeName: string }) => ({
                  value: type.id,
                  label: type.driveTypeName,
                }))
              : [];
            setDriveTypeOptions(options);
          },
          (error) => handleFetchError(error, "drive types")
        );

        await fetchFuelType(
          (data) => {
            const options = Array.isArray(data)
              ? data.map((type: { id: string; name: string }) => ({
                  value: type.id,
                  label: type.name,
                }))
              : [];
            setFuelTypeOptions(options);
          },
          (error) => handleFetchError(error, "fuel types")
        );
      } catch (error) {
        console.error("Error in data fetching:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllData();
  }, []);

  const handleFetchError = (error: any, resource: string) => {
    console.error(`Error fetching ${resource}:`, error);
    api.error({
      message: "Error",
      description: error?.message || `Failed to fetch ${resource}`,
      placement: "topRight",
      duration: 4.5,
    });
  };

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedCar) {
      const transformedCar: CarFormValues = {
        id: selectedCar.id,
        carName: selectedCar.carName,
        carShortName: selectedCar.carShortName,
        CarBodyTypeId: selectedCar.CarBodyTypeId,
        CarBrandId: selectedCar.CarBrandId,
        CarColorId: selectedCar.CarColorId,
        CarDriveTypeId: selectedCar.CarDriveTypeId,
        FuelTypeId: selectedCar.FuelTypeId,
        engineDescription: selectedCar.engineDescription,
        batteryCapacity: selectedCar.batteryCapacity,
        batteryFuelRange: selectedCar.batteryFuelRange,
        topSpeed: selectedCar.topSpeed,
        year: selectedCar.year,
        transmission: selectedCar.transmission,
        noOfSeat: selectedCar.noOfSeat,
        otherSpec: selectedCar.otherSpec,
        daysUntilHardDelete: selectedCar.daysUntilHardDelete ?? 45,
      };

      initialValues.current = transformedCar;
      form.setFieldsValue(transformedCar);

      // Set labels for dropdowns
      if (selectedCar.CarBodyTypeId) {
        const bodyType = bodyTypeOptions.find(
          (opt) => opt.value === selectedCar.CarBodyTypeId
        );
        if (bodyType) setSelectedBodyTypeLabel(bodyType.label);
      }
      if (selectedCar.CarBrandId) {
        const brand = brandOptions.find(
          (opt) => opt.value === selectedCar.CarBrandId
        );
        if (brand) setSelectedBrandLabel(brand.label);
      }
      if (selectedCar.CarColorId) {
        const color = colorOptions.find(
          (opt) => opt.value === selectedCar.CarColorId
        );
        if (color) setSelectedColorLabel(color.label);
      }
      if (selectedCar.CarDriveTypeId) {
        const driveType = driveTypeOptions.find(
          (opt) => opt.value === selectedCar.CarDriveTypeId
        );
        if (driveType) setSelectedDriveTypeLabel(driveType.label);
      }
      if (selectedCar.FuelTypeId) {
        const FuelTypeId = FuelTypeIdOptions.find(
          (opt) => opt.value === selectedCar.FuelTypeId
        );
        if (FuelTypeId) setSelectedFuelTypeLabel(FuelTypeId.label);
      }
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [
    form,
    viewMode,
    selectedCar,
    bodyTypeOptions,
    brandOptions,
    colorOptions,
    driveTypeOptions,
    FuelTypeIdOptions,
  ]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: CarFormValues) => {
    try {
      const carData: CAR = {
        id: viewMode === "edit" && selectedCar?.id ? selectedCar.id : "",
        carName: values.carName,
        carShortName: values.carShortName,
        CarBodyTypeId: values.CarBodyTypeId,
        CarBrandId: values.CarBrandId,
        CarColorId: values.CarColorId,
        CarDriveTypeId: values.CarDriveTypeId,
        FuelTypeId: values.FuelTypeId,
        engineDescription: values.engineDescription,
        batteryCapacity: values.batteryCapacity,
        batteryFuelRange: values.batteryFuelRange,
        topSpeed: values.topSpeed,
        year: values.year,
        transmission: values.transmission,
        noOfSeat: values.noOfSeat?.toString(),
        otherSpec: values.otherSpec,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createCar(
          carData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedCar?.id) {
        await updateCar(
          selectedCar.id,
          carData,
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
    setSelectedBodyTypeLabel("");
    setSelectedBrandLabel("");
    setSelectedColorLabel("");
    setSelectedDriveTypeLabel("");
    setSelectedFuelTypeLabel("");
  };

  const handleDropdownChange = (field: string, value: string, option: any) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    form.setFieldsValue({ [field]: value });

    switch (field) {
      case "CarBodyTypeId":
        setSelectedBodyTypeLabel(selectedOption?.label || "");
        break;
      case "CarBrandId":
        setSelectedBrandLabel(selectedOption?.label || "");
        break;
      case "CarColorId":
        setSelectedColorLabel(selectedOption?.label || "");
        break;
      case "CarDriveTypeId":
        setSelectedDriveTypeLabel(selectedOption?.label || "");
        break;
      case "FuelTypeId":
        setSelectedFuelTypeLabel(selectedOption?.label || "");
        break;
      default:
        break;
    }
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Car" : "Update Car"}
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
                name="carName"
                label="Car Name"
                rules={[
                  { required: true, message: "Please input car name!" },
                  {
                    pattern: /^[a-zA-Z0-9\s-]*$/,
                    message:
                      "Please use only letters, numbers, spaces and hyphens!",
                  },
                ]}
              >
                <Input placeholder="Enter car name" />
              </Form.Item>

              <Form.Item
                name="carShortName"
                label="Car Short Name"
                rules={[
                  { required: true, message: "Please input car short name!" },
                  {
                    max: 30,
                    message: "Short name must be 10 characters or less!",
                  },
                ]}
              >
                <Input placeholder="Enter short name" />
              </Form.Item>

              <Form.Item
                name="CarBodyTypeId"
                label="Body Type"
                rules={[
                  { required: true, message: "Please select body type!" },
                ]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={bodyTypeOptions}
                    onSelect={(value, option) =>
                      handleDropdownChange("CarBodyTypeId", value, option)
                    }
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ carBodyTypeName: "" });
                        setSelectedBodyTypeLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ CarBodyTypeId: option.value });
                        setSelectedBodyTypeLabel(option.label);
                      } else {
                        setSelectedBodyTypeLabel(value);
                      }
                    }}
                    value={selectedBodyTypeLabel}
                    placeholder="Select ar body type"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No body types found"
                    }
                  />
                </Spin>
              </Form.Item>

              <Form.Item
                name="CarBrandId"
                label="Brand"
                rules={[{ required: true, message: "Please select brand!" }]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={brandOptions}
                    onSelect={(value, option) =>
                      handleDropdownChange("CarBrandTypeId", value, option)
                    }
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ CarBrandId: "" });
                        setSelectedBrandLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ CarBrandId: option.value });
                        setSelectedBrandLabel(option.label);
                      } else {
                        setSelectedBrandLabel(value);
                      }
                    }}
                    value={selectedBrandLabel}
                    placeholder="Select brand"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No brands found"
                    }
                  />
                </Spin>
              </Form.Item>

              <Form.Item
                name="CarColorId"
                label="Color"
                rules={[{ required: true, message: "Please select color!" }]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={colorOptions}
                    onSelect={(value, option) =>
                      handleDropdownChange("CarColorId", value, option)
                    }
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ CarColorId: "" });
                        setSelectedColorLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ CarColorId: option.value });
                        setSelectedColorLabel(option.label);
                      } else {
                        setSelectedColorLabel(value);
                      }
                    }}
                    value={selectedColorLabel}
                    placeholder="Select color"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No colors found"
                    }
                  />
                </Spin>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="CarDriveTypeId"
                label="Drive Type"
                rules={[
                  { required: true, message: "Please select drive type!" },
                ]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={driveTypeOptions}
                    onSelect={(value, option) =>
                      handleDropdownChange("CarDriveTypeId", value, option)
                    }
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ CarDriveTypeId: "" });
                        setSelectedDriveTypeLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ CarDriveTypeId: option.value });
                        setSelectedDriveTypeLabel(option.label);
                      } else {
                        setSelectedDriveTypeLabel(value);
                      }
                    }}
                    value={selectedDriveTypeLabel}
                    placeholder="Select drive type"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No drive types found"
                    }
                  />
                </Spin>
              </Form.Item>

              <Form.Item
                name="FuelTypeId"
                label="Fuel Type"
                rules={[
                  { required: true, message: "Please select fuel type!" },
                ]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={FuelTypeIdOptions}
                    onSelect={(value, option) =>
                      handleDropdownChange("FuelTypeId", value, option)
                    }
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ FuelTypeId: "" });
                        setSelectedFuelTypeLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ FuelTypeId: option.value });
                        setSelectedFuelTypeLabel(option.label);
                      } else {
                        setSelectedFuelTypeLabel(value);
                      }
                    }}
                    value={selectedFuelTypeLabel}
                    placeholder="Select fuel type"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No fuel types found"
                    }
                  />
                </Spin>
              </Form.Item>

              <Form.Item
                name="engineDescription"
                label="Engine Description"
                rules={[
                  <TextArea rows={2} placeholder="Enter engine description" />,
                ]}
              >
                <Input placeholder="Enter engine description" />
              </Form.Item>

              <Form.Item
                name="batteryCapacity"
                label="Battery Capacity"
                rules={[
                  <TextArea rows={2} placeholder="Enter battery capacity" />,
                ]}
              >
                <Input placeholder="Enter car name" />
              </Form.Item>

              <Form.Item
                name="batteryFuelRange"
                label="Battery Fuel Range"
                rules={[
                  <TextArea rows={2} placeholder="Enter Battery Fuel Range" />,
                ]}
              >
                <Input placeholder="Enter fuel range" />
              </Form.Item>

              <Form.Item
                name="topSpeed"
                label="Top Speed"
                rules={[<TextArea rows={2} placeholder="Enter Top Speed" />]}
              >
                <Input placeholder="Enter top speed" />
              </Form.Item>

              <Form.Item
                name="year"
                label="Year"
                rules={[<TextArea rows={2} placeholder="Enter Year" />]}
              >
                <Input placeholder="Enter Year" />
              </Form.Item>

              <Form.Item
                name="transmission"
                label="Transmission"
                rules={[<TextArea rows={2} placeholder="Enter Transmission" />]}
              >
                <Input placeholder="Enter Transmission" />
              </Form.Item>

              <Form.Item
                name="noOfSeat"
                label="No Of Seat"
                rules={[<TextArea rows={4} placeholder="Enter NoOfSeat" />]}
              >
                <Input placeholder="Enter NoOfSeat" />
              </Form.Item>

              <Form.Item
                name="otherSpec"
                label="Other Specifications"
                rules={[
                  <TextArea
                    rows={2}
                    placeholder="Enter Other Specifications"
                  />,
                ]}
              >
                <Input placeholder="Enter Other Specifications" />
              </Form.Item>

              {/* <Form.Item name="NoOfSeat" label="Number of Seats">
  <Input 
    placeholder="Enter number of seats" 
    onChange={(e) => {
      // Ensure only numbers are entered
      const value = e.target.value.replace(/[^0-9]/g, "");
      form.setFieldsValue({ NoOfSeat: value });
    }}
  />
</Form.Item> */}

              {/* <Form.Item name="OtherSpec" label="">
                <TextArea rows={2} placeholder="Enter other specifications" />
              </Form.Item> */}

              {/* <Form.Item
                name="daysUntilHardDelete"
                label="Days Until Hard Delete"
                rules={[
                  {
                    required: true,
                    message: "Please enter days until hard delete!",
                  },
                  {
                    type: "number",
                    min: 0,
                    message: "Must be a positive number!",
                  },
                ]}
              >
                <InputNumber 
                  placeholder="Enter days until hard delete"
                  style={{ width: '100%' }}
                />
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
  createCar: actionCreators.createCar,
  updateCar: actionCreators.updateCar,
  fetchCarBodyTypes: actionBodyTypeCreators.fetchCarBodyType,
  fetchCarBrand: actionBrandCreators.fetchCarBrand,
  fetchCarColor: actionColorCreators.fetchCarColor,
  fetchCarDriveType: actionDriveTypeCreators.fetchCarDriveType,
  fetchFuelType: actionFuelTypeCreators.fetchFuelType,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCar);
