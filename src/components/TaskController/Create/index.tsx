import React from "react";
import { Button, Card, Form, Input, notification } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import { TASKCONTROLLER } from "../../../state/actions/actionTaskController";
import { taskControllerActions } from "../../../state/actionCreators/taskcontrollerActions";

interface CreateTaskControllerProps {
  closeedit: () => void;
  onSuccess?: () => void;
  create: (
    data: TASKCONTROLLER,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const CreateTaskController: React.FC<CreateTaskControllerProps> = ({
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

  const onFinish = async (values: { 
    taskcontrollerName: string;
    taskcontrollerAddress: string;
    taskcontrollercompanyName: string;
    daysUntilHardDelete: number;
  }) => {
    try {
      const taskControllerData: TASKCONTROLLER = {
        id: "", // Temporary empty ID for creation (backend will assign real ID)
        taskcontrollerName: values.taskcontrollerName,
        taskcontrollerAddress: values.taskcontrollerAddress,
        taskcontrollercompanyName: values.taskcontrollercompanyName,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      await create(
        taskControllerData,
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
        title="Create Task Controller"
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
            name="taskcontrollerName"
            label="Controller Name"
            rules={[{ required: true, message: "Please input controller name!" }]}
          >
            <Input placeholder="Enter controller name" />
          </Form.Item>

          <Form.Item
            name="taskcontrollerAddress"
            label="Controller Address"
            rules={[{ required: true, message: "Please input controller address!" }]}
          >
            <Input placeholder="Enter controller address" />
          </Form.Item>

          <Form.Item
            name="taskcontrollercompanyName"
            label="Company Name"
            rules={[{ required: true, message: "Please input company name!" }]}
          >
            <Input placeholder="Enter company name" />
          </Form.Item>

          <Form.Item
            name="daysUntilHardDelete"
            label="Days Until Hard Delete"
            rules={[{ required: true, message: "Please input days until hard delete!" }]}
          >
            <Input type="number" placeholder="Enter days until hard delete" />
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
  create: taskControllerActions.create,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateTaskController);