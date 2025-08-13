import React from "react";
import { Card, Col, Row, Input, InputNumber } from "antd";
import { connect } from "react-redux";
import { PAYMENTMETHOD } from "../../../state/actions/actionPaymentmethod";

interface DetailPaymentMethodProps {
  selectedPaymentMethod: PAYMENTMETHOD;
}

const DetailPaymentMethod: React.FC<DetailPaymentMethodProps> = ({
  selectedPaymentMethod,
}) => {
  return (
    <div className="insidefrontcontainer">
      <Card title="Payment Method Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Payment Method Description
              </label>
              <Input
                value={selectedPaymentMethod.paymentMethodDescription}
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
  const selectedPaymentMethod: PAYMENTMETHOD = ownProps.selectedPaymentMethod;
  
  return {
    selectedPaymentMethod,
  };
};

export default connect(mapStateToProps)(DetailPaymentMethod);