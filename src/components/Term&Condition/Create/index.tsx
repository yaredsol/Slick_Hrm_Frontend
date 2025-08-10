import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import { TERM_AND_CONDITION } from "../../../state/actions/actionTerm&Condition";
import * as termAndConditionActions from "../../../state/actionCreators/term&conditionAction";

interface TermAndConditionFormValues {
  id: string;
  description: string;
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
  id: "",
  description: "",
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

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedTermAndCondition) {
      const editValues = {
        id: selectedTermAndCondition?.id,
        description: selectedTermAndCondition.description,
        daysUntilHardDelete: selectedTermAndCondition.daysUntilHardDelete,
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
  }, [form, viewMode, selectedTermAndCondition]);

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

  const onFinish = async (values: TermAndConditionFormValues) => {
    try {
      const termAndConditionData: TERM_AND_CONDITION = {
        id: values.id,
        description: values.description,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createTermAndCondition(termAndConditionData, () => {
          onSuccess?.();
          closeedit();
          form.resetFields();
        }, handleError);
      } else {
        await updateTermAndCondition(
          values.id,
          termAndConditionData,
          () => {
            onSuccess?.();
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
    if (viewMode === "edit" && selectedTermAndCondition) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedTermAndCondition.id,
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
        title={
          viewMode === "new" ? "Create Term & Condition" : "Update Term & Condition"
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
          initialValues={initialValues.current}
        >
          {/* Hidden ID field - required but not visible to users */}
          <Form.Item name="id" hidden>
            <Input type="hidden" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="description"
                label="Description"
                rules={[{ required: true, message: "Please enter description!" }]}
              >
                <Input.TextArea rows={4} placeholder="Enter description" />
              </Form.Item>
            </Col>
            <Col span={12}>
            </Col>
            <Col span={24}>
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

const mapDispatchToProps = {
  createTermAndCondition: termAndConditionActions.createTermAndCondition,
  updateTermAndCondition: termAndConditionActions.updateTermAndCondition,
};

export default connect(mapStateToProps, mapDispatchToProps)(CreateTermAndCondition);