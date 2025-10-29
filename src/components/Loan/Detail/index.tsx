import React from "react";
import { Card, Col, Row, Input, InputNumber } from "antd";
import { connect } from "react-redux";

interface LoanDetail {
  id: string;
  companyId: string;
  companyName: string;
  companyAccount: string;
  amount: number;
  loanFrom: string;
  status: 'Approved' | 'Rejected';
  slipAttachment: File | null;
  daysUntilHardDelete: number;
}

interface DetailLoanProps {
  selectedLoan: LoanDetail;
}

const DetailLoan: React.FC<DetailLoanProps> = ({ selectedLoan }) => {
  return (
    <div className="insidefrontcontainer">
      <Card title="Loan Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Company Name
              </label>
              <Input
                value={selectedLoan.companyName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Company Account
              </label>
              <Input
                value={selectedLoan.companyAccount}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Amount
              </label>
              <InputNumber
                value={selectedLoan.amount}
                readOnly
                style={{ 
                  background: "#f5f5f5", 
                  color: "rgba(0, 0, 0, 0.85)",
                  width: '100%'
                }}
                formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              />
            </div>
          </Col>
          
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Loan From
              </label>
              <Input
                value={selectedLoan.loanFrom}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Status
              </label>
              <Input
                value={selectedLoan.status}
                readOnly
                bordered={true}
                style={{ 
                  background: "#f5f5f5", 
                  color: selectedLoan.status === 'Approved' ? '#52c41a' : '#ff4d4f'
                }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Slip Attachment
              </label>
              <Input
                value={selectedLoan.slipAttachment ? "File Attached" : "No File"}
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

const mapStateToProps = (state: any, ownProps: any) => {
  return {
    selectedLoan: ownProps.selectedLoan
  };
};

export default connect(mapStateToProps)(DetailLoan);