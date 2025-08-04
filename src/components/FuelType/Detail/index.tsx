import React, { useState } from "react";
import { Card, Col, Row, Input, Button } from "antd";;
import { connect } from "react-redux";

interface FuelTypeDetail {
  id: string;
  name: string;
  daysUntilHardDelete: number;
}

const DetailFuelType = ({ ...props }) => {
  const [selectedFuelType] = useState<FuelTypeDetail>(
    props.selectedFuelType
  );
  return (
    <div className="insidefrontcontainer">
      <Card
        title="Fuel Type Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Fuel Type Name
              </label>
              <Input
                value={selectedFuelType.name}
                readOnly
                bordered={true}
                style={{ 
                  background: "#f5f5f5", 
                  color: "rgba(0, 0, 0, 0.85)",
                  cursor: "not-allowed" 
                }}
              />
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailFuelType);