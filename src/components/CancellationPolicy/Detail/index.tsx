import React, { useState } from "react";
import { Card, Col, Row, Input, InputNumber } from "antd";
import { connect } from "react-redux";

interface CancellationPolicyDetail {
  id: string;
  policyName: string;
  description?: string;
  penaltyPercentage: number;
  daysBeforeCancellationAllowed: number;
}

const DetailCancellationPolicy = (props: any) => {
  const [selectedPolicy] = useState<CancellationPolicyDetail>(props.selectedPolicy);

  return (
    <div className="insidefrontcontainer">
      <Card title="Cancellation Policy Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Policy Name
              </label>
              <Input
                value={selectedPolicy.policyName}
                readOnly
                bordered={true}
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Penalty Percentage (%)
              </label>
              <InputNumber
                value={selectedPolicy.penaltyPercentage}
                readOnly
                bordered={true}
                style={{
                  width: "100%",
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Days Before Cancellation Allowed
              </label>
              <InputNumber
                value={selectedPolicy.daysBeforeCancellationAllowed}
                readOnly
                bordered={true}
                style={{
                  width: "100%",
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>

            <label style={{ display: "block", marginBottom: 4 }}>
              Description
            </label>
            <Input.TextArea
              rows={4}
              value={selectedPolicy.description}
              readOnly
              bordered={true}
              style={{
                background: "#f5f5f5",
                color: "rgba(0, 0, 0, 0.85)",
              }}
            />
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailCancellationPolicy);
