import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { connect } from "react-redux";

interface SpecialInstructionDetail {
  id: string;
  instructionName: string;
  instructionDescription: string;
  companyName: string;
  daysUntilHardDelete: number;
}

interface DetailSpecialInstructionProps {
  selectedSpecialInstruction: SpecialInstructionDetail;
  closeedit: () => void;
  viewMode: "detail";
}

const DetailSpecialInstruction = ({
  selectedSpecialInstruction,
}: DetailSpecialInstructionProps) => {
  const [instruction] = useState<SpecialInstructionDetail>(selectedSpecialInstruction);

  return (
    <div className="insidefrontcontainer">
      <Card title="Special Instruction Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Instruction Name
              </label>
              <Input
                value={instruction.instructionName}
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
                value={instruction.companyName}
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
                value={instruction.daysUntilHardDelete}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <label style={{ display: "block", marginBottom: 4 }}>
              Instruction Description
            </label>
            <Input.TextArea
              rows={6}
              value={instruction.instructionDescription}
              readOnly
              style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
            />
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailSpecialInstruction);
