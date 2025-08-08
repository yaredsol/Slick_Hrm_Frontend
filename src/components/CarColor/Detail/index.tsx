import React, { useState } from "react";
import { Card, Input, Row, Col, Tag } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

interface CarColorDetail {
  id: string;
  colorName: string;
  colorCode?: string;
  daysUntilHardDelete: number;
}

const DetailCarColor = ({ ...props }) => {
  const [selectedCarColor] = useState<CarColorDetail>(props.selectedCarColor);

  return (
    <div className="insidefrontcontainer">
      <Card 
        title="Car Color Details"
        extra={
          <CloseCircleOutlined 
            onClick={() => props.closeedit()} 
            style={{ cursor: 'pointer' }}
          />
        }
      >
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Color Name
              </label>
              <Input
                value={selectedCarColor.colorName}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            {/* <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Days Until Hard Delete
              </label>
              <Input
                value={selectedCarColor.daysUntilHardDelete}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div> */}
          </Col>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Color Code
              </label>
              <Input
                value={selectedCarColor.colorCode || 'Not specified'}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
              {selectedCarColor.colorCode && (
                <div style={{ marginTop: 8 }}>
                  <Tag 
                    color={selectedCarColor.colorCode} 
                    style={{ 
                      width: '100%', 
                      height: 30, 
                      textAlign: 'center',
                      lineHeight: '30px'
                    }}
                  >
                    Color Preview
                  </Tag>
                </div>
              )}
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default connect()(DetailCarColor);