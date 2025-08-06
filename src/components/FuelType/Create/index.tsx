import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/fuelTypeActions";
import { FUELTYPE } from "../../../state/actions/actionFuelType";

interface FuelTypeFormValues {
  id: string;
  name: string;
  daysUntilHardDelete: number;
}

interface CreateFuelTypeProps {
  viewMode: "new" | "edit";
  selectedFuelType?: FUELTYPE;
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
  id: "",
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
      const editValues = {
        id: selectedFuelType.id,
        name: selectedFuelType.name,
        daysUntilHardDelete: selectedFuelType.daysUntilHardDelete,
      };
      initialValues.current = editValues;
      form.setFieldsValue(editValues);
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(newValues);
    }
  }, [form, viewMode, selectedFuelType]);

  // Helper function to generate temporary ID for new records
  const generateTempId = (): string => {
    return `temp-${Math.random().toString(36).substr(2, 9)}`;
  };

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
        id: values.id,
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
      } else {
        await updateFuelType(
          values.id,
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
    if (viewMode === "edit" && selectedFuelType) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedFuelType.id,
      });
    } else {
      form.setFieldsValue({
        ...initialFieldValues,
        id: generateTempId(),
      });
    }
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
          {/* Hidden ID field */}
          <Form.Item name="id" hidden>
            <Input type="hidden" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="name"
                label="Fuel Type Name"
                rules={[
                  { required: true, message: "Please input fuel type name!" },
                  {
                    pattern: /^[a-zA-Z\s-]*$/,
                    message: "Only letters, spaces and hyphens allowed!",
                  },
                  {
                    max: 50,
                    message: "Maximum 50 characters allowed!",
                  },
                ]}
              >
                <Input placeholder="e.g., Premium Gasoline, Diesel-Electric" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{ marginRight: 8 }}
                >
                  {viewMode === "new" ? "Create" : "Update"}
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