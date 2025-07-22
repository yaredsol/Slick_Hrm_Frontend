import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/controlleractionActions";
import { Card, Button, Input, Space, notification, Descriptions } from "antd";
import { CloseCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { CollectionQuery } from "../../../shared/models/collection-query.model";
import { CONTROLLERACTION } from "../../../state/actions/actionControllerAction";

interface ControllerActionDetailProps {
  selectedControllerAction?: CONTROLLERACTION;
  closeedit: () => void;
  fetchControllerActionById: (
    id: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => void;
  loading: boolean;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

const DetailControllerAction: React.FC<ControllerActionDetailProps> = ({
  selectedControllerAction,
  closeedit,
  fetchControllerActionById,
  loading,
}) => {
  const [controllerAction, setControllerAction] = useState<CONTROLLERACTION | undefined>(selectedControllerAction);
  const [api, contextHolder] = notification.useNotification();

  useEffect(() => {
    if (selectedControllerAction?.id && !selectedControllerAction.contolleractionName) {
      // If we have an ID but missing details, fetch the full record
      fetchControllerActionById(
        selectedControllerAction.id,
        () => {},
        (error) => showNotification("error", error)
      );
    } else {
      setControllerAction(selectedControllerAction);
    }
  }, [selectedControllerAction]);

  const showNotification = (type: "success" | "error", message: string) => {
    api[type]({
      message: type === "success" ? "Success" : "Error",
      description: message,
    });
  };

  return (
    <div className="appcontainer">
      {contextHolder}
      <Card
        title="Controller Action Details"
        extra={
          <CloseCircleOutlined 
            onClick={closeedit} 
            style={{ fontSize: '16px', color: '#ff4d4f', cursor: 'pointer' }}
          />
        }
        loading={loading}
      >
        {controllerAction ? (
          <Descriptions bordered column={1}>
            <Descriptions.Item label="Controller Action Name">
              {controllerAction.contolleractionName}
            </Descriptions.Item>
            <Descriptions.Item label="Address">
              {controllerAction.contolleractionAddress}
            </Descriptions.Item>
            <Descriptions.Item label="Company Name">
              {controllerAction.contolleractioncompanyName}
            </Descriptions.Item>
            <Descriptions.Item label="Days Until Hard Delete">
              {controllerAction.daysUntilHardDelete}
            </Descriptions.Item>
          </Descriptions>
        ) : (
          <p>No controller action selected</p>
        )}
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  loading: state.CONTROLLERACTION_REDUCER.loading,
});

const mapDispatchToProps = {
  fetchControllerActionById: actionCreators.fetchControllerActionById,
};

export default connect(mapStateToProps, mapDispatchToProps)(DetailControllerAction);