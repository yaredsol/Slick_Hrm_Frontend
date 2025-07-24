import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col, InputNumber } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/carColorActions";
import { CARCOLOR } from "../../../state/actions/actionCarColor";

interface CarColorFormValues {
  id?: string;
  colorName: string;
  colorCode: string;
  daysUntilHardDelete: number;
}

interface CreateCarColorProps {
  viewMode: "new" | "edit";
  selectedCarColor?: CarColorFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createCarColor: (
    data: CARCOLOR,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCarColor: (
    id: string,
    data: Partial<CARCOLOR>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CarColorFormValues = {
  colorName: "",
  colorCode: "",
  daysUntilHardDelete: 45,
};

const CreateCarColor: React.FC<CreateCarColorProps> = ({
  viewMode = "new",
  selectedCarColor,
  closeedit,
  onSuccess,
  createCarColor,
  updateCarColor,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CarColorFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedCarColor) {
      initialValues.current = { ...selectedCarColor };
      form.setFieldsValue(selectedCarColor);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedCarColor]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: CarColorFormValues) => {
    try {
      const carColorData: CARCOLOR = {
        id: viewMode === "edit" && selectedCarColor?.id ? selectedCarColor.id : "",
        colorName: values.colorName,
        colorCode: values.colorCode,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createCarColor(
          carColorData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedCarColor?.id) {
        await updateCarColor(
          selectedCarColor.id,
          carColorData,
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
        title={viewMode === "new" ? "Create Car Color" : "Update Car Color"}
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
                name="colorName"
                label="Color Name"
                rules={[
                  { required: true, message: "Please input color name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter color name" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="colorCode"
                label="Color Code"
                rules={[
                  {
                    required: true,
                    message: "Please input color code!",
                  },
                  {
                    pattern: /^#[0-9A-Fa-f]{6}$/,
                    message: "Please enter a valid hex color code (e.g., #RRGGBB)",
                  },
                ]}
              >
                <Input placeholder="Enter hex color code (e.g., #FFFFFF)" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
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
                <InputNumber
                  style={{ width: '100%' }}
                  placeholder="Enter days until hard delete"
                />
              </Form.Item>
            </Col>

            <Col span={12} style={{ textAlign: 'right', marginTop: 24 }}>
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
  createCarColor: actionCreators.createCarColor,
  updateCarColor: actionCreators.updateCarColor,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCarColor);