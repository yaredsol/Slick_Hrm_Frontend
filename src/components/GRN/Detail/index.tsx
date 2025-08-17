import React from "react";
import { Card, Col, Row, Input, AutoComplete } from "antd";
import { connect } from "react-redux";
import { GRN } from "../../../state/actions/actionGRN";

interface DetailGRNProps {
  selectedGRN: GRN;
}

const DetailGRN: React.FC<DetailGRNProps> = ({ selectedGRN }) => {
  return (
    <div className="insidefrontcontainer">
      <Card title="GRN Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Car ID
              </label>
              <Input
                value={selectedGRN.carId}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Motor Number
              </label>
              <Input
                value={selectedGRN.motorNo}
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
                value={selectedGRN.companyId}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>
          </Col>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Chancy Number
              </label>
              <Input
                value={selectedGRN.chancyNo}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Model Number
              </label>
              <Input
                value={selectedGRN.modelNo}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            {/* <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Approved By
              </label>
              <Input
                value={selectedGRN.approvedBy}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div> */}
          </Col>
        </Row>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => {
  const selectedGRN: GRN = ownProps.selectedGRN;
  return { selectedGRN };
};

export default connect(mapStateToProps)(DetailGRN);