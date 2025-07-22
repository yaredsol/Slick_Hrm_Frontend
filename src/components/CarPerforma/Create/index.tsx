import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/carperformaAction"; 
import { CARPERFORMA } from "../../../state/actions/actionCarPerforma"; 

interface CarPerformaFormValues {
  id?: string;
  carName: string;
  performanceDate: string; 
  carModel: string;
  score: number;
  remarks: string;
  daysUntilHardDelete: number;
}

interface CreateCarPerformaProps {
  viewMode: "new" | "edit";
  selectedCarPerforma?: CarPerformaFormValues;
  closeEdit: () => void;
  onSuccess?: () => void;
  createCarPerforma: (
    data: CARPERFORMA,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCarPerforma: (
    id: string,
    data: Partial<CARPERFORMA>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CarPerformaFormValues = {
  carName: "",
  performanceDate: "",
  carModel: "",
  score: 0,
  remarks: "",
  daysUntilHardDelete: 45,
};

const CreateCarPerforma: React.FC<CreateCarPerformaProps> = ({
  viewMode = "new",
  selectedCarPerforma,
  closeEdit,
  onSuccess,
  createCarPerforma,
  updateCarPerforma,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CarPerformaFormValues>(initialFieldValues);

  useEffect(() => {
    if (viewMode === "edit" && selectedCarPerforma) {
      initialValues.current = { ...selectedCarPerforma };
      form.setFieldsValue(selectedCarPerforma);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedCarPerforma]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: CarPerformaFormValues) => {
    try {
      const carData: CARPERFORMA = {
        id: viewMode === "edit" && selectedCarPerforma?.id ? selectedCarPerforma.id : "",
        carName: values.carName,
        performanceDate: values.performanceDate,
        carModel: values.carModel,
        score: values.score,
        remarks: values.remarks || "",
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createCarPerforma(
          carData,
          () => {
            if (onSuccess) onSuccess();
            closeEdit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedCarPerforma?.id) {
        await updateCarPerforma(
          selectedCarPerforma.id,
          carData,
          () => {
            if (onSuccess) onSuccess();
            closeEdit();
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
        title={viewMode === "new" ? "Create Car Performa" : "Update Car Performa"}
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={() => {
              closeEdit();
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
                rules={[{ required: true, message: "Please input car name!" }]}
              >
                <Input placeholder="Enter car name" />
              </Form.Item>

              <Form.Item
                name="performanceDate"
                label="Performance Date"
                rules={[
                  { required: true, message: "Please input performance date!" },
                  {
                    pattern: /^\d{4}-\d{2}-\d{2}$/,
                    message: "Date must be in YYYY-MM-DD format!",
                  },
                ]}
              >
                <Input placeholder="Enter performance date (YYYY-MM-DD)" />
              </Form.Item>

              <Form.Item
                name="carModel"
                label="Car Model"
                rules={[{ required: true, message: "Please input car model!" }]}
              >
                <Input placeholder="Enter car model" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="score"
                label="Score"
                rules={[
                  { required: true, message: "Please input score!" },
                  {
                    type: "number",
                    min: 0,
                    max: 100,
                    message: "Score must be between 0 and 100",
                  },
                ]}
              >
                <Input type="number" placeholder="Enter score" />
              </Form.Item>

              <Form.Item name="remarks" label="Remarks">
                <Input.TextArea rows={4} placeholder="Enter remarks" />
              </Form.Item>

              <Form.Item
                name="daysUntilHardDelete"
                label="Days Until Hard Delete"
                rules={[
                  { required: true, message: "Please enter days until hard delete!" },
                  {
                    type: "number",
                    min: 0,
                    message: "Must be a positive number!",
                  },
                ]}
              >
                <Input type="number" placeholder="Enter days until hard delete" />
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
  createCarPerforma: actionCreators.createCarPerforma,
  updateCarPerforma: actionCreators.updateCarPerforma,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCarPerforma);
