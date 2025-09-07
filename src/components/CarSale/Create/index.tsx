// components/Carsale/CreateCarsale.tsx
import React, { useEffect, useState, useRef, useCallback } from "react";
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
import * as actionCreators from "../../../state/actionCreators/carsaleActions";
import { CAR_SALE } from "../../../state/actions/actionCarsale";
import * as actionCarCreators from "../../../state/actionCreators/carActions";

interface CarsaleFormValues {
  id?: string;
  carId: string;
  carName: string;
  unitPrice: number | null;
  motorNumber: string; 
  modelNumber: string;
  chancyNumber: string;
}

// interface CreateCarsaleProps {
//   viewMode: "new" | "edit";
//   selectedCarsale?: CarsaleFormValues;
//   closeedit: () => void;
//   onSuccess?: () => void;
//   createCarsale: (
//     data: CAR_SALE,
//     onSuccess: () => void,
//     onError: (error: any) => void
//   ) => Promise<void>;
//   updateCarsale: (
//     id: string,
//     data: Partial<CAR_SALE>,
//     onSuccess: () => void,
//     onError: (error: any) => void
//   ) => Promise<void>;
//   fetchCar: (
//     onSuccess: (data: any) => void,
//     onError: (error: any) => void
//   ) => Promise<void>;
//   fetchChassisByCarId: (
//     carId: string,
//     onSuccess: (data: any[]) => void,
//     onError: (error: any) => void
//   ) => Promise<void>;
// }

const initialFieldValues: CarsaleFormValues = {
  carId: "",
  carName: "",
  unitPrice: null,
  motorNumber: "",
  modelNumber: "",
  chancyNumber: "",
};

