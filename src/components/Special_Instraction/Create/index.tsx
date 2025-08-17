import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/specialinstractionAction";
import { SPECIALINSTRUCTION } from "../../../state/actions/actionSpecialinstraction";

interface SpecialInstructionFormValues {
  id: string;
  specialInstructionDescription: string;
  daysUntilHardDelete: number;
}

interface CreateSpecialInstructionProps {
  viewMode: "new" | "edit";
  selectedSpecialInstruction?: SPECIALINSTRUCTION;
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
  id: "",
  specialInstructionDescription: "",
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
  const initialValues =
    useRef<SpecialInstructionFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedSpecialInstruction) {
      const editValues = {
        id: selectedSpecialInstruction.id,
        specialInstructionDescription:
          selectedSpecialInstruction.specialInstructionDescription,
        daysUntilHardDelete: selectedSpecialInstruction.daysUntilHardDelete,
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
  }, [form, viewMode, selectedSpecialInstruction]);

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

  const onFinish = async (values: SpecialInstructionFormValues) => {
    try {
      const specialInstructionData: SPECIALINSTRUCTION = {
        id: values.id,
        specialInstructionDescription: values.specialInstructionDescription,
        daysUntilHardDelete: values.daysUntilHardDelete,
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
      } else {
        await updateSpecialInstruction(
          values.id,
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
    if (viewMode === "edit" && selectedSpecialInstruction) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedSpecialInstruction.id,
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
          {/* Hidden ID field */}
          <Form.Item name="id" hidden>
            <Input type="hidden" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="specialInstructionDescription"
                label="Special Instruction Description"
                rules={[
                  {
                    required: true,
                    message: "Please input special instruction description!",
                  },
                  {
                    pattern: /^[a-zA-Z0-9\s%.,]*$/,
                    message: "Please use only letters and spaces!",
                  },
                  {
                    max: 500,
                    message: "Maximum 500 characters allowed!",
                  },
                ]}
              >
                <Input.TextArea
                  rows={4}
                  placeholder="Enter special instruction description"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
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
  createSpecialInstruction: actionCreators.createSpecialInstruction,
  updateSpecialInstruction: actionCreators.updateSpecialInstruction,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateSpecialInstruction);
