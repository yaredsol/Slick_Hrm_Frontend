import React from "react";
import { Card, Col, Row, Input, AutoComplete, InputNumber } from "antd";
import { connect } from "react-redux";
import { CARRIER } from "../../../state/actions/actionCarrier";

interface DetailCarrierProps {
  selectedCarrier: CARRIER;
}

const DetailCarrier: React.FC<DetailCarrierProps> = ({
  selectedCarrier,
}) => {
  return (
    <div className="insidefrontcontainer">
      <Card title="Carrier Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Plate Number
              </label>
              <Input
                value={selectedCarrier.plateNumber}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Driver
              </label>
              <Input
                value={selectedCarrier.driver}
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
                value={selectedCarrier.companyName}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>
          </Col>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Capacity
              </label>
              <InputNumber
                value={selectedCarrier.capacity}
                readOnly
                style={{ 
                  width: "100%", 
                  background: "#f5f5f5", 
                  color: "rgba(0, 0, 0, 0.85)" 
                }}
                controls={false} // Hide increment/decrement buttons for read-only
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Description
              </label>
              <Input.TextArea
                rows={4}
                value={selectedCarrier.description || "No description provided"}
                readOnly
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
  return {};
};

export default connect(mapStateToProps)(DetailCarrier);