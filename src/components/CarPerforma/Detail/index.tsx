import React, { useState } from "react";
import { Card, Col, Row, Input, InputNumber } from "antd";
import { connect } from "react-redux";

interface CarPerformaDetail {
  id: string;
  carName: string;
  performanceDate: string;
  carModel: string;
  score: number;
  remarks: string;
  daysUntilHardDelete: number;
}

const DetailCarPerforma = ({ ...props }) => {
  const [selectedCarPerforma] = useState<CarPerformaDetail>(
    props.selectedCarPerforma
  );

  return (
    <div className="insidefrontcontainer">
      <Card title="Car Performa Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Car Name</label>
              <Input
                value={selectedCarPerforma.carName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Car Model</label>
              <Input
                value={selectedCarPerforma.carModel}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Performance Date</label>
              <Input
                value={selectedCarPerforma.performanceDate}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Score</label>
              <InputNumber
                value={selectedCarPerforma.score}
                readOnly
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Remarks</label>
              <Input.TextArea
                value={selectedCarPerforma.remarks}
                rows={3}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Days Until Hard Delete</label>
              <InputNumber
                value={selectedCarPerforma.daysUntilHardDelete}
                readOnly
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailCarPerforma);
