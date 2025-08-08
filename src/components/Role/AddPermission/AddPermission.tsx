import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { Button, Card, Form, Select, notification, Spin, Alert } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { permissionActions } from "../../../state/actionCreators/permissionActions";
import { roleActions } from "../../../state/actionCreators/roleActions";
import { PERMISSION } from "../../../state/actions/actionPermisson";
import { useNavigate } from "react-router-dom";

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

interface AddPermissionProps {
  selectedRole: { id: string; permissionIds?: string[] };
  closeedit: () => void;
  entities: Record<string, PERMISSION>;
  activeIds: string[];
  loading: boolean;
  addRolePermissions: (
    data: { roleId: string; permissionIds: string[] },
    onSuccess?: SuccessCallback,
    onError?: ErrorCallback
  ) => void;
  fetchAllPermissions: (
    onSuccess?: SuccessCallback,
    onError?: ErrorCallback
  ) => void;
  onSuccess?: () => void;
}

const AddPermission: React.FC<AddPermissionProps> = ({
  selectedRole,
  closeedit,
  entities,
  activeIds,
  loading,
  addRolePermissions,
  fetchAllPermissions,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const [selectedPermissionIds, setSelectedPermissionIds] = useState<string[]>(
    []
  );
  const [api, contextHolder] = notification.useNotification();
  const [permissionsLoading, setPermissionsLoading] = useState(true);
  const [permissionsError, setPermissionsError] = useState<string | null>(null);
  const navigate = useNavigate();

  const availablePermissions = activeIds
    .map((id) => entities[id])
    .filter(Boolean)
    .filter(
      (permission) => !selectedRole.permissionIds?.includes(permission.id)
    );

  useEffect(() => {
    setPermissionsLoading(true);
    fetchAllPermissions(
      () => setPermissionsLoading(false),
      (error) => {
        setPermissionsLoading(false);
        setPermissionsError(error);
        api.error({
          message: "Failed to load permissions",
          description: error,
          placement: "topRight",
        });
      }
    );
  }, [fetchAllPermissions, api]);

  const handleSubmit = () => {
    form
      .validateFields()
      .then(() => {
        const payload = {
          roleId: selectedRole.id,
          permissionIds: selectedPermissionIds,
        };

        addRolePermissions(
          payload,
          () => {
            api.success({
              message: "Permissions added successfully!",
              placement: "topRight",
            });
            form.resetFields();
            setSelectedPermissionIds([]);
            onSuccess?.();
            navigate("/role");
            window.location.reload();
          },
          (error) => {
            api.error({
              message: "Failed to add permissions",
              description: error,
              placement: "topRight",
            });
          }
        );
      })
      .catch(console.error);
  };

  return (
    <div className="appcontainer">
      {contextHolder}
      <Card
        title="Add Permission"
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={closeedit}
          />
        }
      >
        {permissionsLoading ? (
          <div style={{ textAlign: "center", padding: "24px" }}>
            <Spin tip="Loading permissions..." />
          </div>
        ) : permissionsError ? (
          <Alert
            message="Error loading permissions"
            description={permissionsError}
            type="error"
            showIcon
          />
        ) : availablePermissions.length === 0 ? (
          <Alert
            message="No permissions available to add"
            description="All permissions are already assigned to this role."
            type="warning"
            showIcon
          />
        ) : (
          <Form form={form} layout="vertical">
            <Form.Item
              name="permissionIds"
              label="Select Permissions"
              rules={[
                {
                  required: true,
                  message: "Please select at least one permission",
                },
              ]}
            >
              <Select
                mode="multiple"
                placeholder="Select permissions"
                options={availablePermissions.map((p) => ({
                  label: p.permissionTitle,
                  value: p.id,
                }))}
                onChange={setSelectedPermissionIds}
                optionFilterProp="label"
                showSearch
                style={{ width: "100%" }}
              />
            </Form.Item>

            <Form.Item>
              <Button type="primary" loading={loading} onClick={handleSubmit}>
                {loading ? "Adding..." : "Add Permissions"}
              </Button>
            </Form.Item>
          </Form>
        )}
      </Card>
    </div>
  );
};

interface StateProps {
  PERMISSION_REDUCER: {
    entities: Record<string, PERMISSION>;
    activeIds: string[];
    loading: boolean;
  };
  role: {
    loading: boolean;
  };
}

const mapStateToProps = (state: StateProps) => ({
  entities: state.PERMISSION_REDUCER.entities,
  activeIds: state.PERMISSION_REDUCER.activeIds,
  loading: state.role?.loading ?? false,
});

const mapDispatchToProps = {
  addRolePermissions: (
    data: { roleId: string; permissionIds: string[] },
    onSuccess: SuccessCallback = () => {},
    onError: ErrorCallback = (error) => console.error(error)
  ) => roleActions.addRolePermissions(data, onSuccess, onError),

  fetchAllPermissions: (
    onSuccess: SuccessCallback = () => {},
    onError: ErrorCallback = (error) => console.error(error)
  ) => permissionActions.fetchAll(onSuccess, onError),
};

export default connect(mapStateToProps, mapDispatchToProps)(AddPermission);
