import React from "react";
import { Card, Col, Row, Input, InputNumber } from "antd";
import { connect } from "react-redux";

interface LoanDetail {
  id: string;
  fromAccount: string;
  toAccount: string;
  amount: number;
  status: 'approved' | 'rejected';
  slipAttachment: string;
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
                From Account
              </label>
              <Input
                value={selectedLoan.fromAccount}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                To Account
              </label>
              <Input
                value={selectedLoan.toAccount}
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
                  width: '100%', 
                  background: "#f5f5f5", 
                  color: "rgba(0, 0, 0, 0.85)" 
                }}
                formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              />
            </div>
          </Col>
          
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Status
              </label>
              <Input
                value={selectedLoan.status}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Slip Attachment URL
              </label>
              <Input
                value={selectedLoan.slipAttachment}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            {selectedLoan.slipAttachment && (
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", marginBottom: 4 }}>
                  Slip Preview
                </label>
                {selectedLoan.slipAttachment.match(/\.(pdf)$/i) ? (
                  <a 
                    href={selectedLoan.slipAttachment} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ color: '#1890ff' }}
                  >
                    View PDF Slip
                  </a>
                ) : (
                  <img
                    src={selectedLoan.slipAttachment}
                    alt="Slip Attachment"
                    style={{
                      maxWidth: '100%',
                      maxHeight: 200,
                      objectFit: "contain",
                      border: '1px solid #d9d9d9',
                      borderRadius: 4,
                    }}
                  />
                )}
              </div>
            )}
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