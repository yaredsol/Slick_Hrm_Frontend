import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/fuelTypeActions";
import { FUELTYPE } from "../../../state/actions/actionFuelType";

interface FuelTypeFormValues {
  id?: string;
  name: string;
  daysUntilHardDelete: number;
}

interface CreateFuelTypeProps {
  viewMode: "new" | "edit";
  selectedFuelType?: FuelTypeFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createFuelType: (
    data: FUELTYPE,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateFuelType: (
    id: string,
    data: Partial<FUELTYPE>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: FuelTypeFormValues = {
  name: "",
  daysUntilHardDelete: 45,
};

const CreateFuelType: React.FC<CreateFuelTypeProps> = ({
  viewMode = "new",
  selectedFuelType,
  closeedit,
  onSuccess,
  createFuelType,
  updateFuelType,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<FuelTypeFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedFuelType) {
      initialValues.current = { ...selectedFuelType };
      form.setFieldsValue(selectedFuelType);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedFuelType]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: FuelTypeFormValues) => {
    try {
      const fuelTypeData: FUELTYPE = {
        id: viewMode === "edit" && selectedFuelType?.id ? selectedFuelType.id : "",
        name: values.name,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createFuelType(
          fuelTypeData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedFuelType?.id) {
        await updateFuelType(
          selectedFuelType.id,
          fuelTypeData,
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
        title={viewMode === "new" ? "Create Fuel Type" : "Update Fuel Type"}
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
                name="name"
                label="Fuel Type Name"
                rules={[
                  { required: true, message: "Please input fuel type name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter fuel type name" />
              </Form.Item>
            </Col>

            <Col span={12}>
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
  createFuelType: actionCreators.createFuelType,
  updateFuelType: actionCreators.updateFuelType,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateFuelType);