import React, { useState } from "react";
import { Card, Input, Col, Row } from "antd";
import { connect } from "react-redux";

interface PermissionDetail {
  id: string;
  permissionTitle: string;
  description?: string;
}

const DetailPermission = ({ ...props }) => {
  const [selectedPermission] = useState<PermissionDetail>(
    props.selectedPermission
  );

  return (
    <div className="insidefrontcontainer">
      <Card title="Permission Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Permission Title
              </label>
              <Input
                value={selectedPermission.permissionTitle}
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

export default connect()(DetailPermission);
