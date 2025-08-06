import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { connect } from "react-redux";
import { TASKACTION } from "../../../state/actions/actionTaskAction";

const DetailTaskAction = ({ ...props }) => {
  const [selectedTaskAction] = useState<TASKACTION>(props.selectedTaskAction);

  return (
    <div className="insidefrontcontainer">
      <Card title="Task Name Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Action Name
              </label>
              <Input
                value={selectedTaskAction.actionName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Action Description
              </label>
              <Input
                value={selectedTaskAction.actionDesciption}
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

export default connect()(DetailTaskAction);
