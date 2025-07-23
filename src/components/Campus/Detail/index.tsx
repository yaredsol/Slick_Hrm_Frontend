import React, { useState } from "react";
import { Card, Descriptions, Col, Row, Input } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

interface CampusDetail {
  id: string;
  campusName: string;
  campusCode: string;
  description?: string;
}

const DetailCampus = ({ ...props }) => {
  const [selectedCampus] = useState<CampusDetail>(props.selectedCampus);

  return (
    <div className="insidefrontcontainer">
      <Card title="Campus Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Campus Name
              </label>
              <Input
                value={selectedCampus.campusName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Campus Code
              </label>
              <Input
                value={selectedCampus.campusCode}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
          <Col span={12}>
            <label style={{ display: "block", marginBottom: 4 }}>
              Description
            </label>
            <Input.TextArea rows={4} value={selectedCampus.description} />
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailCampus);
