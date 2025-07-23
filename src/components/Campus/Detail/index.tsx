import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { connect } from "react-redux";

interface CarBrandDetail {
  id: string;
  brandName: string;
  description: string;
  daysUntilHardDelete: number;
}

const DetailCarBrand = (props: any) => {
  const [carBrand] = useState<CarBrandDetail>(props.selectedCarBrand);

  return (
    <div className="insidefrontcontainer">
      <Card title="Car Brand Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Brand Name
              </label>
              <Input
                value={carBrand.brandName}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Days Until Hard Delete
              </label>
              <Input
                value={carBrand.daysUntilHardDelete.toString()}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <label style={{ display: "block", marginBottom: 4 }}>
              Description
            </label>
            <Input.TextArea
              rows={4}
              value={carBrand.description}
              readOnly
              style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
            />
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailCarBrand);
