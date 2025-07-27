import React, { useState } from "react";
import { Card, Descriptions, Col, Row, Input, Button } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

interface FuelTypeDetail {
  id: string;
  name: string;
  daysUntilHardDelete: number;
}

const DetailFuelType = ({ ...props }) => {
  const [selectedFuelType] = useState<FuelTypeDetail>(props.selectedFuelType);

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Fuel Type Details"
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={props.closeDetail}
          />
        }
      >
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
                value={selectedFuelType.daysUntilHardDelete}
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

export default connect()(DetailFuelType);