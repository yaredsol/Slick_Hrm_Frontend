import React from "react";
import { Card, Col, Row, Input, AutoComplete } from "antd";
import { connect } from "react-redux";
import { BRANCH } from "../../../state/actions/actionBranch";

interface DetailBranchProps {
  selectedBranch: BRANCH;
}

const DetailBranch: React.FC<DetailBranchProps> = ({
  selectedBranch,
  
}) => {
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
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Company
              </label>
              <AutoComplete
                value={selectedBranch.companyName}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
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

const mapStateToProps = (state: any, ownProps: any) => {
  const selectedBranch: BRANCH = ownProps.selectedBranch;
};

export default connect(mapStateToProps)(DetailBranch);
