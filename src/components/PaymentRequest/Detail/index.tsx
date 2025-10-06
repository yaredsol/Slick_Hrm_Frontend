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
import { PAYMENT_REQUEST } from "../../../state/actions/actionPaymentRequest";
import * as actionPaymentRequestCreators from "../../../state/actionCreators/paymentrequestActions";

const { Option } = Select;

interface PaymentRequest extends PAYMENT_REQUEST {
  id: string;
}

interface DetailPaymentRequestProps {
  selectedPaymentRequest: PaymentRequest;
  updatePaymentRequest: (
    id: string,
    data: Partial<PaymentRequest>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  closeedit: () => void;
}

const DetailPaymentRequest: React.FC<DetailPaymentRequestProps> = ({
  selectedPaymentRequest,
  updatePaymentRequest,
  closeedit,
}) => {
  const [form] = Form.useForm();
  const [showRejectionReason, setShowRejectionReason] = useState(false);

  const handleSelectChange = (value: boolean) => {
    // Show rejection reason only if status = false
    setShowRejectionReason(value === false);
  };

  const onFinish = async (values: any) => {
    const id = selectedPaymentRequest?.id;

    if (!id) {
      message.error("No payment request ID found!");
      return;
    }

    try {
      const updateData: Partial<PaymentRequest> = {
        ...selectedPaymentRequest,
        checkedStatus:
          values.checkedStatus ?? selectedPaymentRequest.checkedStatus,
        authorizedStatus:
          values.authorizedStatus ?? selectedPaymentRequest.authorizedStatus,
        approvedStatus:
          values.approvedStatus ?? selectedPaymentRequest.approvedStatus,
        rejectionReason: values.rejectionReason || null,
      };

      await updatePaymentRequest(
        id,
        updateData,
        () => {
          message.success("Payment request status updated successfully!");
          form.resetFields();
          setShowRejectionReason(false);
          closeedit();
        },
        (error: any) => {
          console.error("Update error:", error);
          message.error("Failed to update payment request!");
        }
      );
    } catch (error) {
      console.error("Unexpected error:", error);
      message.error("An unexpected error occurred!");
    }
  };

  return (
    <div className="insidefrontcontainer">
      <Card title="Payment Request Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label>Request Name</label>
              <Input
                value={selectedPaymentRequest.requestName}
                readOnly
                bordered
                style={{ background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>Invoice Number</label>
              <Input
                value={selectedPaymentRequest.invoiceNumber}
                readOnly
                bordered
                style={{ background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>Amount</label>
              <InputNumber
                value={selectedPaymentRequest.amount}
                readOnly
                style={{
                  width: "100%",
                  background: "#f5f5f5",
                  borderColor: "#d9d9d9",
                }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label>Reason</label>
              <Input.TextArea
                rows={2}
                value={selectedPaymentRequest.reason}
                readOnly
                style={{ background: "#f5f5f5" }}
              />
            </div>
          </Col>
        </Row>
      </Card>

      <div style={{ marginTop: 20, textAlign: "center" }}>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            checkedStatus: selectedPaymentRequest.checkedStatus,
            authorizedStatus: selectedPaymentRequest.authorizedStatus,
            approvedStatus: selectedPaymentRequest.approvedStatus,
          }}
        >
          <Row gutter={16}>
            {/* Checked Status */}
            {selectedPaymentRequest.checkedStatus == null && (
              <Col span={8}>
                <Form.Item
                  name="checkedStatus"
                  label="Checked"
                  rules={[
                    { required: true, message: "Select checked status!" },
                  ]}
                >
                  <Select
                    placeholder="Select status"
                    onChange={handleSelectChange}
                  >
                    <Option value={true}>Checked</Option>
                    <Option value={false}>Rejected</Option>
                  </Select>
                </Form.Item>
              </Col>
            )}

            {/* Authorized Status */}
            {selectedPaymentRequest.checkedStatus === true &&
              selectedPaymentRequest.authorizedStatus == null && (
                <Col span={8}>
                  <Form.Item
                    name="authorizedStatus"
                    label="Authorized"
                    rules={[
                      { required: true, message: "Select authorized status!" },
                    ]}
                  >
                    <Select
                      placeholder="Select status"
                      onChange={handleSelectChange}
                    >
                      <Option value={true}>Authorized</Option>
                      <Option value={false}>Rejected</Option>
                    </Select>
                  </Form.Item>
                </Col>
              )}

            {/* Approved Status */}
            {selectedPaymentRequest.checkedStatus === true &&
              selectedPaymentRequest.authorizedStatus === true &&
              selectedPaymentRequest.approvedStatus == null && (
                <Col span={8}>
                  <Form.Item
                    name="approvedStatus"
                    label="Approved"
                    rules={[
                      { required: true, message: "Select approved status!" },
                    ]}
                  >
                    <Select
                      placeholder="Select status"
                      onChange={handleSelectChange}
                    >
                      <Option value={true}>Approved</Option>
                      <Option value={false}>Rejected</Option>
                    </Select>
                  </Form.Item>
                </Col>
              )}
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
              <Input.TextArea rows={3} placeholder="Enter rejection reason" />
            </Form.Item>
          )}

          <Form.Item>
            {(selectedPaymentRequest.checkedStatus === null ||
              selectedPaymentRequest.authorizedStatus === null ||
              selectedPaymentRequest.approvedStatus == null) && (
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
            )}
            <Button style={{ marginLeft: 10 }} onClick={closeedit}>
              Back
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => ({
  selectedPaymentRequest: ownProps.selectedPaymentRequest,
});

const mapActionsToProps = {
  updatePaymentRequest: actionPaymentRequestCreators.updatePaymentRequest,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(DetailPaymentRequest);
