import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { connect } from "react-redux";

interface BranchDetail {
  id: string;
  branchName: string;
  branchAddress: string;
  companyid: string;
}

const DetailBranch = ({ ...props }) => {
  const [selectedBranch] = useState<BranchDetail>(props.selectedBranch);

  return (
    <div className="insidefrontcontainer">
      <Card title="Branch Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Branch Name
              </label>
              <Input
                value={selectedBranch.branchName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Company ID
              </label>
              <Input
                value={selectedBranch.companyid}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
          <Col span={12}>
            <label style={{ display: "block", marginBottom: 4 }}>
              Branch Address
            </label>
            <Input.TextArea 
              rows={4} 
              value={selectedBranch.branchAddress}
              readOnly
              style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
            />
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailBranch);