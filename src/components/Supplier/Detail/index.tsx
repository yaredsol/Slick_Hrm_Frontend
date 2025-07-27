import React, { useState } from "react";
import { Card, Descriptions, Col, Row, Input } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

interface SupplierDetail {
  id: string;
  name: string;
  address: string;
  website: string;
  email: string;
  mobileNo: string;
  officePhone: string;
  tinNo: string;
  supplierTypeId: string;
}

const DetailSupplier = ({ ...props }) => {
  const [selectedSupplier] = useState<SupplierDetail>(props.selectedSupplier);

  return (
    <div className="insidefrontcontainer">
      <Card title="Supplier Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Supplier Name
              </label>
              <Input
                value={selectedSupplier.name}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Supplier Address
              </label>
              <Input
                value={selectedSupplier.address}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Supplier Website
              </label>
              <Input
                value={selectedSupplier.website}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Supplier Email
              </label>
              <Input
                value={selectedSupplier.email}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Supplier Mobile No
              </label>
              <Input
                value={selectedSupplier.mobileNo}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Supplier office Phone
              </label>
              <Input
                value={selectedSupplier.officePhone}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Supplier Tin No
              </label>
              <Input
                value={selectedSupplier.tinNo}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Supplier Tin No
              </label>
              <Input
                value={selectedSupplier.tinNo}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Supplier Type
              </label>
              <Input
                value={selectedSupplier.supplierTypeId}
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

export default connect()(DetailSupplier);
