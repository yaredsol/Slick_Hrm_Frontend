import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/carActions";
import { CAR } from "../../../state/actions/actionCar";

const { TextArea } = Input;

interface CarFormValues {
  id?: string;
  carName: string;
  carShortName: string;
  carBodyTypeId: string;
  carBrandId: string;
  carColorId: string;
  carDriveTypeId: string;
  fuelTypeId: string;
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

interface CreateCarProps {
  viewMode: "new" | "edit";
  selectedCar?: CarFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createCar: (
    data: CAR,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCar: (
    id: string,
    data: Partial<CAR>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CarFormValues = {
  carName: "",
  carShortName: "",
  carBodyTypeId: "",
  carBrandId: "",
  carColorId: "",
  carDriveTypeId: "",
  fuelTypeId: "",
  daysUntilHardDelete: 45,
};

const CreateCar: React.FC<CreateCarProps> = ({
  viewMode = "new",
  selectedCar,
  closeedit,
  onSuccess,
  createCar,
  updateCar,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CarFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedCar) {
      initialValues.current = { ...selectedCar };
      form.setFieldsValue(selectedCar);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedCar]);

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
        carBodyTypeId: values.carBodyTypeId,
        carBrandId: values.carBrandId,
        carColorId: values.carColorId,
        carDriveTypeId: values.carDriveTypeId,
        fuelTypeId: values.fuelTypeId,
        engineDescription: values.engineDescription,
        batteryCapacity: values.batteryCapacity,
        batteryFuelRange: values.batteryFuelRange,
        topSpeed: values.topSpeed,
        year: values.year,
        transmission: values.transmission,
        noOfSeat: values.noOfSeat,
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
                    message: "Please use only letters, numbers, spaces and hyphens!",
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
                    max: 10,
                    message: "Short name must be 10 characters or less!",
                  },
                ]}
              >
                <Input placeholder="Enter short name" />
              </Form.Item>

              <Form.Item
                name="carBodyTypeId"
                label="Body Type ID"
                rules={[{ required: true, message: "Please input body type ID!" }]}
              >
                <Input placeholder="Enter body type ID" />
              </Form.Item>

              <Form.Item
                name="carBrandId"
                label="Brand ID"
                rules={[{ required: true, message: "Please input brand ID!" }]}
              >
                <Input placeholder="Enter brand ID" />
              </Form.Item>

              <Form.Item
                name="carColorId"
                label="Color ID"
                rules={[{ required: true, message: "Please input color ID!" }]}
              >
                <Input placeholder="Enter color ID" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="carDriveTypeId"
                label="Drive Type ID"
                rules={[{ required: true, message: "Please input drive type ID!" }]}
              >
                <Input placeholder="Enter drive type ID" />
              </Form.Item>

              <Form.Item
                name="fuelTypeId"
                label="Fuel Type ID"
                rules={[{ required: true, message: "Please input fuel type ID!" }]}
              >
                <Input placeholder="Enter fuel type ID" />
              </Form.Item>

              <Form.Item name="engineDescription" label="Engine Description">
                <TextArea rows={2} placeholder="Enter engine description" />
              </Form.Item>

              <Form.Item name="batteryCapacity" label="Battery Capacity">
                <Input placeholder="Enter battery capacity" />
              </Form.Item>

              <Form.Item name="batteryFuelRange" label="Battery Fuel Range">
                <Input placeholder="Enter fuel range" />
              </Form.Item>

              <Form.Item name="topSpeed" label="Top Speed">
                <Input placeholder="Enter top speed" />
              </Form.Item>

              <Form.Item name="year" label="Year">
                <Input placeholder="Enter year" />
              </Form.Item>

              <Form.Item name="transmission" label="Transmission">
                <Input placeholder="Enter transmission type" />
              </Form.Item>

              <Form.Item name="noOfSeat" label="Number of Seats">
                <Input type="number" placeholder="Enter number of seats" />
              </Form.Item>

              <Form.Item name="otherSpec" label="Other Specifications">
                <TextArea rows={2} placeholder="Enter other specifications" />
              </Form.Item>

              <Form.Item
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
                <Input
                  type="number"
                  placeholder="Enter days until hard delete"
                />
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
  createCar: actionCreators.createCar,
  updateCar: actionCreators.updateCar,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCar);