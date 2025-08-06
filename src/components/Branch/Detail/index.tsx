import React from "react";
import { Card, Col, Row, Input, AutoComplete } from "antd";
import { connect } from "react-redux";
import { BRANCH } from "../../../state/actions/actionBranch";

interface DetailBranchProps {
  selectedBranch: BRANCH;
  companyName: string;
  companyOptions: { value: string; label: string }[];
}

const DetailBranch: React.FC<DetailBranchProps> = ({
  selectedBranch,
  companyName,
  companyOptions,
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
                options={companyOptions}
                value={companyName}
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

  const companyEntities = state.company?.entities || {};
  const company = companyEntities[selectedBranch.companyId];
  const companyName = company ? company.name : "Unknown Company";

  const companyOptions = Object.values(companyEntities).map((comp: any) => ({
    value: comp.id,
    label: comp.name,
  }));

  return {
    selectedBranch,
    companyName,
    companyOptions,
  };
};

export default connect(mapStateToProps)(DetailBranch);
