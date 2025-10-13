import React from "react";
import { Card, Col, Row, Input, Table } from "antd";
import { connect } from "react-redux";
import { ROLE } from "../../../state/actions/actionRole";

interface DetailRoleProps {
  selectedRole: ROLE;
}

const DetailRole: React.FC<DetailRoleProps> = ({ selectedRole }) => {
  const columns = [
    {
      title: "Permission",
      dataIndex: "permissionTitle",
      key: "permissionTitle",
    },
    // {
    //   title: "Permission ID",
    //   dataIndex: "permissionId",
    //   key: "permissionId",
    // },
  ];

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
                value={selectedRole.name}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
          <Col span={12}>
            <label style={{ display: "block", marginBottom: 4 }}>
              Role Description
            </label>
            <Input.TextArea
              rows={4}
              value={selectedRole.description}
              readOnly
              style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
            />
          </Col>
        </Row>
        <Row style={{ marginTop: 24 }}>
          <Col span={24}>
            <Card title="Permissions" style={{ marginTop: 16 }}>
              <Table
                columns={columns}
                dataSource={selectedRole.permissions || []}
                rowKey="id"
                pagination={false}
                bordered
              />
            </Card>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => ({
  selectedRole: ownProps.selectedRole,
});

export default connect(mapStateToProps)(DetailRole);
