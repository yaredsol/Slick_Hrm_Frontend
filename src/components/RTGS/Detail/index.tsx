import React, { useState } from "react";
import {
  Card,
  Col,
  Row,
  Input,
  InputNumber,
  Form,
  Button,
  Select,
  message,
} from "antd";
import { connect } from "react-redux";
import { RTGS } from "../../../state/actions/actionRtgs";
import * as actionCreators from "../../../state/actionCreators/rtgsActions";
import { fileUrl } from "../../../AppURI";

const { Option } = Select;

interface RTGSDetail extends RTGS {
  id: string;
}

interface DetailRTGSProps {
  selectedRTGS: RTGSDetail;
  updateRTGS: (
    id: string,
    data: any,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  closeedit: () => void;
  onSuccess?: () => void;
}

const DetailRTGS: React.FC<DetailRTGSProps> = ({
  selectedRTGS,
  updateRTGS,
  closeedit,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const [showRejectionReason, setShowRejectionReason] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleStatusChange = (value: boolean) => {
    setShowRejectionReason(value === false);
  };

  const onFinish = async (values: any) => {
    setSubmitting(true);
    const id = selectedRTGS.id;

    if (!id) {
      message.error("No RTGS ID found!");
      setSubmitting(false);
      return;
    }

    try {
      await updateRTGS(
        id,
        {
          ...selectedRTGS,
          status: values.status,
          rejectionReason: values.rejectionReason || "",
        },
        () => {
          form.resetFields();
          setShowRejectionReason(false);
          message.success("RTGS status updated successfully!");
            if (onSuccess) {
            onSuccess();
          }
          
          closeedit();
        },
        (error: any) => {
          console.error("RTGS status update error:", error);
          message.error("Failed to update RTGS status!");
        }
      );
    } catch (error) {
      console.error("Unexpected error:", error);
      message.error("An unexpected error occurred!");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="insidefrontcontainer">
      <Card title="RTGS Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                From Company Account
              </label>
              <Input
                value={selectedRTGS.fromCompanyAccountName}
                readOnly
                bordered
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                To Company Account
              </label>
              <Input
                value={selectedRTGS.toCompanyAccountName}
                readOnly
                bordered
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Amount
              </label>
              <InputNumber
                value={selectedRTGS.amount}
                readOnly
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                  width: "100%",
                }}
                formatter={(value) =>
                  `ETB ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                }
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Days Until Hard Delete
              </label>
              <InputNumber
                value={selectedRTGS.daysUntilHardDelete}
                readOnly
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                  width: "100%",
                }}
              />
            </div>

            <div style={{ marginTop: 8 }}>
              <img
                src={`${fileUrl}${selectedRTGS.sleepAttachment}`}
                alt="RTGS Slip"
                style={{
                  maxWidth: 200,
                  maxHeight: 200,
                  objectFit: "contain",
                }}
              />
            </div>

            <div style={{ marginTop: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Status
              </label>
              <Input
                value={
                  selectedRTGS.status === true
                    ? "Approved"
                    : selectedRTGS.status === false
                    ? "Rejected"
                    : "Pending"
                }
                readOnly
                bordered
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>

            {selectedRTGS.status === false && (
              <div style={{ marginTop: 8 }}>
                <label style={{ display: "block", marginBottom: 4 }}>
                  Rejection Reason
                </label>
                <Input.TextArea
                  value={selectedRTGS.rejectionReason || "N/A"}
                  readOnly
                  rows={3}
                  style={{
                    background: "#f5f5f5",
                    color: "rgba(0, 0, 0, 0.85)",
                  }}
                />
              </div>
            )}
          </Col>
        </Row>
      </Card>

      {/* Status Update Section (Only show if pending/null) */}
      {selectedRTGS.status === null && (
        <div style={{ marginTop: 20, textAlign: "center" }}>
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            initialValues={{
              status: undefined,
            }}
          >
            <Row gutter={16} justify="center">
              <Col span={8}>
                <Form.Item name="status" label="Update Status">
                  <Select
                    placeholder="Select status"
                    onChange={handleStatusChange}
                  >
                    <Option value={true}>Approve</Option>
                    <Option value={false}>Reject</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            {showRejectionReason && (
              <Form.Item
                name="rejectionReason"
                label="Rejection Reason"
                rules={[
                  {
                    required: true,
                    message: "Please provide a reason for rejection!",
                  },
                ]}
              >
                <Input.TextArea
                  rows={3}
                  placeholder="Enter rejection reason"
                  style={{ maxWidth: 400, margin: "0 auto" }}
                />
              </Form.Item>
            )}

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                disabled={submitting}
                style={{ marginRight: 10 }}
              >
                Update Status
              </Button>
              <Button onClick={closeedit}>Back</Button>
            </Form.Item>
          </Form>
        </div>
      )}

      {/* Show only Back button if not pending */}
      {selectedRTGS.status !== null && (
        <div style={{ marginTop: 20, textAlign: "center" }}>
          <Button onClick={closeedit}>Back</Button>
        </div>
      )}
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => ({
  selectedRTGS: ownProps.selectedRTGS,
});

const mapActionsToProps = {
  updateRTGS: actionCreators.updateRTGS,
};

export default connect(mapStateToProps, mapActionsToProps)(DetailRTGS);
