import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

interface ControllerActionDetail {
  id: string;
  contolleractionName: string;
  contolleractionAddress: string;
  contolleractioncompanyName: string;
  daysUntilHardDelete: number;
}

const DetailControllerAction = ({ ...props }) => {
  const [selectedControllerAction] = useState<ControllerActionDetail>(props.selectedControllerAction);

  return (
    <div className="insidefrontcontainer">
      <Card 
        title="Controller Action Details"
        extra={
          <CloseCircleOutlined 
            onClick={props.onClose} 
            style={{ fontSize: '16px', color: '#ff4d4f', cursor: 'pointer' }}
          />
        }
      >
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Controller Action Name
              </label>
              <Input
                value={selectedControllerAction.contolleractionName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Controller Action Address
              </label>
              <Input
                value={selectedControllerAction.contolleractionAddress}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Company Name
              </label>
              <Input
                value={selectedControllerAction.contolleractioncompanyName}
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
                value={selectedControllerAction.daysUntilHardDelete}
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

const mapStateToProps = (state: any) => ({

});

export default connect(mapStateToProps)(DetailControllerAction);