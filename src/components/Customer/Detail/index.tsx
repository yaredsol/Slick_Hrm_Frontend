import React, { useState } from "react";
import { Card, Input, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

interface CustomerDetail {
  id: string;
  customerName: string;
  customerAddress?: string;
  website?: string;
  email?: string;
  mobileNo?: string;
  officePhone?: string;
  tinNo: string;
  daysUntilHardDelete: number;
}

const DetailCustomer = ({ ...props }) => {
  const [selectedCustomer] = useState<CustomerDetail>(props.selectedCustomer);

  return (
    <div className="insidefrontcontainer">
      <Card 
        title="Customer Details"
        extra={
          <CloseCircleOutlined 
            onClick={() => props.closeDetail()} 
            style={{ cursor: 'pointer' }}
          />
        }
      >
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Customer Name
              </label>
              <Input
                value={selectedCustomer.customerName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                TIN Number
              </label>
              <Input
                value={selectedCustomer.tinNo}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Email
              </label>
              <Input
                value={selectedCustomer.email || 'Not specified'}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Days Until Hard Delete
              </label>
              <Input
                value={selectedCustomer.daysUntilHardDelete}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Address
              </label>
              <Input.TextArea
                rows={2}
                value={selectedCustomer.customerAddress || 'Not specified'}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Mobile Number
              </label>
              <Input
                value={selectedCustomer.mobileNo || 'Not specified'}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Office Phone
              </label>
              <Input
                value={selectedCustomer.officePhone || 'Not specified'}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Website
              </label>
              <Input
                value={selectedCustomer.website || 'Not specified'}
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

export default connect()(DetailCustomer);