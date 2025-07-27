import React, { useState } from "react";
import { Card, Descriptions, Col, Row, Input } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

interface SupplierTypeDetail {
  id: string;
  typeName: string;
}

const DetailSupplierType = ({ ...props }) => {
  const [selectedSupplierType] = useState<SupplierTypeDetail>(
    props.selectedSupplierType
  );

  return (
    <div className="insidefrontcontainer">
      <Card title="Supplier Type Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Supplier Type Name
              </label>
              <Input
                value={selectedSupplierType.typeName}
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

export default connect()(DetailSupplierType);
