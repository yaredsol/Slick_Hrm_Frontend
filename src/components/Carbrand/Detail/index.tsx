import React, { useState } from "react";
import { Card, Col, Row, Input, Button } from "antd";

interface CarBrandDetail {
  id: string;
  brandName: string;
  description: string;
  daysUntilHardDelete: number;
}

interface DetailCarBrandProps {
  selectedCarBrand: CarBrandDetail;
  closeedit: () => void;
  viewMode: string;
}

const DetailCarBrand = ({
  selectedCarBrand,
  closeedit,
  viewMode,
}: DetailCarBrandProps) => {
  const [carBrand] = useState<CarBrandDetail>(selectedCarBrand);

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Car Brand Details"
        extra={
          <Button type="text" onClick={closeedit}>
            Close
          </Button>
        }
      >
        {viewMode === "detail" && (
          <p style={{ marginBottom: 20, color: "#888" }}>
            You are viewing details in <strong>{viewMode}</strong> mode.
          </p>
        )}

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

export default DetailCarBrand;
