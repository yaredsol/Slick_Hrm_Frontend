import React from "react";
import { Card, Col, Row, Input, Select, Button } from "antd";
import { connect } from "react-redux";
import { CARPERFORMA } from "../../../state/actions/actionCarPerforma";
import { CloseCircleOutlined } from "@ant-design/icons";

interface DetailCarPerformaProps {
  selectedCarPerforma: CARPERFORMA;
  closeEdit: () => void;  // Changed to camelCase and made required
  viewMode?: string;
}

const statusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'completed', label: 'Completed' },
];

const DetailCarPerforma: React.FC<DetailCarPerformaProps> = ({ 
  selectedCarPerforma, 
  closeEdit,
  viewMode 
}) => {
  return (
    <div className="insidefrontcontainer">
      <Card
        title="Car Performa Details"
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={closeEdit}
          />
        }
      >
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Customer ID</label>
              <Input
                value={selectedCarPerforma.customerId}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Invoice Number</label>
              <Input
                value={selectedCarPerforma.invoiceNumber}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Status</label>
              <Select
                value={selectedCarPerforma.status}
                options={statusOptions}
                disabled
                style={{ width: '100%', background: "#f5f5f5" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Authorized By</label>
              <Input
                value={selectedCarPerforma.authorizedBy}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Approved By</label>
              <Input
                value={selectedCarPerforma.approvedBy}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Checked By</label>
              <Input
                value={selectedCarPerforma.checkedBy}
                readOnly
                bordered={true}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Days Until Hard Delete</label>
              <Input
                value={selectedCarPerforma.daysUntilHardDelete}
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

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps)(DetailCarPerforma);