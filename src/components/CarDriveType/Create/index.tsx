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
  selectedCarDriveType?: CARDRIVETYPE;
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
      const editValues = {
        id: selectedCarDriveType.id,
        driveTypeName: selectedCarDriveType.driveTypeName,
        daysUntilHardDelete: selectedCarDriveType.daysUntilHardDelete,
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
  }, [form, viewMode, selectedCarDriveType]);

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

  const onFinish = async (values: CarDriveTypeFormValues) => {
    try {
      const carDriveTypeData: CARDRIVETYPE = {
        id: values.id,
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
      } else {
        await updateCarDriveType(
          values.id,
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
    if (viewMode === "edit" && selectedCarDriveType) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedCarDriveType.id,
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
          initialValues={initialValues.current}
        >
          {/* Hidden ID field */}
          <Form.Item name="id" hidden>
            <Input type="hidden" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="driveTypeName"
                label="Drive Type Name"
                rules={[
                  { required: true, message: "Please input drive type name!" },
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
                <Input placeholder="e.g., Front-Wheel Drive, All-Wheel Drive" />
              </Form.Item>
            </Col>
            <Col span={24} style={{ textAlign: 'right', marginTop: 16 }}>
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
  createCarDriveType: actionCreators.createCarDriveType,
  updateCarDriveType: actionCreators.updateCarDriveType,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCarDriveType);