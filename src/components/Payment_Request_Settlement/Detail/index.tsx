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
    data: Partial<PAYMENT_REQUEST_SETTLEMENT>,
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

  const handleStatusChange = (value: boolean) => {
    setShowRejectionReason(value === false); // Show rejection reason only if rejected
  };

  const onFinish = async (values: any) => {
    if (!selectedSettlement?.id) {
      message.error("No settlement ID found!");
      return;
    }

    const updateData: Partial<PAYMENT_REQUEST_SETTLEMENT> = {
      status: values.status,
      rejectionReason: values.rejectionReason || null,
    };

    try {
      await updateSettlement(
        selectedSettlement.id,
        updateData,
        () => {
          message.success("Settlement status updated successfully!");
          form.resetFields();
          setShowRejectionReason(false);
          closeedit();
        },
        (error: any) => {
          console.error("Update error:", error);
          message.error("Failed to update settlement!");
        }
      );
    } catch (error) {
      console.error("Unexpected error:", error);
      message.error("An unexpected error occurred!");
    }
  };

  return (
    <div className="insidefrontcontainer">
      <Card title="Payment Request Settlement Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label>Request Name</label>
              <Input
                value={selectedSettlement.requestName || ""}
                readOnly
                bordered
                style={{ background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>Amount</label>
              <Input
                value={`$ ${selectedSettlement.amount.toFixed(2)}`}
                readOnly
                bordered
                style={{ background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>Vendor Name</label>
              <Input
                value={selectedSettlement.vendorName}
                readOnly
                bordered
                style={{ background: "#f5f5f5" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label>Vendor Tin</label>
              <Input
                value={selectedSettlement.vendorTin}
                readOnly
                bordered
                style={{ background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>Vendor Phone</label>
              <Input
                value={selectedSettlement.vendorPhone}
                readOnly
                bordered
                style={{ background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>Note</label>
              <Input.TextArea
                value={selectedSettlement.note || ""}
                readOnly
                rows={2}
                style={{ background: "#f5f5f5" }}
              />
            </div>
          </Col>
        </Row>
      </Card>

      {/* Approval Form: Only show if status is null */}
      {selectedSettlement.status == null && (
        <div style={{ marginTop: 20, textAlign: "center" }}>
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            initialValues={{
              status: selectedSettlement.status,
            }}
          >
            <Form.Item
              name="status"
              label="Status"
              rules={[{ required: true, message: "Select status!" }]}
            >
              <Select placeholder="Select status" onChange={handleStatusChange}>
                <Option value={true}>Approved</Option>
                <Option value={false}>Rejected</Option>
              </Select>
            </Form.Item>

            {showRejectionReason && (
              <Form.Item
                name="rejectionReason"
                label="Rejection Reason"
                rules={[
                  {
                    required: true,
                    message: "Please provide a rejection reason!",
                  },
                ]}
              >
                <Input.TextArea rows={3} placeholder="Enter rejection reason" />
              </Form.Item>
            )}

            <Form.Item>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
              <Button style={{ marginLeft: 10 }} onClick={closeedit}>
                Back
              </Button>
            </Form.Item>
          </Form>
        </div>
      )}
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