const CreateCarsale: React.FC<CreateCarsaleProps> = ({
  viewMode = "new",
  selectedCarsale,
  closeedit,
  onSuccess,
  createCarsale,
  updateCarsale,
  fetchCar,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CarsaleFormValues>(initialFieldValues);
  const [fetchCarOptions, setCarOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [fullCarList, setFullCarList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCarLabel, setSelectedCarLabel] = useState<string>("");

  const generateTempId = useCallback((): string => {
    return `temp-${Math.random().toString(36).substr(2, 9)}`;
  }, []);

  // Fetch cars
  useEffect(() => {
    setIsLoading(true);
    fetchCar(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((car: { id: string; carName: string }) => ({
              value: car.id,
              label: car.carName,
            }))
          : [];
        setCarOptions(options);
        setFullCarList(Array.isArray(data) ? data : []);
        setIsLoading(false);

        if (viewMode === "edit" && selectedCarsale?.carId) {
          const selectedOption = options.find(
            (option) => option.value === selectedCarsale.carId
          );
          if (selectedOption) {
            form.setFieldsValue({
              carId: selectedOption.value,
              carName: selectedOption.label,
              chancyNumber: selectedCarsale.chancyNumber,
            });
            setSelectedCarLabel(selectedOption.label);
          }
        }
      },
      (error) => {
        console.error("Error details:", error);
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch Cars",
          placement: "topRight",
          duration: 4.5,
        });
        setCarOptions([]);
        setIsLoading(false);
      }
    );
  }, [fetchCar, viewMode, selectedCarsale, form, api]);

  useEffect(() => {
    if (viewMode === "edit" && selectedCarsale) {
      const transformedCarsale: CarsaleFormValues = {
        id: selectedCarsale.id,
        carId: selectedCarsale.carId ?? "",
        carName: selectedCarsale.carName ?? "",
        unitPrice: selectedCarsale.unitPrice ?? null,
        motorNumber: selectedCarsale.motorNumber ?? "",
        modelNumber: selectedCarsale.modelNumber ?? "",
        chancyNumber: selectedCarsale.chancyNumber ?? "",
      };
      initialValues.current = transformedCarsale;
      form.setFieldsValue(transformedCarsale);
      setSelectedCarLabel(transformedCarsale.carName);
    } else {
      const newValues = { ...initialFieldValues, id: generateTempId() };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
      setSelectedCarLabel("");
    }
  }, [form, viewMode, selectedCarsale, generateTempId]);

  const handleError = useCallback((error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  }, [api]);

  const onFinish = async (values: CarsaleFormValues) => {
    try {
      const unitPriceValue = values.unitPrice ?? 0;
      const carsaleData: CAR_SALE = {
        id: viewMode === "edit" && selectedCarsale?.id ? selectedCarsale.id : generateTempId(),
        carId: values.carId,
        carName: values.carName,
        unitPrice: unitPriceValue,
        motorNumber: values.motorNumber,
        modelNumber: values.modelNumber,
        chancyNumber: values.chancyNumber,
      };

      if (viewMode === "new") {
        await createCarsale(carsaleData, () => {
          if (onSuccess) onSuccess();
          closeedit();
          form.resetFields();
          setSelectedCarLabel("");
        }, handleError);
      } else if (selectedCarsale?.id) {
        await updateCarsale(selectedCarsale.id, carsaleData, () => {
          if (onSuccess) onSuccess();
          closeedit();
          setSelectedCarLabel("");
        }, handleError);
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleReset = () => {
    if (viewMode === "edit" && selectedCarsale) {
      form.setFieldsValue({ ...initialValues.current });
      setSelectedCarLabel(initialValues.current.carName);
    } else {
      form.setFieldsValue({ ...initialFieldValues, id: generateTempId() });
      setSelectedCarLabel("");
    }
  };

  // Updated handleCarChange to populate only Chassis Number
  const handleCarChange = (value: string) => {
    const selectedCar = fullCarList.find(car => car.id === value);
    if (selectedCar) {
      form.setFieldsValue({
        carId: selectedCar.id,
        carName: selectedCar.carName,
        chancyNumber: selectedCar.chancyNumber, // auto-fill chassis number only
      });
      setSelectedCarLabel(selectedCar.carName);
    } else {
      form.setFieldsValue({ chancyNumber: "" });
      setSelectedCarLabel("");
    }
  };

  const handleClose = () => {
    closeedit();
    handleReset();
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Car Sale" : "Update Car Sale"}
        extra={<Button type="text" icon={<CloseCircleOutlined />} onClick={handleClose} />}
      >
        <Form form={form} layout="vertical" className="formcss" onFinish={onFinish}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="carId"
                label="Car"
                rules={[{ required: true, message: "Please select a Car!" }]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={fetchCarOptions}
                    onSelect={handleCarChange}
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
                    notFoundContent={isLoading ? "Loading..." : "No Car found"}
                  />
                </Spin>
              </Form.Item>

              <Form.Item
                name="unitPrice"
                label="Unit Price"
                rules={[
                  { required: true, message: "Please input unit price!" },
                  { type: 'number', min: 0, message: "Price must be a positive number!" },
                ]}
              >
                <InputNumber style={{ width: '100%' }} placeholder="Enter unit price" min={0} step={0.01} />
              </Form.Item>

              <Form.Item name="motorNumber" label="Motor Number" rules={[{ required: true, message: "Please input motor number!" }]}>
                <Input placeholder="Enter motor number" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="modelNumber" label="Model Number" rules={[{ required: true, message: "Please input model number!" }]}>
                <Input placeholder="Enter model number" />
              </Form.Item>

              <Form.Item name="chancyNumber" label="Chassis Number" rules={[{ required: true, message: "Please input chancy number!" }]}>
                <Input placeholder="Enter chancy number" />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
                  {viewMode === "new" ? "Submit" : "Update"}
                </Button>
                <Button htmlType="button" onClick={handleReset}>Reset</Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

// const mapStateToProps = (state: any) => ({});

// const mapActionsToProps = {
//   createCarsale: actionCreators.createCarsale,
//   updateCarsale: actionCreators.updateCarsale,
//   fetchCar: actionCarCreators.fetchCar,
//   fetchChassisByCarId: actionChassisCreators.fetchChassisByCarId,
// };

export default connect(mapStateToProps, mapActionsToProps)(CreateCarsale);
