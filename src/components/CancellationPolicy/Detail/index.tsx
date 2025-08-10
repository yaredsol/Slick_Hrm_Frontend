import React, { useState } from "react";
import { Card, Col, Row, Input, InputNumber, Select } from "antd";
import { connect } from "react-redux";

interface CancellationPolicyDetail {
  id: string;
  TransportPerforma: string;
  CancilationPolcy: string;
  daysUntilHardDelete: number;
}

const transportPerformaOptions = [
  { value: "Standard", label: "Standard" },
  { value: "Express", label: "Express" },
  { value: "Premium", label: "Premium" },
];

const cancellationPolicyOptions = [
  { value: "Flexible", label: "Flexible" },
  { value: "Moderate", label: "Moderate" },
  { value: "Strict", label: "Strict" },
];

const DetailCancellationPolicy = (props: any) => {
  const [selectedPolicy] = useState<CancellationPolicyDetail>(props.selectedPolicy);

  return (
    <div className="insidefrontcontainer">
      <Card title="Cancellation Policy Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Transport Performa
              </label>
              <Select
                value={selectedPolicy.TransportPerforma}
                options={transportPerformaOptions}
                style={{ width: "100%" }}
                disabled
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Cancellation Policy
              </label>
              <Select
                value={selectedPolicy.CancilationPolcy}
                options={cancellationPolicyOptions}
                style={{ width: "100%" }}
                disabled
              />
            </div>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Days Until Hard Delete
              </label>
              <InputNumber
                value={selectedPolicy.daysUntilHardDelete}
                readOnly
                style={{
                  width: "100%",
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailCancellationPolicy);