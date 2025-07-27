import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/supplierTypeActions";
import { SUPPLIERTYPE } from "../../../state/actions/actionSupplierType";

interface SupplierTypeFormValues {
  id?: string;
  typeName: string;
  daysUntilHardDelete: number;
}

interface CreateSupplierTypeProps {
  viewMode: "new" | "edit";
  selectedSupplierType?: SupplierTypeFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createSupplierType: (
    data: SUPPLIERTYPE,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateSupplierType: (
    id: string,
    data: Partial<SUPPLIERTYPE>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: SupplierTypeFormValues = {
  typeName: "",
  daysUntilHardDelete: 45,
};

const CreateSupplierType: React.FC<CreateSupplierTypeProps> = ({
  viewMode = "new",
  selectedSupplierType,
  closeedit,
  onSuccess,
  createSupplierType,
  updateSupplierType,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<SupplierTypeFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedSupplierType) {
      initialValues.current = { ...selectedSupplierType };
      form.setFieldsValue(selectedSupplierType);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedSupplierType]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: SupplierTypeFormValues) => {
    try {
      const supplierTypeData: SUPPLIERTYPE = {
        id:
          viewMode === "edit" && selectedSupplierType?.id
            ? selectedSupplierType.id
            : "",
        typeName: values.typeName,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createSupplierType(
          supplierTypeData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedSupplierType?.id) {
        await updateSupplierType(
          selectedSupplierType.id,
          supplierTypeData,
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
        title={
          viewMode === "new" ? "Create SupplierType" : "Update SupplierType"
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
                name="typeName"
                label="Supplier Type Name"
                rules={[
                  {
                    required: true,
                    message: "Please input Supplier Type name!",
                  },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter Supplier Type name" />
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
  createSupplierType: actionCreators.createSupplierType,
  updateSupplierType: actionCreators.updateSupplierType,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateSupplierType);
