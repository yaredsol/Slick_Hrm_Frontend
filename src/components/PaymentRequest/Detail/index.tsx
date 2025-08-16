import React from "react";
import { Card, Col, Row, Input, AutoComplete, InputNumber } from "antd";
import { connect } from "react-redux";
import { PAYMENT_REQUEST } from "../../../state/actions/actionPaymentRequest";

interface DetailPaymentRequestProps {
  selectedPaymentRequest: PAYMENT_REQUEST;
}

const DetailPaymentRequest: React.FC<DetailPaymentRequestProps> = ({
  selectedPaymentRequest,
}) => {
  return (
    <div className="insidefrontcontainer">
      <Card title="Payment Request Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Request Name
              </label>
              <Input
                value={selectedPaymentRequest.requestName}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Transport Performa ID
              </label>
              <Input
                value={selectedPaymentRequest.transportperformaid}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Amount
              </label>
              <InputNumber
                value={selectedPaymentRequest.amount}
                readOnly
                style={{ 
                  width: '100%',
                  background: "#f5f5f5", 
                  color: "rgba(0, 0, 0, 0.85)",
                  borderColor: '#d9d9d9'
                }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Reason
              </label>
              <Input.TextArea
                rows={2}
                value={selectedPaymentRequest.reason}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Checked Status
              </label>
              <Input
                value={selectedPaymentRequest.checkedStatus}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Approved Status
              </label>
              <Input
                value={selectedPaymentRequest.approvedStatus}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Authorized Status
              </label>
              <Input
                value={selectedPaymentRequest.authorizedStatus}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => {
  const selectedPaymentRequest: PAYMENT_REQUEST = ownProps.selectedPaymentRequest;
  return { selectedPaymentRequest };
};

export default connect(mapStateToProps)(DetailPaymentRequest);