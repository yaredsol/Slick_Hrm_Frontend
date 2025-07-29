import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { connect } from "react-redux";
import { TASKCONTROLLER } from "../../../state/actions/actionTaskController";

const DetailTaskController = ({ ...props }) => {
  const [selectedTaskController] = useState<TASKCONTROLLER>(props.selectedTaskController);

  return (
    <div className="insidefrontcontainer">
      <Card title="Task Controller Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Controller Name
              </label>
              <Input
                value={selectedTaskController.taskcontrollerName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Company Name
              </label>
              <Input
                value={selectedTaskController.taskcontrollercompanyName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Controller Address
              </label>
              <Input
                value={selectedTaskController.taskcontrollerAddress}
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
                value={selectedTaskController.daysUntilHardDelete}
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

export default connect()(DetailTaskController);