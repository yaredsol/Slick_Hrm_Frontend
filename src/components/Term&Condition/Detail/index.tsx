import React, { useState } from "react";
import { Card, Col, Row, Input, Typography, Button } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

const { Text } = Typography;

interface TERM_AND_CONDITION {
  id: string;
  termandConditionDescription: string;
  daysUntilHardDelete: number;
}

interface TermAndConditionDetailProps {
  selectedTermAndCondition: TERM_AND_CONDITION;
  closeedit: () => void;
  viewMode?: "detail" | "edit";
}

const DetailTermAndCondition: React.FC<TermAndConditionDetailProps> = ({ 
  selectedTermAndCondition,
  closeedit,
  viewMode = "detail"  
}) => {
  const [termAndCondition] = useState<TERM_AND_CONDITION>(selectedTermAndCondition);

  return (
    <div className="insidefrontcontainer">
      <Card 
        title="Term & Condition Details"
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={closeedit}
          />
        }
      >
        <Row gutter={16}>
          <Col span={24}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Description
              </label>
              <Input.TextArea
                rows={2}
                value={termAndCondition.termandConditionDescription}
                readOnly={viewMode === "detail"}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
                bordered={true}
              />
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps)(DetailTermAndCondition);