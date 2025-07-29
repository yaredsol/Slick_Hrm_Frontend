import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

interface CompanyAccountDetail {
  ID: string;
  AccountName: string;
  BankAccountNumber: string;
  BankName?: string;
  CompanyId?: string;
}

const DetailCompanyAccount = ({ ...props }) => {
  const [selectedAccount] = useState<CompanyAccountDetail>(props.selectedAccount);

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
                value={selectedAccount.AccountName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Bank Account Number
              </label>
              <Input
                value={selectedAccount.BankAccountNumber}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Bank Name
              </label>
              <Input
                value={selectedAccount.BankName}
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
                value={selectedAccount.CompanyId}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailCompanyAccount);