import React, { useEffect, useState } from "react";
import { Card, Form, Button, Input, Col, Row, Upload, Select } from "antd";
import { UploadOutlined, DownloadOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionTransportPerformaCreators from "../../../state/actionCreators/transportperformaAction";
import { useNavigate } from "react-router-dom";
import { fileUrl } from "../../../AppURI"; // Import your fileUrl constant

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
  checked?: string;
  authorized?: string;
  approved?: string;
  paymentDue?: string;
  rejectionReason?: string;
  authorizedStatus?: boolean;
  approvedStatus?: boolean;
  checkedStatus?: boolean;
  pickupAddress: string;
  deliveryAddress: string;
  requestedPickupDate?: string;
  deliveryDeadline?: string;
  customerStatus?: string;
}

interface ClientApprovalProps {
  selectedTransportperforma: TRANSPORTPERFORMA;
  closeApproval: () => void;
  updateTransportPerforma: (
    id: string,
    data: Partial<TRANSPORTPERFORMA>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const ClientApprovalTransportPerforma: React.FC<ClientApprovalProps> = ({
  selectedTransportperforma,
  updateTransportPerforma,
  closeApproval,
}) => {
  const [form] = Form.useForm();
  const [showRejectionReason, setShowRejectionReason] = useState(false);
  const navigate = useNavigate();

  const isAlreadyApproved = selectedTransportperforma.customerStatus === "true";
  const isStatusNull = selectedTransportperforma.customerStatus === null;

  useEffect(() => {
    form.resetFields();
    setShowRejectionReason(false);
  }, [form]);

  const handleSelectChange = (value: string) => {
    setShowRejectionReason(value === "false");
  };

  const onFinish = async (values: any) => {
    const id = selectedTransportperforma.id;
    if (!id) return;

    try {
      const updateData: Partial<TRANSPORTPERFORMA> = {
        id: id,
        checkedStatus: selectedTransportperforma.checkedStatus,
        authorizedStatus: selectedTransportperforma.authorizedStatus,
        approvedStatus: selectedTransportperforma.approvedStatus,
        rejectionReason:
          values.rejectionReason || selectedTransportperforma.rejectionReason,
        customerStatus: values.customerStatus,
        customerId: selectedTransportperforma.customerId,
        invoiceNo: selectedTransportperforma.invoiceNo,
        toCompanyIdId: selectedTransportperforma.toCompanyIdId,
        onBehalfcompanyId: selectedTransportperforma.onBehalfcompanyId,
        companyAccountIds: selectedTransportperforma.companyAccountIds,
        cancellationPolicyIds: selectedTransportperforma.cancellationPolicyIds,
        paymentMethodIds: selectedTransportperforma.paymentMethodIds,
        specialInstructionIds: selectedTransportperforma.specialInstructionIds,
        termAndConditionIds: selectedTransportperforma.termAndConditionIds,
        transportCarItems: selectedTransportperforma.transportCarItems,
        pickupAddress: selectedTransportperforma.pickupAddress,
        deliveryAddress: selectedTransportperforma.deliveryAddress,
        requestedPickupDate: selectedTransportperforma.requestedPickupDate,
        deliveryDeadline: selectedTransportperforma.deliveryDeadline,
        paymentDue: values.paymentDue,
      };
      await updateTransportPerforma(
        id,
        updateData,
        () => {
          form.resetFields();
          setShowRejectionReason(false);
          closeApproval();
          navigate("/transportPerforma");
          window.location.reload();
        },
        (error: any) => {
          console.error("Approval update error:", error);
        }
      );
    } catch (error) {
      console.error("Unexpected error:", error);
    }
  };

  return (
    <div className="insidefrontcontainer">
      <Card title={" Truck Way Bill Client Approval Status"}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          {/* Show form only if status is null */}
          {isStatusNull && (
            <>
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item name="customerStatus" label="Status">
                    <Select
                      placeholder="Select status"
                      onChange={handleSelectChange}
                    >
                      <Option value="true">Approved</Option>
                      <Option value="false">Rejected</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
            </>
          )}

          {/* Show submit button only for status null */}
          {isStatusNull && (
            <Form.Item>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
              <Button style={{ marginLeft: 10 }} onClick={closeApproval}>
                Cancel
              </Button>
            </Form.Item>
          )}

          {/* Show close button only for status true */}
          {isAlreadyApproved && (
            <Form.Item>
              <Button onClick={closeApproval}>Close</Button>
            </Form.Item>
          )}
        </Form>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps, {
  updateTransportPerforma:
    actionTransportPerformaCreators.updateTransportPerforma,
})(ClientApprovalTransportPerforma);
