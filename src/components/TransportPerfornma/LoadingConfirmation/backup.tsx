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
  shipmentDocument?: File | string;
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
  approvalDocument?: File | string;
}

interface LoadingTransportProps {
  selectedTransportperforma: TRANSPORTPERFORMA;
  closeLoading: () => void;
  updateTransportPerforma: (
    id: string,
    data: Partial<TRANSPORTPERFORMA>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCarCarriers: (
    onSuccess: (data: { id: string; plateNumber: string }[]) => void,
    onError: (err: any) => void
  ) => void;
}

const LoadingTransport: React.FC<LoadingTransportProps> = ({
  selectedTransportperforma,
  updateTransportPerforma,
  closeLoading,
  fetchCarCarriers,
}) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<any[]>([]);
  const [carriers, setCarriers] = useState<
    { id: string; plateNumber: string }[]
  >([]);
  const navigate = useNavigate();

  const isCarrierEditable = !selectedTransportperforma.carrierIds?.length;
  const isDateEditable = !selectedTransportperforma.shipmentLoadingDate;
  const isDocumentEditable = !selectedTransportperforma.shipmentDocument;

  useEffect(() => {
    if (isCarrierEditable || isDateEditable || isDocumentEditable) {
      form.resetFields();
      setFileList([]);
      fetchCarCarriers(
        (data) => setCarriers(data),
        (err) => console.error("Failed to fetch carriers", err)
      );
    }
  }, [
    fetchCarCarriers,
    form,
    isCarrierEditable,
    isDateEditable,
    isDocumentEditable,
  ]);

  const onFinish = async (values: any) => {
    if (!selectedTransportperforma.id) return;

    const updateData: Partial<TRANSPORTPERFORMA> = {
      ...selectedTransportperforma,
      carrierIds: values.carrierIds || selectedTransportperforma.carrierIds,
      shipmentLoadingDate: values.shipmentLoadingDate
        ? values.shipmentLoadingDate.format("YYYY-MM-DD")
        : selectedTransportperforma.shipmentLoadingDate,
    };

    if (fileList.length > 0 && fileList[0].originFileObj) {
      updateData.shipmentDocument = fileList[0].originFileObj as File;
    }

    await updateTransportPerforma(
      selectedTransportperforma.id,
      updateData,
      () => {
        form.resetFields();
        setFileList([]);
        closeLoading();
        navigate("/transportPerforma");
      },
      (error) => console.error("Error updating TransportPerforma:", error)
    );
  };

  return (
    <div className="insidefrontcontainer">
      <Card title="Loading Transport">
        {isCarrierEditable || isDateEditable || isDocumentEditable ? (
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            initialValues={{
              carrierIds: selectedTransportperforma.carrierIds,
              shipmentLoadingDate:
                selectedTransportperforma.shipmentLoadingDate,
            }}
          >
            <Row gutter={16}>
              {isCarrierEditable ? (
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
                          {c.plateNumber}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
              ) : (
                <Col span={12}>
                  <p>
                    <strong>Carriers:</strong>{" "}
                    {selectedTransportperforma.carrierIds?.join(", ") || "-"}
                  </p>
                </Col>
              )}

              {isDateEditable ? (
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
              ) : (
                <Col span={12}>
                  <p>
                    <strong>Shipment Loading Date:</strong>{" "}
                    {selectedTransportperforma.shipmentLoadingDate || "-"}
                  </p>
                </Col>
              )}
            </Row>

            {isDocumentEditable ? (
              <Form.Item name="shipmentDocument" label="Shipment Documents">
                <Upload
                  beforeUpload={() => false}
                  fileList={fileList}
                  onChange={({ fileList }) => setFileList(fileList)}
                  multiple
                >
                  <Button icon={<UploadOutlined />}>Upload PDF(s)</Button>
                </Upload>
              </Form.Item>
            ) : (
              <p>
                <strong>Shipment Documents:</strong>{" "}
                {selectedTransportperforma.shipmentDocument ? (
                  <a
                    href={selectedTransportperforma.shipmentDocument as string}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Document
                  </a>
                ) : (
                  "-"
                )}
              </p>
            )}

            {(isCarrierEditable || isDateEditable || isDocumentEditable) && (
              <Form.Item>
                <Button type="primary" htmlType="submit">
                  Submit
                </Button>
                <Button style={{ marginLeft: 10 }} onClick={closeLoading}>
                  Cancel
                </Button>
              </Form.Item>
            )}
          </Form>
        ) : (
          <p>All information is already filled. No editable fields.</p>
        )}
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps, {
  updateTransportPerforma:
    actionTransportPerformaCreators.updateTransportPerforma,
  fetchCarCarriers: actionCarrierCreators.fetchCarrier,
})(LoadingTransport);
