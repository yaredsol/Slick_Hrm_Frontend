import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

interface RoleDetail {
  id: number;
  roleName: string;
  roleDescription?: string;
  daysUntilHardDelete: number;
}

const DetailRole = ({ ...props }) => {
  const [selectedRole] = useState<RoleDetail>(props.selectedRole);

  return (
    <div className="insidefrontcontainer">
      <Card title="Role Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Role Name
              </label>
              <Input
                value={selectedRole.roleName}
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
                value={selectedRole.daysUntilHardDelete}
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
            <Input.TextArea rows={4} value={selectedRole.roleDescription} />
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailRole);