import React, { useState, useEffect } from "react";
import { Card, Descriptions, Col, Row, Input, Button } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/permissionActions";
import { PERMISSION } from "../../../state/actions/actionPermisson";

interface PermissionDetailProps {
  selectedPermission?: PERMISSION;
  closeedit: () => void;
  fetchPermissionById: (
    id: string,
    onSuccess: () => void,
    onError: (error: string) => void
  ) => void;
  loading: boolean;
}

const DetailPermission: React.FC<PermissionDetailProps> = ({
  selectedPermission,
  closeedit,
  fetchPermissionById,
  loading,
}) => {
  const [permission, setPermission] = useState<PERMISSION | undefined>(selectedPermission);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (selectedPermission?.id && !selectedPermission.permissionName) {
      // If we have an ID but missing details, fetch the full record
      setIsLoading(true);
      fetchPermissionById(
        selectedPermission.id,
        () => setIsLoading(false),
        () => setIsLoading(false)
      );
    } else {
      setPermission(selectedPermission);
    }
  }, [selectedPermission]);

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Permission Details"
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={closeedit}
          />
        }
        loading={isLoading || loading}
      >
        {permission ? (
          <Descriptions bordered column={1}>
            <Descriptions.Item label="Permission Name">
              <Input
                value={permission.permissionName}
                readOnly
                bordered={false}
                style={{ background: "transparent" }}
              />
            </Descriptions.Item>
            <Descriptions.Item label="Company Name">
              <Input
                value={permission.permissioncompanyName}
                readOnly
                bordered={false}
                style={{ background: "transparent" }}
              />
            </Descriptions.Item>
            <Descriptions.Item label="Address">
              <Input
                value={permission.permissionAddress}
                readOnly
                bordered={false}
                style={{ background: "transparent" }}
              />
            </Descriptions.Item>
            <Descriptions.Item label="Days Until Hard Delete">
              <Input
                value={permission.daysUntilHardDelete}
                readOnly
                bordered={false}
                style={{ background: "transparent" }}
              />
            </Descriptions.Item>
          </Descriptions>
        ) : (
          <p>No permission selected</p>
        )}
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  loading: state.PERMISSION_REDUCER.loading,
});

const mapDispatchToProps = {
  fetchPermissionById: actionCreators.fetchBranchById, 
};

export default connect(mapStateToProps, mapDispatchToProps)(DetailPermission);