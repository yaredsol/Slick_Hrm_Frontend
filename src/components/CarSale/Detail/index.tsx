// components/CarSale/Detail/index.tsx

import React from "react";
import { Card, Col, Row, Input } from "antd";
import { connect } from "react-redux";
import { CAR_SALE } from "../../../state/actions/actionCarsale";

interface DetailCarsaleProps {
  selectedCarsale: CAR_SALE;
}

const DetailCarsale: React.FC<DetailCarsaleProps> = ({
  selectedCarsale,
}) => {
  // Format price with dollar sign and commas
  const formatPrice = (price: number) => {
    return `$ ${price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  };

  return (
    <div className="insidefrontcontainer">
      <Card title="Car Sale Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Car ID
              </label>
              <Input
                value={selectedCarsale.carId}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Unit Price
              </label>
              <Input
                value={formatPrice(selectedCarsale.unitPrice)}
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
                value={selectedCarsale.modelNumber}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Chancy Number
              </label>
              <Input
                value={selectedCarsale.chancyNumber}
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
                value={selectedCarsale.motorNumber}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Car Name
              </label>
              <Input
                value={selectedCarsale.carName || "N/A"}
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
  const selectedCarsale: CAR_SALE = ownProps.selectedCarsale;
  return { selectedCarsale };
};

export default connect(mapStateToProps)(DetailCarsale);