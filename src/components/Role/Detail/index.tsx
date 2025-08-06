import React, { useState } from "react";
import { Card, Col, Row, Input, Table, Button, Modal } from "antd";
import { connect } from "react-redux";
import { ROLE } from "../../../state/actions/actionRole";
import AddPermission from "../AddPermission/AddPermission";

interface DetailRoleProps {
  selectedRole: ROLE;
}

const DetailRole: React.FC<DetailRoleProps> = ({
  selectedRole: propSelectedRole,
}) => {
  const [selectedRole] = useState<ROLE>(propSelectedRole);
  const [isAddPermissionModalVisible, setIsAddPermissionModalVisible] =
    useState(false);
  console.log("team..", selectedRole.permissions);
  const columns = [
    {
      title: "Permission",
      dataIndex: "permissionTitle",
      key: "permissionTitle",
    },
    {
      title: "Permission ID",
      dataIndex: "permissionId",
      key: "permissionId",
    },
  ];

  const showAddPermissionModal = () => {
    setIsAddPermissionModalVisible(true);
  };

  const handleAddPermissionCancel = () => {
    setIsAddPermissionModalVisible(false);
  };

  const handlePermissionAdded = () => {
    setIsAddPermissionModalVisible(false);
    // Optionally refresh role data here
    // props.fetchRole(selectedRole.id);
  };

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Role Details"
        extra={
          <Button type="primary" onClick={showAddPermissionModal}>
            Add Permission
          </Button>
        }
      >
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Role Name
              </label>
              <Input
                value={selectedRole.roleName}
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
              value={selectedRole.roleDescription}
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

      <Modal
        title="Add Permission"
        visible={isAddPermissionModalVisible}
        onCancel={handleAddPermissionCancel}
        footer={null}
        width={800}
        destroyOnClose
      >
        <AddPermission
          selectedRole={selectedRole}
          closeedit={handleAddPermissionCancel}
          onSuccess={handlePermissionAdded}
        />
      </Modal>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => {
  const selectedRole: ROLE = ownProps.selectedRole;
  return { selectedRole };
};

export default connect(mapStateToProps)(DetailRole);
