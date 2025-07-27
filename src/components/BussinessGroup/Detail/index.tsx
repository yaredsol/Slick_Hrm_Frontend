import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { connect } from "react-redux";

interface BusinessGroupDetail {
  id: string;
  businessGroupName: string;
  businessGroupDescription: string;
  daysUntilHardDelete: number;
  companies: any[]; 
}

const DetailBusinessGroup = ({ ...props }) => {
  const [selectedBusinessGroup] = useState<BusinessGroupDetail>(props.selectedBusinessGroup);

  return (
    <div className="insidefrontcontainer">
      <Card title="Business Group Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Business Group Name
              </label>
              <Input
                value={selectedBusinessGroup.businessGroupName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Days Until Hard Delete
              </label>
              <Input
                value={selectedBusinessGroup.daysUntilHardDelete}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Description
              </label>
              <Input.TextArea
                rows={4}
                value={selectedBusinessGroup.businessGroupDescription}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailBusinessGroup);