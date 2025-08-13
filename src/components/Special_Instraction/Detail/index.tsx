import React, { useState } from "react";
import { Card, Col, Row, Input } from "antd";
import { connect } from "react-redux";
import { SPECIALINSTRUCTION } from "../../../state/actions/actionSpecialinstraction";

interface DetailSpecialInstructionProps {
  selectedSpecialInstruction: SPECIALINSTRUCTION;
}

const DetailSpecialInstruction: React.FC<DetailSpecialInstructionProps> = ({
  selectedSpecialInstruction: propSelectedInstruction,
}) => {
  const [selectedSpecialInstruction] = useState<SPECIALINSTRUCTION>(propSelectedInstruction);

  return (
    <div className="insidefrontcontainer">
      <Card title="Special Instruction Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Special Instruction
              </label>
              <Input.TextArea
                value={selectedSpecialInstruction.specialInstructionDescription}
                readOnly
                bordered
                style={{ 
                  background: "#f5f5f5", 
                  color: "rgba(0, 0, 0, 0.85)",
                  cursor: "not-allowed",
                  minHeight: "120px"
                }}
              />
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => {
  const selectedSpecialInstruction: SPECIALINSTRUCTION = ownProps.selectedSpecialInstruction;
  return { selectedSpecialInstruction };
};

export default connect(mapStateToProps)(DetailSpecialInstruction);