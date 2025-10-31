import React, { useState } from "react";
import { Card, Col, Row, Input, Form, Button, Select, message } from "antd";
import { connect } from "react-redux";
import { PAYMENT_REQUEST_SETTLEMENT } from "../../../state/actions/actionPaymentRequestSettlement";
import * as actionCreators from "../../../state/actionCreators/paymentrequestsettlementActions";

const { Option } = Select;

interface DetailPaymentRequestSettlementProps {
  selectedSettlement: PAYMENT_REQUEST_SETTLEMENT;
  updateSettlement: (
    id: string,
    data: any,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  closeedit: () => void;
}

const DetailPaymentRequestSettlement: React.FC<
  DetailPaymentRequestSettlementProps
> = ({ selectedSettlement, updateSettlement, closeedit }) => {
  const [form] = Form.useForm();
  const [showRejectionReason, setShowRejectionReason] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleStatusChange = (value: boolean) => {
    setShowRejectionReason(value === false);
  };

  const onFinish = async (values: any) => {
    setSubmitting(true); // Start loading
    const id = (selectedSettlement as any).id;

    if (!id) {
      message.error("No settlement ID found!");
      setSubmitting(false);
      return;
    }

    try {
      await updateSettlement(
        id,
        {
          ...selectedSettlement, // merge all existing props to preserve data
          status: values.status,
          rejectionReason: values.rejectionReason || "",
        },
        () => {
          form.resetFields();
          setShowRejectionReason(false);
          message.success("Settlement status updated successfully!");
          closeedit();
        },
        (error: any) => {
          console.error("Status update error:", error);
          message.error("Failed to update settlement!");
        }
      );
    } catch (error) {
      console.error("Unexpected error:", error);
      message.error("An unexpected error occurred!");
    } finally {
      setSubmitting(false); // Stop loading regardless of outcome
    }
  };

  const settlementData = selectedSettlement as any;

  return (
    <div className="insidefrontcontainer">
      <Card title="Payment Request Settlement Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label>Request Name</label>
              <Input
                value={settlementData.requestName || "N/A"}
                readOnly
                bordered
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>Amount</label>
              <Input
                value={
                  settlementData.amount
                    ? `$ ${settlementData.amount.toFixed(2)}`
                    : "$0.00"
                }
                readOnly
                bordered
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>Vendor Name</label>
              <Input
                value={settlementData.vendorName || "N/A"}
                readOnly
                bordered
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label>Vendor Tin</label>
              <Input
                value={settlementData.vendorTin || "N/A"}
                readOnly
                bordered
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>Vendor Phone</label>
              <Input
                value={settlementData.vendorPhone || "N/A"}
                readOnly
                bordered
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>Note</label>
              <Input.TextArea
                value={settlementData.note || ""}
                readOnly
                rows={2}
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>Status</label>
              <Input
                value={
                  settlementData.status === true
                    ? "Approved"
                    : settlementData.status === false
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

            {settlementData.status === false && (
              <div style={{ marginBottom: 16 }}>
                <label>Rejection Reason</label>
                <Input.TextArea
                  value={settlementData.rejectionReason || "N/A"}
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

      {/* ✅ Status Update Section (Only if pending/null) */}
      {settlementData.status === null && (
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
                    <Option value={false}>Reject</Option>
                    <Option value={true}>Approve</Option>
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
                style={{ marginRight: 10 }}
                disabled={submitting}
              >
                Update Status
              </Button>
            </Form.Item>
          </Form>
        </div>
      )}
      <Button onClick={closeedit}>Back</Button>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => ({
  selectedSettlement: ownProps.selectedSettlement,
});

const mapActionsToProps = {
  updateSettlement: actionCreators.updatePaymentRequestSettlement,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(DetailPaymentRequestSettlement);
