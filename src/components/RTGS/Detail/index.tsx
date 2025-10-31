import React from "react";
import { Card, Col, Row, Input, InputNumber } from "antd";
import { connect } from "react-redux";

interface RTGSDetail {
  id: string;
  fromCompanyAccount: string;
  toCompanyAccount: string;
  amount: number;
  status: 'Approved' | 'Rejected';
  slipAttachment: string;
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
                From Company Account
              </label>
              <Input
                value={selectedRTGS.fromCompanyAccount}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                To Company Account
              </label>
              <Input
                value={selectedRTGS.toCompanyAccount}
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
                  width: '100%', 
                  background: "#f5f5f5", 
                  color: "rgba(0, 0, 0, 0.85)" 
                }}
                formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              />
            </div>
          </Col>
          
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Status
              </label>
              <Input
                value={selectedRTGS.status}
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
                value={selectedRTGS.slipAttachment}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            {selectedRTGS.slipAttachment && (
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", marginBottom: 4 }}>
                  Slip Preview
                </label>
                {selectedRTGS.slipAttachment.match(/\.(pdf)$/i) ? (
                  <a 
                    href={selectedRTGS.slipAttachment} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ color: '#1890ff' }}
                  >
                    View PDF Slip
                  </a>
                ) : (
                  <img
                    src={selectedRTGS.slipAttachment}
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
    selectedRTGS: ownProps.selectedRTGS
  };
};

export default connect(mapStateToProps)(DetailRTGS);