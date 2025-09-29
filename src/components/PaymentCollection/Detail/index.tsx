import React from "react";
import { Card, Col, Row, Input, InputNumber, DatePicker, Select, AutoComplete } from "antd";
import { connect } from "react-redux";
import { PAYMENT_COLLECTION } from "../../../state/actions/actionPaymentCollection";

const { TextArea } = Input;

interface DetailPaymentCollectionProps {
  selectedPaymentCollection: PAYMENT_COLLECTION;
}

const DetailPaymentCollection: React.FC<DetailPaymentCollectionProps> = ({
  selectedPaymentCollection,
}) => {
  // Format amount for display
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  // Format status for display - updated for boolean values
  const formatStatus = (status: boolean | string) => {
    if (typeof status === 'boolean') {
      return status ? 'Confirm' : 'Not Confirm';
    }
    // Fallback for string values during transition
    switch (status) {
      case 'confirmed':
      case 'true':
        return 'Confirm';
      case 'not_confirmed':
      case 'false':
        return 'Not Confirm';
      default:
        return status?.toString() || 'Unknown';
    }
  };

  // Get status value for Select component
  const getStatusValue = (status: boolean | string) => {
    if (typeof status === 'boolean') {
      return status;
    }
    // Fallback for string values during transition
    return status === 'confirmed' || status === 'true';
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="insidefrontcontainer">
      <Card title="Payment Collection Details">
        <Row gutter={16}>
          <Col span={12}>
            {/* Company Information */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4, fontWeight: 500 }}>
                Company
              </label>
              <AutoComplete
                value={selectedPaymentCollection.companyName || selectedPaymentCollection.companyId}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>

            {/* Company Account */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4, fontWeight: 500 }}>
                Company Account
              </label>
              <Input
                value={selectedPaymentCollection.companyAccountId}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            {/* Amount */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4, fontWeight: 500 }}>
                Amount
              </label>
              <Input
                value={formatAmount(selectedPaymentCollection.amount)}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)", fontWeight: 600 }}
              />
            </div>

            {/* Status - Updated for boolean values */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4, fontWeight: 500 }}>
                Status
              </label>
              <Select
                value={getStatusValue(selectedPaymentCollection.status)}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              >
                <Select.Option value={true}>Confirm</Select.Option>
                <Select.Option value={false}>Not Confirm</Select.Option>
              </Select>
            </div>

            {/* Transport Performa */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4, fontWeight: 500 }}>
                Transport Performa
              </label>
              <Input
                value={selectedPaymentCollection.transportPerformaId}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>

          <Col span={12}>
            {/* Car Sale */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4, fontWeight: 500 }}>
                Car Sale
              </label>
              <Input
                value={selectedPaymentCollection.carSaleId}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            {/* Car Performa */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4, fontWeight: 500 }}>
                Car Performa
              </label>
              <Input
                value={selectedPaymentCollection.carPerformaId}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            {/* Settled Date */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4, fontWeight: 500 }}>
                Settled Date
              </label>
              <DatePicker
                value={selectedPaymentCollection.settledDate ? new Date(selectedPaymentCollection.settledDate) : null}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
                format="MMMM DD, YYYY"
              />
              <div style={{ marginTop: 4, fontSize: 12, color: "#666" }}>
                {formatDate(selectedPaymentCollection.settledDate)}
              </div>
            </div>

            {/* Slip Attachment */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4, fontWeight: 500 }}>
                Slip Attachment
              </label>
              <Input
                value={selectedPaymentCollection.slipAttachment || "No attachment"}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
              {selectedPaymentCollection.slipAttachment && (
                <div style={{ marginTop: 4, fontSize: 12, color: "#1890ff" }}>
                  <a href={selectedPaymentCollection.slipAttachment} target="_blank" rel="noopener noreferrer">
                    View Attachment
                  </a>
                </div>
              )}
            </div>

            {/* Days Until Hard Delete */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4, fontWeight: 500 }}>
                Days Until Hard Delete
              </label>
              <Input
                value={`${selectedPaymentCollection.daysUntilHardDelete} days`}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
        </Row>

        {/* Note - Full Width */}
        <Row gutter={16}>
          <Col span={24}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4, fontWeight: 500 }}>
                Note
              </label>
              <TextArea
                rows={3}
                value={selectedPaymentCollection.note || "No notes"}
                readOnly
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
        </Row>

        {/* Additional Information */}
        <Row gutter={16}>
          <Col span={24}>
            <div style={{ 
              padding: 16, 
              background: "#f9f9f9", 
              borderRadius: 6, 
              border: "1px solid #d9d9d9",
              marginTop: 16
            }}>
              <h4 style={{ marginBottom: 8, color: "#262626" }}>Payment Information</h4>
              <Row gutter={16}>
                <Col span={8}>
                  <div style={{ fontSize: 13, color: "#595959" }}>
                    <strong>Status:</strong> {formatStatus(selectedPaymentCollection.status)}
                  </div>
                </Col>
                <Col span={8}>
                  <div style={{ fontSize: 13, color: "#595959" }}>
                    <strong>Amount:</strong> {formatAmount(selectedPaymentCollection.amount)}
                  </div>
                </Col>
                <Col span={8}>
                  <div style={{ fontSize: 13, color: "#595959" }}>
                    <strong>Settled:</strong> {formatDate(selectedPaymentCollection.settledDate)}
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => {
  const selectedPaymentCollection: PAYMENT_COLLECTION = ownProps.selectedPaymentCollection;
  return {
    selectedPaymentCollection,
  };
};

export default connect(mapStateToProps)(DetailPaymentCollection);