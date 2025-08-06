import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { connect } from "react-redux";
import { CONTROLLERACTION } from "../../../state/actions/actionControllerAction";

const DetailControllerAction = ({ ...props }) => {
  const [selectedControllerAction] = useState<CONTROLLERACTION>(
    props.selectedControllerAction
  );

  return (
    <div className="insidefrontcontainer">
      <Card title="Controller Action Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Action Name
              </label>
              <Input
                value={selectedControllerAction.actionName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Display Controller
              </label>
              <Input
                value={selectedControllerAction.displayController}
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

export default connect()(DetailControllerAction);
