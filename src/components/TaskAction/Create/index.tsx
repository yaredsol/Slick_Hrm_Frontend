import React from "react";
import { Button, Card, Form, Input, notification } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import { TASKACTION } from "../../../state/actions/actionTaskAction";
import { taskActionActions } from "../../../state/actionCreators/taskactionActions";

interface CreateTaskActionProps {
  closeedit: () => void;
  onSuccess?: () => void;
  create: (
    data: TASKACTION,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const CreateTaskAction: React.FC<CreateTaskActionProps> = ({
  closeedit,
  onSuccess,
  create,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: { actionName: string; actionDesciption?: string }) => {
    try {
      const taskActionData: TASKACTION = {
        id: 0, // Temporary ID for creation (backend will assign real ID)
        actionName: values.actionName,
        actionDesciption: values.actionDesciption || "",
      };

      await create(
        taskActionData,
        () => {
          onSuccess?.();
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
    form.resetFields();
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title="Create Task Action"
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
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="actionName"
            label="Action Name"
            rules={[{ required: true, message: "Please input action name!" }]}
          >
            <Input placeholder="Enter action name" />
          </Form.Item>

          <Form.Item
            name="actionDesciption"
            label="Action Description"
          >
            <Input.TextArea rows={3} placeholder="Enter description (optional)" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
              Submit
            </Button>
            <Button htmlType="button" onClick={handleReset}>
              Reset
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

const mapStateToProps = () => ({});

const mapActionsToProps = {
  create: taskActionActions.create,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateTaskAction);