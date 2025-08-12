import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/term&conditionAction";
import { TERM_AND_CONDITION } from "../../../state/actions/actionTerm&Condition";

interface TermAndConditionFormValues {
  id: string;
  termandConditionDescription: string;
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
  termandConditionDescription: "",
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
      const termAndConditionData: TERM_AND_CONDITION = {
        id: viewMode === "edit" && selectedTermAndCondition?.id ? selectedTermAndCondition.id : "",
        termandConditionDescription: values.termandConditionDescription,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createTermAndCondition(
          termAndConditionData,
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
          termAndConditionData,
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
        title={viewMode === "new" ? "Create Term & Condition" : "Update Term & Condition"}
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
            <Col span={24}>
              <Form.Item
                name="termandConditionDescription"
                label="Description"
                rules={[
                  { required: true, message: "Please enter termandConditionDescription!" },
                ]}
              >
                <Input.TextArea rows={2} placeholder="Enter termandConditionDescription" />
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
  createTermAndCondition: actionCreators.createTermAndCondition,
  updateTermAndCondition: actionCreators.updateTermAndCondition,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateTermAndCondition);