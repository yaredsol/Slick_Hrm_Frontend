import React, { useState } from "react";
import {
  Card,
  Col,
  Row,
  Input,
  Table,
  Button,
  Modal,
  notification,
} from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import { ROLE } from "../../../state/actions/actionRole";
import AddPermission from "../AddPermission/AddPermission";
import * as actionCreators from "../../../state/actionCreators/roleActions";
import { useNavigate } from "react-router-dom";

interface DetailRoleProps {
  selectedRole: ROLE;
  removeRolePermission: (
    id: string,
    onSuccess: () => void,
    onError: (message: string) => void
  ) => void;
  closeedit?: () => void;
}

const DetailRole: React.FC<DetailRoleProps> = ({
  selectedRole: propSelectedRole,
  removeRolePermission,
  closeedit,
}) => {
  const [selectedRole, setSelectedRole] = useState<ROLE>(propSelectedRole);
  const [isAddPermissionModalVisible, setIsAddPermissionModalVisible] =
    useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState({
    visible: false,
    id: "",
  });
  const navigate = useNavigate();

  const handleDeletePermission = (id: string) => {
    setDeleteConfirm({
      visible: true,
      id,
    });
  };

  const handleConfirmDelete = () => {
    removeRolePermission(
      deleteConfirm.id,
      () => {
        notification.success({
          message: "Permission Deleted",
          description: "The permission was successfully deleted from the role.",
          placement: "topRight",
        });

        setSelectedRole((prev) => ({
          ...prev,
          permissions: prev.permissions
            ? prev.permissions.filter((p) => p.id !== deleteConfirm.id)
            : [],
        }));
        setDeleteConfirm({ visible: false, id: "" });

        navigate("/role");
        window.location.reload();
        if (closeedit) closeedit();
      },
      (error) => {
        console.error("Failed to delete permission:", error);
        notification.error({
          message: "Deletion Failed",
          description: error,
          placement: "topRight",
        });
        setDeleteConfirm({ visible: false, id: "" });
      }
    );
  };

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
    {
      title: "Action",
      key: "action",
      render: (_: any, record: { id: string }) => (
        <Button
          type="link"
          icon={<DeleteOutlined />}
          onClick={() => handleDeletePermission(record.id)}
          danger
        >
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Role Details"
        extra={
          <Button
            type="primary"
            onClick={() => setIsAddPermissionModalVisible(true)}
          >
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
        title="Confirm Deletion"
        open={deleteConfirm.visible}
        onOk={handleConfirmDelete}
        onCancel={() => setDeleteConfirm({ visible: false, id: "" })}
        okText="Yes, delete it"
        okType="danger"
        cancelText="No, cancel"
      >
        <p>Are you sure you want to delete this permission from the role?</p>
      </Modal>

      <Modal
        title="Add Permission"
        open={isAddPermissionModalVisible}
        onCancel={() => setIsAddPermissionModalVisible(false)}
        footer={null}
        width={800}
        destroyOnClose
      >
        <AddPermission
          selectedRole={selectedRole}
          closeedit={() => setIsAddPermissionModalVisible(false)}
          onSuccess={() => {
            setIsAddPermissionModalVisible(false);
          }}
        />
      </Modal>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => ({
  selectedRole: ownProps.selectedRole,
});

const mapDispatchToProps = {
  removeRolePermission: actionCreators.removeRolePermission,
};

export default connect(mapStateToProps, mapDispatchToProps)(DetailRole);
