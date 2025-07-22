import React, { useEffect, useRef } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  notification,
  Row,
  Col,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/term&conditionAction";
import { TERM_AND_CONDITION } from "../../../state/actions/actionTerm&Condition";

interface TermAndConditionFormValues {
  id?: string;
  termName: string;
  description: string;
  createdBy: string;
  daysUntilHardDelete: number;
}

interface CreateTermAndConditionProps {
  viewMode: "new" | "edit";
  selectedTermAndCondition?: TermAndConditionFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createTermAndCondition: (
    data: TERM_AND_CONDITION,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateTermAndCondition: (
    id: string,
    data: Partial<TERM_AND_CONDITION>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: TermAndConditionFormValues = {
  termName: "",
  description: "",
  createdBy: "",
  daysUntilHardDelete: 45,
};

const CreateTermAndCondition: React.FC<CreateTermAndConditionProps> = ({
  viewMode = "new",
  selectedTermAndCondition,
  closeedit,
  onSuccess,
  createTermAndCondition,
  updateTermAndCondition,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<TermAndConditionFormValues>(initialFieldValues);

  useEffect(() => {
    if (viewMode === "edit" && selectedTermAndCondition) {
      initialValues.current = { ...selectedTermAndCondition };
      form.setFieldsValue(selectedTermAndCondition);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedTermAndCondition]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: TermAndConditionFormValues) => {
    try {
      const data: TERM_AND_CONDITION = {
        id:
          viewMode === "edit" && selectedTermAndCondition?.id
            ? selectedTermAndCondition.id
            : "",
        termName: values.termName,
        description: values.description || "",
        createdBy: values.createdBy,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createTermAndCondition(
          data,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedTermAndCondition?.id) {
        await updateTermAndCondition(
          selectedTermAndCondition.id,
          data,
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
        title={
          viewMode === "new"
            ? "Create Term and Condition"
            : "Update Term and Condition"
        }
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
                name="termName"
                label="Term Name"
                rules={[
                  { required: true, message: "Please input term name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter term name" />
              </Form.Item>

              <Form.Item
                name="createdBy"
                label="Created By"
                rules={[
                  { required: true, message: "Please input creator name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter creator name" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="description" label="Description">
                <Input.TextArea
                  rows={4}
                  placeholder="Enter description"
                />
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
  createTermAndCondition: actionCreators.createTermAndCondition,
  updateTermAndCondition: actionCreators.updateTermAndCondition,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateTermAndCondition);
