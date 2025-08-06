import React from "react";
import { Card, Col, Row, Input, AutoComplete } from "antd";
import { connect } from "react-redux";
import { COMPANY_ACCOUNT } from "../../../state/actions/actioncompanyaccount";

interface DetailCompanyAccountProps {
  selectedCompanyAccount: COMPANY_ACCOUNT;
  companyName: string;
  companyOptions: { value: string; label: string }[];
}

const DetailCompanyAccount: React.FC<DetailCompanyAccountProps> = ({
  selectedCompanyAccount,
  companyName,
  companyOptions,
}) => {
  return (
    <div className="insidefrontcontainer">
      <Card title="Company Account Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Account Name
              </label>
              <Input
                value={selectedCompanyAccount.accountName}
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
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Bank Name
              </label>
              <Input
                value={selectedCompanyAccount.bankName}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Bank Account Number
              </label>
              <Input
                value={selectedCompanyAccount.bankAccountNumber}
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
  const selectedCompanyAccount: COMPANY_ACCOUNT = ownProps.selectedCompanyAccount;

  const companyEntities = state.company?.entities || {};
  const company = companyEntities[selectedCompanyAccount.companyId];
  const companyName = company ? company.name : "Unknown Company";

  const companyOptions = Object.values(companyEntities).map((comp: any) => ({
    value: comp.id,
    label: comp.name,
  }));

  return {
    selectedCompanyAccount,
    companyName,
    companyOptions,
  };
};

export default connect(mapStateToProps)(DetailCompanyAccount);
