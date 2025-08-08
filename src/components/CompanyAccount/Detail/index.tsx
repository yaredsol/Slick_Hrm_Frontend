import React from "react";
import { Card, Col, Row, Input, AutoComplete, Skeleton } from "antd";
import { connect } from "react-redux";
import { COMPANY_ACCOUNT } from "../../../state/actions/actioncompanyaccount";

interface Company {
  id: string;
  name: string;
}

interface DetailCompanyAccountProps {
  selectedCompanyAccount: COMPANY_ACCOUNT | null;
  companyName: string;
  companyOptions: { value: string; label: string }[];
  loading?: boolean;
  closeedit?: () => void;
  viewMode?: string;
}

const DetailCompanyAccount: React.FC<DetailCompanyAccountProps> = ({
  selectedCompanyAccount,
  companyName,
  companyOptions,
  loading = false,
  closeedit,
  viewMode,
}) => {
  if (loading || !selectedCompanyAccount) {
    return (
      <div className="insidefrontcontainer">
        <Card title="Company Account Details">
          <Skeleton active paragraph={{ rows: 4 }} />
        </Card>
      </div>
    );
  }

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

interface RootState {
  company: {
    entities: Record<string, Company>;
    loading: boolean;
  };
}

const mapStateToProps = (
  state: RootState, 
  ownProps: { selectedCompanyAccount: COMPANY_ACCOUNT | null }
) => {
  const { selectedCompanyAccount } = ownProps;
  
  if (!selectedCompanyAccount) {
    return {
      selectedCompanyAccount: null,
      companyName: "",
      companyOptions: [],
      loading: true
    };
  }

  const companyState = state.company || {};
  const companyEntities = companyState.entities || {};
  
  const allCompanies = Object.values(companyEntities) as Company[];
  const company = allCompanies.find(c => c.id === selectedCompanyAccount.companyId) || null;

  let companyName = "Unknown Company";
  if (company) {
    companyName = company.name;
  } else if (selectedCompanyAccount.companyName) {
    companyName = selectedCompanyAccount.companyName;
  }

  const companyOptions = allCompanies.map((comp) => ({
    value: comp.id,
    label: comp.name,
  }));

  return {
    selectedCompanyAccount,
    companyName,
    companyOptions,
    loading: companyState.loading
  };
};

export default connect(mapStateToProps)(DetailCompanyAccount);