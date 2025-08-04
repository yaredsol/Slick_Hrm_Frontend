import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col, Select, DatePicker } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/carperformaAction"; 
import { CARPERFORMA } from "../../../state/actions/actionCarPerforma";
import dayjs from "dayjs";

interface CarPerformaFormValues {
  id?: string;
  customerId: string;
  invoiceNumber: string;
  status: string;
  authorizedBy: string;
  approvedBy: string;
  checkedBy: string;
  daysUntilHardDelete: number;
}

interface CreateCarPerformaProps {
  viewMode: "new" | "edit";
  selectedCarPerforma?: CARPERFORMA;
  closeEdit: () => void;
  onSuccess?: () => void;
  createCarPerforma: (
    data: CARPERFORMA,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCarPerforma: (
    id: string,
    data: Partial<CARPERFORMA>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const statusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'completed', label: 'Completed' },
];

const initialFieldValues: CarPerformaFormValues = {
  customerId: "",
  invoiceNumber: "",
  status: "pending",
  authorizedBy: "",
  approvedBy: "",
  checkedBy: "",
  daysUntilHardDelete: 45,
};

const CreateCarPerforma: React.FC<CreateCarPerformaProps> = ({
  viewMode = "new",
  selectedCarPerforma,
  closeEdit,
  onSuccess,
  createCarPerforma,
  updateCarPerforma,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CarPerformaFormValues>(initialFieldValues);

  useEffect(() => {
    if (viewMode === "edit" && selectedCarPerforma) {
      const formattedValues = {
        ...selectedCarPerforma,
      };
      initialValues.current = formattedValues;
      form.setFieldsValue(formattedValues);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedCarPerforma]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: CarPerformaFormValues) => {
    try {
      const carData: CARPERFORMA = {
        id: viewMode === "edit" && selectedCarPerforma?.id ? selectedCarPerforma.id : "",
        customerId: values.customerId,
        invoiceNumber: values.invoiceNumber,
        status: values.status,
        authorizedBy: values.authorizedBy,
        approvedBy: values.approvedBy,
        checkedBy: values.checkedBy,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createCarPerforma(
          carData,
          () => {
            if (onSuccess) onSuccess();
            closeEdit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedCarPerforma?.id) {
        await updateCarPerforma(
          selectedCarPerforma.id,
          carData,
          () => {
            if (onSuccess) onSuccess();
            closeEdit();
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
        title={viewMode === "new" ? "Create Car Performa" : "Update Car Performa"}
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={() => {
              closeEdit();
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
                name="customerId"
                label="Customer ID"
                rules={[{ required: true, message: "Please input customer ID!" }]}
              >
                <Input placeholder="Enter customer ID" />
              </Form.Item>

              <Form.Item
                name="invoiceNumber"
                label="Invoice Number"
                rules={[{ required: true, message: "Please input invoice number!" }]}
              >
                <Input placeholder="Enter invoice number" />
              </Form.Item>

              <Form.Item
                name="status"
                label="Status"
                rules={[{ required: true, message: "Please select status!" }]}
              >
                <Select options={statusOptions} placeholder="Select status" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="authorizedBy"
                label="Authorized By"
                rules={[{ required: true, message: "Please input authorized by!" }]}
              >
                <Input placeholder="Enter authorized by" />
              </Form.Item>

              <Form.Item
                name="approvedBy"
                label="Approved By"
                rules={[{ required: true, message: "Please input approved by!" }]}
              >
                <Input placeholder="Enter approved by" />
              </Form.Item>

              <Form.Item
                name="checkedBy"
                label="Checked By"
                rules={[{ required: true, message: "Please input checked by!" }]}
              >
                <Input placeholder="Enter checked by" />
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
  createCarPerforma: actionCreators.createCarPerforma,
  updateCarPerforma: actionCreators.updateCarPerforma,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCarPerforma);