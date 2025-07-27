import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col, InputNumber } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/carBodyTypeActions";
import { CARBODYTYPE } from "../../../state/actions/actionCarBodyType";

interface CarBodyTypeFormValues {
  id: string;
  carBodyTypeName: string;
  daysUntilHardDelete: number;
}

interface CreateCarBodyTypeProps {
  viewMode: "new" | "edit";
  selectedCarBodyType?: CarBodyTypeFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createCarBodyType: (
    data: CARBODYTYPE,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCarBodyType: (
    id: string,
    data: Partial<CARBODYTYPE>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CarBodyTypeFormValues = {
  id: "",
  carBodyTypeName: "",
  daysUntilHardDelete: 45,
};

const CreateCarBodyType: React.FC<CreateCarBodyTypeProps> = ({
  viewMode = "new",
  selectedCarBodyType,
  closeedit,
  onSuccess,
  createCarBodyType,
  updateCarBodyType,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CarBodyTypeFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedCarBodyType) {
      initialValues.current = { ...selectedCarBodyType };
      form.setFieldsValue(selectedCarBodyType);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedCarBodyType]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: CarBodyTypeFormValues) => {
    try {
      const carBodyTypeData: CARBODYTYPE = {
        id: viewMode === "edit" && selectedCarBodyType?.id ? selectedCarBodyType.id : "",
        carBodyTypeName: values.carBodyTypeName,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createCarBodyType(
          carBodyTypeData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedCarBodyType?.id) {
        await updateCarBodyType(
          selectedCarBodyType.id,
          carBodyTypeData,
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
        title={viewMode === "new" ? "Create Car Body Type" : "Update Car Body Type"}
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
                name="carBodyTypeName"
                label="Car Body Type Name"
                rules={[
                  { required: true, message: "Please input car body type name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter car body type name" />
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
                <InputNumber
                  style={{ width: '100%' }}
                  placeholder="Enter days until hard delete"
                />
              </Form.Item>
            </Col>

            <Col span={24} style={{ textAlign: 'right', marginTop: 16 }}>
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
  createCarBodyType: actionCreators.createCarBodyType,
  updateCarBodyType: actionCreators.updateCarBodyType,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCarBodyType);