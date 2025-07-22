import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/controlleractionActions";
import { CONTROLLERACTION } from "../../../state/actions/actionControllerAction";

interface ControllerActionFormValues {
    id?: string;
  contolleractionName: string;
  contolleractionAddress: string;
  contolleractioncompanyName: string;
  daysUntilHardDelete: number;
}

interface CreateControllerActionProps {
  closeedit: () => void;
  onSuccess?: () => void;
  createControllerAction: (
    data: CONTROLLERACTION,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: ControllerActionFormValues = {
  contolleractionName: "",
  contolleractionAddress: "",
  contolleractioncompanyName: "",
  daysUntilHardDelete: 45,
};

const CreateControllerAction: React.FC<CreateControllerActionProps> = ({
  closeedit,
  onSuccess,
  createControllerAction,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<ControllerActionFormValues>(initialFieldValues);

  useEffect(() => {
    form.setFieldsValue(initialFieldValues);
  }, [form]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: ControllerActionFormValues) => {
    try {
      const controllerActionData: CONTROLLERACTION = {
        id: "",
        contolleractionName: values.contolleractionName,
        contolleractionAddress: values.contolleractionAddress,
        contolleractioncompanyName: values.contolleractioncompanyName,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      await createControllerAction(
        controllerActionData,
        () => {
          if (onSuccess) onSuccess();
          closeedit();
          form.resetFields();
        },
        handleError
      );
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
        title="Create Controller Action"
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
          initialValues={initialFieldValues}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="contolleractionName"
                label="Controller Action Name"
                rules={[
                  { required: true, message: "Please input controller action name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter controller action name" />
              </Form.Item>
              
              <Form.Item
                name="contolleractionAddress"
                label="Controller Action Address"
                rules={[
                  { required: true, message: "Please input controller action address!" },
                ]}
              >
                <Input placeholder="Enter controller action address" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="contolleractioncompanyName"
                label="Company Name"
                rules={[
                  { required: true, message: "Please input company name!" },
                ]}
              >
                <Input placeholder="Enter company name" />
              </Form.Item>

              <Form.Item
                name="daysUntilHardDelete"
                label="Days Until Hard Delete"
                rules={[
                  { required: true, message: "Please enter days until hard delete!" },
                  {
                    type: "number",
                    min: 0,
                    message: "Must be a positive number!"
                  }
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
                  Submit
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
  createControllerAction: actionCreators.createControllerAction,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateControllerAction);