import React, { useEffect, useState } from "react";
import { Card, Form, Button, Row, Col, Select, DatePicker, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as actionTransportPerformaCreators from "../../../state/actionCreators/transportperformaAction";
import * as actionCarrierCreators from "../../../state/actionCreators/carrierActions";

const { Option } = Select;
interface TransportCarItem {
  carId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  carName?: string;
}
interface TRANSPORTPERFORMA {
  id: string;
  carrierIds?: string[];
  shipmentLoadingDate?: string;
  shipmentDocuments?: string[];
  // include all other fields here to avoid emptying them
  invoiceNo: string;
  customerId?: string;
  toCompanyIdId?: string;
  onBehalfcompanyId: string;
  companyAccountIds?: string[];
  cancellationPolicyIds?: string[];
  paymentMethodIds?: string[];
  specialInstructionIds?: string[];
  termAndConditionIds?: string[];
  transportCarItems: TransportCarItem[];
  checkedStatus?: boolean;
  authorizedStatus?: boolean;
  approvedStatus?: boolean;
  pickupAddress: string;
  deliveryAddress: string;
  requestedPickupDate?: string;
  deliveryDeadline?: string;
  paymentDue?: string;
  customerStatus?: string;
}

interface LoadingTransportProps {
  selectedTransportperforma: TRANSPORTPERFORMA;
  closeApproval: () => void;
  updateTransportPerforma: (
    id: string,
    data: Partial<TRANSPORTPERFORMA>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCarCarriers: (
    onSuccess: (data: { id: string; name: string }[]) => void,
    onError: (err: any) => void
  ) => void;
}

const LoadingTransport: React.FC<LoadingTransportProps> = ({
  selectedTransportperforma,
  updateTransportPerforma,
  closeApproval,
  fetchCarCarriers,
}) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<any[]>([]);
  const [carriers, setCarriers] = useState<{ id: string; name: string }[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    form.resetFields();
    setFileList([]);

    // Fetch available carriers
    fetchCarCarriers(
      (data) => setCarriers(data),
      (err) => console.error("Failed to fetch carriers", err)
    );
  }, [fetchCarCarriers, form]);

  const onFinish = async (values: any) => {
    const id = selectedTransportperforma.id;
    if (!id) return;

    try {
      // Merge existing data with new fields to avoid overwriting
      const updateData: Partial<TRANSPORTPERFORMA> = {
        ...selectedTransportperforma, // keep all existing fields
        carrierIds: values.carrierIds,
        shipmentLoadingDate: values.shipmentLoadingDate?.format("YYYY-MM-DD"),
        shipmentDocuments: fileList.map((f) => f.originFileObj?.name),
      };

      await updateTransportPerforma(
        id,
        updateData,
        () => {
          form.resetFields();
          setFileList([]);
          closeApproval();
          navigate("/transportPerforma");
        },
        (error) => {
          console.error("Error updating TransportPerforma:", error);
        }
      );
    } catch (error) {
      console.error("Unexpected error:", error);
    }
  };

  return (
    <div className="insidefrontcontainer">
      <Card title="Loading Transport">
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            carrierIds: selectedTransportperforma.carrierIds,
            shipmentLoadingDate: selectedTransportperforma.shipmentLoadingDate,
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="carrierIds"
                label="Select Carriers"
                rules={[
                  {
                    required: true,
                    message: "Please select at least one carrier!",
                  },
                ]}
              >
                <Select
                  mode="multiple"
                  placeholder="Select carriers"
                  allowClear
                >
                  {carriers.map((c) => (
                    <Option key={c.id} value={c.id}>
                      {c.name}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="shipmentLoadingDate"
                label="Shipment Loading Date"
                rules={[
                  {
                    required: true,
                    message: "Please select shipment loading date!",
                  },
                ]}
              >
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="shipmentDocuments" label="Shipment Documents">
            <Upload
              beforeUpload={() => false} // prevent auto upload
              fileList={fileList}
              onChange={({ fileList }) => setFileList(fileList)}
              multiple
            >
              <Button icon={<UploadOutlined />}>Upload PDF(s)</Button>
            </Upload>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
            <Button style={{ marginLeft: 10 }} onClick={closeApproval}>
              Cancel
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps, {
  updateTransportPerforma:
    actionTransportPerformaCreators.updateTransportPerforma,
  fetchCarCarriers: actionCarrierCreators.fetchCarCarriers,
})(LoadingTransport);
