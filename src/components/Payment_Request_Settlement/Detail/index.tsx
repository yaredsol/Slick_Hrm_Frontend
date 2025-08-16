import React from "react";
import { Card, Col, Row, Input, InputNumber, Switch, DatePicker,Checkbox } from "antd";
import { connect } from "react-redux";
import { PAYMENT_REQUEST_SETTLEMENT } from "../../../state/actions/actionPaymentRequestSettlement";
import dayjs from "dayjs";

interface DetailPaymentRequestSettlementProps {
  selectedSettlement: PAYMENT_REQUEST_SETTLEMENT;
}

const DetailPaymentRequestSettlement: React.FC<DetailPaymentRequestSettlementProps> = ({
  selectedSettlement,
}) => {
  return (
    <div className="insidefrontcontainer">
      <Card title="Payment Request Settlement Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Payment Request ID
              </label>
              <Input
                value={selectedSettlement.paymentRequestId}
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
                value={selectedSettlement.amount}
                readOnly
                style={{ 
                  width: '100%',
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)"
                }}
                formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Purchased From
              </label>
              <Input
                value={selectedSettlement.purchasedFrom}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Date
              </label>
              <DatePicker
                value={dayjs(selectedSettlement.date)}
                disabled
                style={{ width: '100%', background: "#f5f5f5" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Receipt Number
              </label>
              <Input
                value={selectedSettlement.receiptNo}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Description
              </label>
              <Input.TextArea
                rows={3}
                value={selectedSettlement.description}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

                        <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Checked Status
              </label>
              <Checkbox 
                checked={selectedSettlement.checkedStatus}
                disabled
              />
            </div>


            {/* <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Checked By
              </label>
              <Input
                value={selectedSettlement.checkedBy}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Days Until Hard Delete
              </label>
              <InputNumber
                value={selectedSettlement.daysUntilHardDelete}
                readOnly
                style={{ 
                  width: '100%',
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)"
                }}
              />
            </div> */}
          </Col>
        </Row>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => {
  const selectedSettlement: PAYMENT_REQUEST_SETTLEMENT = ownProps.selectedSettlement;
  return { selectedSettlement };
};

export default connect(mapStateToProps)(DetailPaymentRequestSettlement);