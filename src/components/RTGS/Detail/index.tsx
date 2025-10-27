import React from "react";
import { Card, Col, Row, Input, InputNumber } from "antd";
import { connect } from "react-redux";

interface RTGSDetail {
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

interface DetailRTGSProps {
  selectedRTGS: RTGSDetail;
}

const DetailRTGS: React.FC<DetailRTGSProps> = ({ selectedRTGS }) => {
  return (
    <div className="insidefrontcontainer">
      <Card title="RTGS Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Company Name
              </label>
              <Input
                value={selectedRTGS.companyName}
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
                value={selectedRTGS.companyAccount}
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
                value={selectedRTGS.amount}
                readOnly
                style={{ 
                  background: "#f5f5f5", 
                  color: "rgba(0, 0, 0, 0.85)",
                  width: '100%'
                }}
                formatter={value => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              />
            </div>
          </Col>
          
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Loan From
              </label>
              <Input
                value={selectedRTGS.loanFrom}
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
                value={selectedRTGS.status}
                readOnly
                bordered={true}
                style={{ 
                  background: "#f5f5f5", 
                  color: selectedRTGS.status === 'Approved' ? '#52c41a' : '#ff4d4f'
                }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Slip Attachment
              </label>
              <Input
                value={selectedRTGS.slipAttachment ? "File Attached" : "No File"}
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
    selectedRTGS: ownProps.selectedRTGS
  };
};

export default connect(mapStateToProps)(DetailRTGS);