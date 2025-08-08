import React, { useState } from "react";
import { Card, Col, Row, Input, Button } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

interface CarDriveTypeDetail {
  id: string;
  driveTypeName: string;
  daysUntilHardDelete: number;
}

const DetailCarDriveType = ({ ...props }) => {
  const [selectedCarDriveType] = useState<CarDriveTypeDetail>(props.selectedCarDriveType);

  return (
    <div className="insidefrontcontainer">
      <Card 
        title="Car Drive Type Details"
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={props.closeedit}
          />
        }
      >
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Drive Type Name
              </label>
              <Input
                value={selectedCarDriveType.driveTypeName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
          <Col span={12}>
            {/* <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Days Until Hard Delete
              </label>
              <Input
                value={selectedCarDriveType.daysUntilHardDelete}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div> */}
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailCarDriveType);