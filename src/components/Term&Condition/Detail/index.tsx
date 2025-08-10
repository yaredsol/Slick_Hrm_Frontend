import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { connect } from "react-redux";

interface TermAndConditionDetail {
  id: string;
  description: string;
  daysUntilHardDelete: number;
}

const DetailTermAndCondition = ({ ...props }) => {
  const [selectedTermAndCondition] = useState<TermAndConditionDetail>(props.selectedTermAndCondition);

  return (
    <div className="insidefrontcontainer">
      <Card title="Term & Condition Details">
        <Row gutter={16}>
          <Col span={24}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Description
              </label>
              <Input.TextArea
                rows={6}
                value={selectedTermAndCondition.description}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Days Until Hard Delete
              </label>
              <Input
                value={selectedTermAndCondition.daysUntilHardDelete}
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

export default connect()(DetailTermAndCondition);