import React, { useEffect, useState } from "react";
import { Card, Form, Button, Row, Col, InputNumber, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as actionTransportPerformaCreators from "../../../state/actionCreators/transportperformaAction";
import { fileUrl } from "../../../AppURI"; // for download link if needed

interface TransportCarItem {
  carId: string;
  quantity: number;
  deliveredQuantity?: number;
  unitPrice: number;
  totalPrice: number;
  carName?: string;
}

interface TRANSPORTPERFORMA {
  id: string;
  transportCarItems: TransportCarItem[];
  deliveryOrderDocuments?: string[];
  // Include all other fields to prevent overwriting
  invoiceNo: string;
  customerId?: string;
  toCompanyIdId?: string;
  onBehalfcompanyId: string;
  companyAccountIds?: string[];
  cancellationPolicyIds?: string[];
  paymentMethodIds?: string[];
  specialInstructionIds?: string[];
  termAndConditionIds?: string[];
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

interface DeliveryOrderProps {
  selectedTransportperforma: TRANSPORTPERFORMA;
  closeApproval: () => void;
  updateTransportPerforma: (
    id: string,
    data: Partial<TRANSPORTPERFORMA>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const DeliveryOrderTransport: React.FC<DeliveryOrderProps> = ({
  selectedTransportperforma,
  updateTransportPerforma,
  closeApproval,
}) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    form.resetFields();
    setFileList([]);
  }, [selectedTransportperforma]);

  const onFinish = async (values: any) => {
    const id = selectedTransportperforma.id;
    if (!id) return;

    try {
      // Update only delivery-specific fields, keep everything else intact
      const updateData: Partial<TRANSPORTPERFORMA> = {
        ...selectedTransportperforma,
        transportCarItems: selectedTransportperforma.transportCarItems.map(
          (item) => ({
            ...item,
            deliveredQuantity: values[`deliveredQuantity_${item.carId}`],
          })
        ),
        deliveryOrderDocuments: fileList.map((f) => f.originFileObj?.name),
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
      <Card title="Delivery Order">
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Row gutter={16}>
            {selectedTransportperforma.transportCarItems.map((item) => (
              <Col span={8} key={item.carId}>
                <Form.Item
                  name={`deliveredQuantity_${item.carId}`}
                  label={`${item.carName || "Car"} Delivered Quantity`}
                  initialValue={item.deliveredQuantity || 0}
                  rules={[
                    {
                      required: true,
                      message: "Please input delivered quantity!",
                    },
                  ]}
                >
                  <InputNumber
                    min={0}
                    max={item.quantity}
                    style={{ width: "100%" }}
                  />
                </Form.Item>
              </Col>
            ))}
          </Row>

          <Form.Item
            name="deliveryOrderDocuments"
            label="Delivery Order Documents"
          >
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
})(DeliveryOrderTransport);
