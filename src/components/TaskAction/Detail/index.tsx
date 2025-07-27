import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { connect } from "react-redux";

interface TASKACTION {
  id: number;
  actionName: string;
  actionDesciption?: string;
}

const DetailTaskAction = ({ ...props }) => {
  const [selectedTaskAction] = useState<TASKACTION>(props.selectedTaskAction);

  return (
    <div className="insidefrontcontainer">
      <Card title="Task Action Details">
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
          </Col>

          <Col span={12}>
            <label style={{ display: "block", marginBottom: 4 }}>
              Description
            </label>
            <Input.TextArea
              rows={4}
              value={selectedTaskAction.actionDesciption}
              readOnly
              style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
            />
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailTaskAction);
