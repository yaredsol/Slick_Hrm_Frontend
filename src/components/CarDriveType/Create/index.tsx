import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col, InputNumber } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/carDriveTypeActions";
import { CARDRIVETYPE } from "../../../state/actions/actionCarDriveType";

interface CarDriveTypeFormValues {
  id: string;
  driveTypeName: string;
  daysUntilHardDelete: number;
}

interface CreateCarDriveTypeProps {
  viewMode: "new" | "edit";
  selectedCarDriveType?: CarDriveTypeFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createCarDriveType: (
    data: CARDRIVETYPE,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCarDriveType: (
    id: string,
    data: Partial<CARDRIVETYPE>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CarDriveTypeFormValues = {
  id: "",
  driveTypeName: "",
  daysUntilHardDelete: 45,
};

const CreateCarDriveType: React.FC<CreateCarDriveTypeProps> = ({
  viewMode = "new",
  selectedCarDriveType,
  closeedit,
  onSuccess,
  createCarDriveType,
  updateCarDriveType,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CarDriveTypeFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedCarDriveType) {
      initialValues.current = { ...selectedCarDriveType };
      form.setFieldsValue(selectedCarDriveType);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedCarDriveType]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: CarDriveTypeFormValues) => {
    try {
      const carDriveTypeData: CARDRIVETYPE = {
        id: viewMode === "edit" && selectedCarDriveType?.id ? selectedCarDriveType.id : "",
        driveTypeName: values.driveTypeName,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createCarDriveType(
          carDriveTypeData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedCarDriveType?.id) {
        await updateCarDriveType(
          selectedCarDriveType.id,
          carDriveTypeData,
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
        title={viewMode === "new" ? "Create Car Drive Type" : "Update Car Drive Type"}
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
                name="driveTypeName"
                label="Drive Type Name"
                rules={[
                  { required: true, message: "Please input drive type name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter drive type name" />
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
  createCarDriveType: actionCreators.createCarDriveType,
  updateCarDriveType: actionCreators.updateCarDriveType,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCarDriveType);