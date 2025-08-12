import React, { useState } from "react";
import { Card, Descriptions, Col, Row, Input, Typography, Button } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

const { Text } = Typography;

interface CANCELLATIONPOLICY {
  id: string;
  cancilationPolicyDescription: string;
  daysUntilHardDelete: number;
}

interface CancellationPolicyDetailProps {
  selectedCancellationPolicy: CANCELLATIONPOLICY;
  closeedit: () => void;
  viewMode?: "detail" | "edit";
}

const DetailCancellationPolicy: React.FC<CancellationPolicyDetailProps> = ({ 
  selectedCancellationPolicy,
  closeedit,
  viewMode = "detail"  
}) => {
  const [cancellationPolicy] = useState<CANCELLATIONPOLICY>(selectedCancellationPolicy);

  return (
    <div className="insidefrontcontainer">
      <Card 
        title="Cancellation Policy Details"
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={closeedit}
          />
        }
      >
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Cancellation Policy Description
              </label>
              <Input
                value={cancellationPolicy.cancilationPolicyDescription}
                readOnly={viewMode === "detail"}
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

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps)(DetailCancellationPolicy);