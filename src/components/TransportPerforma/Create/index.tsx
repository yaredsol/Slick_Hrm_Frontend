import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/transportperformaAction";
import { TRANSPORT_PERFORMA } from "../../../state/actions/actionTransportPerforma";

interface TransportPerformaFormValues {
  id?: string;
  transportPerformaNo: string;
  transportDate: string;
  vehiclePlateNo: string;
  driverName: string;
  performedBy: string;
  daysUntilHardDelete: number;
}

interface CreateTransportPerformaProps {
  viewMode: "new" | "edit";
  selectedTransportPerforma?: TransportPerformaFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createTransportPerforma: (
    data: TRANSPORT_PERFORMA,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateTransportPerforma: (
    id: string,
    data: Partial<TRANSPORT_PERFORMA>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: TransportPerformaFormValues = {
  transportPerformaNo: "",
  transportDate: "",
  vehiclePlateNo: "",
  driverName: "",
  performedBy: "",
  daysUntilHardDelete: 45,
};

const CreateTransportPerforma: React.FC<CreateTransportPerformaProps> = ({
  viewMode = "new",
  selectedTransportPerforma,
  closeedit,
  onSuccess,
  createTransportPerforma,
  updateTransportPerforma,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<TransportPerformaFormValues>(initialFieldValues);

  useEffect(() => {
    if (viewMode === "edit" && selectedTransportPerforma) {
      initialValues.current = { ...selectedTransportPerforma };
      form.setFieldsValue(selectedTransportPerforma);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedTransportPerforma]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: TransportPerformaFormValues) => {
    try {
      const data: TRANSPORT_PERFORMA = {
        id:
          viewMode === "edit" && selectedTransportPerforma?.id
            ? selectedTransportPerforma.id
            : "",
        transportPerformaNo: values.transportPerformaNo,
        transportDate: values.transportDate,
        vehiclePlateNo: values.vehiclePlateNo,
        driverName: values.driverName,
        performedBy: values.performedBy,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createTransportPerforma(
          data,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedTransportPerforma?.id) {
        await updateTransportPerforma(
          selectedTransportPerforma.id,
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
            ? "Create Transport Performa"
            : "Update Transport Performa"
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
                name="transportPerformaNo"
                label="Performa No"
                rules={[
                  { required: true, message: "Please enter performa number!" },
                ]}
              >
                <Input placeholder="Enter Performa No" />
              </Form.Item>
              <Form.Item
                name="transportDate"
                label="Transport Date"
                rules={[
                  { required: true, message: "Please enter transport date!" },
                ]}
              >
                <Input placeholder="YYYY-MM-DD" />
              </Form.Item>
              <Form.Item
                name="vehiclePlateNo"
                label="Vehicle Plate No"
                rules={[
                  { required: true, message: "Please enter vehicle plate no!" },
                ]}
              >
                <Input placeholder="Enter Vehicle Plate No" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="driverName"
                label="Driver Name"
                rules={[
                  {
                    required: true,
                    message: "Please enter driver name!",
                  },
                  {
                    pattern: /^[a-zA-Z\s]+$/,
                    message: "Only letters and spaces allowed!",
                  },
                ]}
              >
                <Input placeholder="Enter Driver Name" />
              </Form.Item>
              <Form.Item
                name="performedBy"
                label="Performed By"
                rules={[
                  {
                    required: true,
                    message: "Please enter performed by!",
                  },
                ]}
              >
                <Input placeholder="Enter name of person performing" />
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
  createTransportPerforma: actionCreators.createTransportPerforma,
  updateTransportPerforma: actionCreators.updateTransportPerforma,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateTransportPerforma);
