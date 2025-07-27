// DetailRolePermission.tsx
import React from "react";
import { connect } from "react-redux";
import { Card, Descriptions, Col, Row, Input } from "antd";

interface ROLE_PERMISSION {
  id: number;
  roleId: number;
  permissionId: number;
  daysUntilHardDelete: number;
}

interface DetailRolePermissionProps {
  closeedit: () => void;
  viewMode: string;
  selectedRolePermission: ROLE_PERMISSION;
}

const DetailRolePermission: React.FC<DetailRolePermissionProps> = ({ 
  selectedRolePermission,
  closeedit,
  viewMode
}) => {
  return (
    <div className="insidefrontcontainer">
      <Card title="Role Permission Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>ID</label>
              <Input
                value={selectedRolePermission.id}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Role ID</label>
              <Input
                value={selectedRolePermission.roleId}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Permission ID</label>
              <Input
                value={selectedRolePermission.permissionId}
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
                value={selectedRolePermission.daysUntilHardDelete}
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

export default connect()(DetailRolePermission);