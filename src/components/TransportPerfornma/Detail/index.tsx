import React from "react";
import { Card, Col, Row, Input, AutoComplete, DatePicker, Select } from "antd";
import { connect } from "react-redux";
import { TRANSPORT_PERFORMA } from "../../../state/actions/actionTransportPerforma";
import dayjs from "dayjs";

interface DetailTransportPerformaProps {
  selectedTransportPerforma: TRANSPORT_PERFORMA;
  customerName: string;
  customerOptions: { value: string; label: string }[];
}

const statusOptions = [
  { value: "pending", label: "Pending" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

const DetailTransportPerforma: React.FC<DetailTransportPerformaProps> = ({
  selectedTransportPerforma,
  customerName,
  customerOptions,
}) => {
  return (
    <div className="insidefrontcontainer">
      <Card title="Transport Performa Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Customer
              </label>
              <AutoComplete
                options={customerOptions}
                value={customerName}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Pickup Address
              </label>
              <Input.TextArea
                rows={3}
                value={selectedTransportPerforma.pickupAddress}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Delivery Address
              </label>
              <Input.TextArea
                rows={3}
                value={selectedTransportPerforma.deliveryAddress}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Requested Pickup Date
              </label>
              <DatePicker
                value={dayjs(selectedTransportPerforma.requestedPickupDate)}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Delivery Deadline
              </label>
              <DatePicker
                value={dayjs(selectedTransportPerforma.deliveryDeadline)}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Payment Due Date
              </label>
              <DatePicker
                value={dayjs(selectedTransportPerforma.paymentDue)}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Invoice Number
              </label>
              <Input
                value={selectedTransportPerforma.invoiceNumber}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Status
              </label>
              <Select
                value={selectedTransportPerforma.status}
                options={statusOptions}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Authorized By
              </label>
              <Input
                value={selectedTransportPerforma.authorizedBy}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Approved By
              </label>
              <Input
                value={selectedTransportPerforma.approvedBy}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Checked By
              </label>
              <Input
                value={selectedTransportPerforma.checkedBy}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => {
  const selectedTransportPerforma: TRANSPORT_PERFORMA = ownProps.selectedTransportPerforma;

  const customerEntities = state.customer?.entities || {};
  const customer = customerEntities[selectedTransportPerforma.customerId];
  const customerName = customer ? customer.name : "Unknown Customer";

  const customerOptions = Object.values(customerEntities).map((cust: any) => ({
    value: cust.id,
    label: cust.name,
  }));

  return {
    selectedTransportPerforma,
    customerName,
    customerOptions,
  };
};

export default connect(mapStateToProps)(DetailTransportPerforma);