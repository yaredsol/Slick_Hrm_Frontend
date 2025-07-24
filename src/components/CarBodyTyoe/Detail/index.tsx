import React, { useState } from "react";
import { Card, Descriptions, Col, Row, Input, Typography, Button } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";

const { Text } = Typography;

interface CARBODYTYPE {
  id: string;
  carBodyTypeName: string;
  daysUntilHardDelete: number;
}

interface CarBodyTypeDetailProps {
  selectedCarBodyType: CARBODYTYPE;
  closeedit: () => void;
  viewMode?: "detail" | "edit";
}

const DetailCarBodyType: React.FC<CarBodyTypeDetailProps> = ({ 
  selectedCarBodyType,
  closeedit,
  viewMode = "detail"  
}) => {
  const [carBodyType] = useState<CARBODYTYPE>(selectedCarBodyType);

 
  return (
    <div className="insidefrontcontainer">
      <Card 
        title="Car Body Type Details"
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
                Car Body Type Name
              </label>
              <Input
                value={carBodyType.carBodyTypeName}
                readOnly={viewMode === "detail"}
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
          
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Days Until Hard Delete
              </label>
              <Input
                value={carBodyType.daysUntilHardDelete}
                readOnly={viewMode === "detail"}
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
        </Row>

        <Descriptions bordered column={1} size="small">
          <Descriptions.Item label="ID">
            <Text copyable>{carBodyType.id}</Text>
          </Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps)(DetailCarBodyType);
