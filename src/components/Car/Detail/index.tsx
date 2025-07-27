import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

interface CarDetail {
  id: string;
  carName: string;
  carShortName: string;
  carBodyTypeId: string;
  carBrandId: string;
  carColorId: string;
  carDriveTypeId: string;
  fuelTypeId: string;
  engineDescription?: string;
  batteryCapacity?: string;
  batteryFuelRange?: string;
  topSpeed?: string;
  year?: string;
  transmission?: string;
  noOfSeat?: string;
  otherSpec?: string;
  daysUntilHardDelete: number;
}

const DetailCar = ({ ...props }) => {
  const [selectedCar] = useState<CarDetail>(props.selectedCar);

  return (
    <div className="insidefrontcontainer">
      <Card title="Car Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Car Name</label>
              <Input
                value={selectedCar.carName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Short Name</label>
              <Input
                value={selectedCar.carShortName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Body Type ID</label>
              <Input
                value={selectedCar.carBodyTypeId}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Brand ID</label>
              <Input
                value={selectedCar.carBrandId}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Color ID</label>
              <Input
                value={selectedCar.carColorId}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Drive Type ID</label>
              <Input
                value={selectedCar.carDriveTypeId}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Fuel Type ID</label>
              <Input
                value={selectedCar.fuelTypeId}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Engine Description</label>
              <Input.TextArea
                rows={2}
                value={selectedCar.engineDescription}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Battery Capacity</label>
              <Input
                value={selectedCar.batteryCapacity}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Top Speed</label>
              <Input
                value={selectedCar.topSpeed}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Days Until Hard Delete</label>
              <Input
                value={selectedCar.daysUntilHardDelete}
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

export default connect()(DetailCar);