import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import { TERM_AND_CONDITION } from "../../../state/actions/actionTerm&Condition";

interface TermAndConditionDetailProps {
  selectedTermAndCondition: TERM_AND_CONDITION;
   closeedit: () => void;
  viewMode: "detail";
}


const DetailTermAndCondition: React.FC<TermAndConditionDetailProps> = ({
  selectedTermAndCondition,
}) => {
  const [termAndCondition] = useState<TERM_AND_CONDITION>(
    selectedTermAndCondition
  );

  return (
    <div className="insidefrontcontainer">
      <Card title="Term and Condition Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Term Name
              </label>
              <Input
                value={termAndCondition.termName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Created By
              </label>
              <Input
                value={termAndCondition.createdBy}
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
                value={termAndCondition.daysUntilHardDelete}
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
              value={termAndCondition.description}
              readOnly
              style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
            />
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailTermAndCondition);
