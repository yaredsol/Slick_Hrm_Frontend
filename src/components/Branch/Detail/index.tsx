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
                GRN Number
              </label>
              <Input
                value={selectedGRN.grnNumber}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Transport Invoice No
              </label>
              <Input
                value={selectedGRN.transportInvoiceNo}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Days Until Hard Delete
              </label>
              <Input
                value={selectedGRN.daysUntilHardDelete}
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
  const selectedGRN: GRN = ownProps.selectedGRN;
};

export default connect(mapStateToProps)(DetailGRN);
