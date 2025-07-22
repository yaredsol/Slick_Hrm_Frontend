import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/specialinstractionAction";
import { SPECIALINSTRUCTION } from "../../../state/actions/actionSpecialinstraction";

interface SpecialInstructionFormValues {
  id?: string;
  instructionName: string;
  instructionDescription: string;
  companyName: string;
  daysUntilHardDelete: number;
}

interface CreateSpecialInstructionProps {
  viewMode: "new" | "edit";
  selectedSpecialInstruction?: SpecialInstructionFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createSpecialInstruction: (
    data: SPECIALINSTRUCTION,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateSpecialInstruction: (
    id: string,
    data: Partial<SPECIALINSTRUCTION>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: SpecialInstructionFormValues = {
  instructionName: "",
  instructionDescription: "",
  companyName: "",
  daysUntilHardDelete: 45,
};

const CreateSpecialInstruction: React.FC<CreateSpecialInstructionProps> = ({
  viewMode = "new",
  selectedSpecialInstruction,
  closeedit,
  onSuccess,
  createSpecialInstruction,
  updateSpecialInstruction,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<SpecialInstructionFormValues>(initialFieldValues);

  useEffect(() => {
    if (viewMode === "edit" && selectedSpecialInstruction) {
      initialValues.current = { ...selectedSpecialInstruction };
      form.setFieldsValue(selectedSpecialInstruction);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedSpecialInstruction]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: SpecialInstructionFormValues) => {
    try {
      const specialInstructionData: SPECIALINSTRUCTION = {
        id:
          viewMode === "edit" && selectedSpecialInstruction?.id
            ? selectedSpecialInstruction.id
            : "",
        instructionName: values.instructionName,
        instructionDescription: values.instructionDescription || "",
        companyName: values.companyName,
        daysUntilHardDelete: values.daysUntilHardDelete ?? 0,
      };

      if (viewMode === "new") {
        await createSpecialInstruction(
          specialInstructionData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedSpecialInstruction?.id) {
        await updateSpecialInstruction(
          selectedSpecialInstruction.id,
          specialInstructionData,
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
            ? "Create Special Instruction"
            : "Update Special Instruction"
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
                name="instructionName"
                label="Instruction Name"
                rules={[
                  { required: true, message: "Please input instruction name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter instruction name" />
              </Form.Item>

              <Form.Item
                name="companyName"
                label="Company Name"
                rules={[{ required: true, message: "Please input company name!" }]}
              >
                <Input placeholder="Enter company name" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="instructionDescription"
                label="Instruction Description"
              >
                <Input.TextArea rows={4} placeholder="Enter description" />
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
                <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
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
  createSpecialInstruction: actionCreators.createSpecialInstruction,
  updateSpecialInstruction: actionCreators.updateSpecialInstruction,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateSpecialInstruction);
