import React, { useState } from "react";
import { Card, Col, Row, Input, Select, Button } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

interface PaymentMethodDetail {
  id: string;
  methodName: string;
  paymentType: string;
  description?: string;
  processingFee: number;
  isActive: boolean;
}

interface DetailPaymentMethodProps {
  selectedPaymentMethod: PaymentMethodDetail;
  closeDetail: () => void;
}

const DetailPaymentMethod: React.FC<DetailPaymentMethodProps> = ({
  selectedPaymentMethod,
  closeDetail,
}) => {
  const paymentTypeLabels: Record<string, string> = {
    credit_card: "Credit Card",
    debit_card: "Debit Card",
    bank_transfer: "Bank Transfer",
    digital_wallet: "Digital Wallet",
    other: "Other",
  };

  // ✅ Fixed keys as string
  const statusLabels: Record<string, string> = {
    "true": "Active",
    "false": "Inactive",
  };

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Payment Method Details"
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={closeDetail}
          />
        }
      >
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Method Name
              </label>
              <Input
                value={selectedPaymentMethod.methodName}
                readOnly
                bordered={true}
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Payment Type
              </label>
              <Input
                value={
                  paymentTypeLabels[selectedPaymentMethod.paymentType] ||
                  selectedPaymentMethod.paymentType
                }
                readOnly
                bordered={true}
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Processing Fee
              </label>
              <Input
                value={`${selectedPaymentMethod.processingFee}%`}
                readOnly
                bordered={true}
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>
          </Col>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Status
              </label>
              <Input
                value={
                  statusLabels[String(selectedPaymentMethod.isActive)]
                }
                readOnly
                bordered={true}
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: 4 }}>
                Description
              </label>
              <Input.TextArea
                rows={4}
                value={selectedPaymentMethod.description}
                readOnly
                style={{
                  background: "#f5f5f5",
                  color: "rgba(0, 0, 0, 0.85)",
                }}
              />
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailPaymentMethod);
