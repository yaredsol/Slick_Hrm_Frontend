import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/campusActions";
import { CAMPUS } from "../../../state/actions/actionCampus";

interface CampusFormValues {
  id?: string;
  campusName: string;
  description: string;
  campusCode: string;
  daysUntilHardDelete: number;
}

interface CreateCampusProps {
  viewMode: "new" | "edit";
  selectedCampus?: CampusFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createCampus: (
    data: CAMPUS,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCampus: (
    id: string,
    data: Partial<CAMPUS>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CampusFormValues = {
  campusName: "",
  description: "",
  campusCode: "",
  daysUntilHardDelete: 45,
};

const CreateCampus: React.FC<CreateCampusProps> = ({
  viewMode = "new",
  selectedCampus,
  closeedit,
  onSuccess,
  createCampus,
  updateCampus,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CampusFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedCampus) {
      initialValues.current = { ...selectedCampus };
      form.setFieldsValue(selectedCampus);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedCampus]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: CampusFormValues) => {
    try {
      const campusData: CAMPUS = {
        id: viewMode === "edit" && selectedCampus?.id ? selectedCampus.id : "",
        campusName: values.campusName,
        campusCode: values.campusCode,
        description: values.description || "",
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createCampus(
          campusData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedCampus?.id) {
        await updateCampus(
          selectedCampus.id,
          campusData,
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
    form.setFieldsValue(initialFieldValues); // Always reset to empty values
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Campus" : "Update Campus"}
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
                name="campusName"
                label="Campus Name"
                rules={[
                  { required: true, message: "Please input campus name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter campus name" />
              </Form.Item>
              <Form.Item
                name="campusCode"
                label="Campus Code"
                rules={[
                  {
                    required: true,
                    message: "Please input campus code!",
                  },
                  {
                    pattern: /^[A-Z0-9-_]*$/,
                    message:
                      "Please use capital letters, numbers, hyphens, or underscores only!",
                  },
                ]}
              >
                <Input placeholder="Enter campus code" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="description" label="Description">
                <Input.TextArea rows={4} placeholder="Enter description" />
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
  createCampus: actionCreators.createCampus,
  updateCampus: actionCreators.updateCampus,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCampus);
