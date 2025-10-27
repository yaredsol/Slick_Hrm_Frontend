import React, { useState, useEffect } from "react";
import {
  Card,
  Col,
  Row,
  Input,
  InputNumber,
  Form,
  Button,
  AutoComplete,
  Spin,
} from "antd";
import { connect } from "react-redux";
import { PAYMENT_REQUEST } from "../../../state/actions/actionPaymentRequest";
import * as actionPaymentRequestCreators from "../../../state/actionCreators/paymentrequestActions";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";

interface PaymentRequest extends PAYMENT_REQUEST {
  id: string;
  companyId?: string;
}

interface DetailPaymentRequestProps {
  selectedPaymentRequest: PaymentRequest;
  closeedit: () => void;
  fetchCompany: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const DetailPaymentRequest: React.FC<DetailPaymentRequestProps> = ({
  selectedPaymentRequest,
  closeedit,
  fetchCompany,
}) => {
  const [companyOptions, setCompanyOptions] = useState<{ value: string; label: string }[]>([]);
  const [selectedCompanyLabel, setSelectedCompanyLabel] = useState<string>("");
  const [isLoadingCompany, setIsLoadingCompany] = useState(false);

  
  useEffect(() => {
    if (selectedPaymentRequest?.companyId) {
      setIsLoadingCompany(true);
      fetchCompany(
        (data) => {
          const options = Array.isArray(data)
            ? data.map((item: { id: string; name: string }) => ({
                value: item.id,
                label: item.name,
              }))
            : [];
          setCompanyOptions(options);
          
          
          const selectedCompany = options.find(
            (option) => option.value === selectedPaymentRequest.companyId
          );
          if (selectedCompany) {
            setSelectedCompanyLabel(selectedCompany.label);
          }
          setIsLoadingCompany(false);
        },
        (error) => {
          console.error("Failed to fetch company data:", error);
          setIsLoadingCompany(false);
        }
      );
    }
  }, [fetchCompany, selectedPaymentRequest?.companyId]);

  return (
    <div className="insidefrontcontainer">
      <Card 
        title="Payment Request Details"
        extra={
          <Button onClick={closeedit}>
            Back
          </Button>
        }
      >
        <Row gutter={16}>
          <Col span={12}>
            {/* Company Field */}
            <div style={{ marginBottom: 16 }}>
              <label><strong>Company</strong></label>
              <Spin spinning={isLoadingCompany}>
                <AutoComplete
                  value={selectedCompanyLabel || "N/A"}
                  disabled
                  style={{ 
                    width: "100%", 
                    background: "#f5f5f5",
                    color: "rgba(0, 0, 0, 0.85)"
                  }}
                  options={companyOptions}
                  placeholder="No company selected"
                />
              </Spin>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label><strong>Request Name</strong></label>
              <Input
                value={selectedPaymentRequest.requestName}
                readOnly
                bordered
                style={{ background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label><strong>Transport Performa ID</strong></label>
              <Input
                value={selectedPaymentRequest.transportPerformaId || "N/A"}
                readOnly
                bordered
                style={{ background: "#f5f5f5" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label><strong>Amount</strong></label>
              <InputNumber
                value={selectedPaymentRequest.amount}
                readOnly
                style={{
                  width: "100%",
                  background: "#f5f5f5",
                  borderColor: "#d9d9d9",
                }}
                formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label><strong>Reason</strong></label>
              <Input.TextArea
                rows={3}
                value={selectedPaymentRequest.reason}
                readOnly
                style={{ background: "#f5f5f5" }}
              />
            </div>

            {/* Status Display */}
            <div style={{ marginBottom: 16 }}>
              <label><strong>Status</strong></label>
              <div style={{ 
                padding: '12px', 
                background: '#f5f5f5', 
                borderRadius: '4px',
                border: '1px solid #d9d9d9'
              }}>
                <div style={{ marginBottom: '8px' }}>
                  <strong>Checked:</strong> {selectedPaymentRequest.checkedStatus === null ? 'Pending' : selectedPaymentRequest.checkedStatus ? 'Approved' : 'Rejected'}
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <strong>Authorized:</strong> {selectedPaymentRequest.authorizedStatus === null ? 'Pending' : selectedPaymentRequest.authorizedStatus ? 'Approved' : 'Rejected'}
                </div>
                <div>
                  <strong>Approved:</strong> {selectedPaymentRequest.approvedStatus === null ? 'Pending' : selectedPaymentRequest.approvedStatus ? 'Approved' : 'Rejected'}
                </div>
              </div>
            </div>

            {/* Display rejection reason if exists */}
            {selectedPaymentRequest.rejectionReason && (
              <div style={{ marginBottom: 16 }}>
                <label><strong>Rejection Reason</strong></label>
                <Input.TextArea
                  rows={2}
                  value={selectedPaymentRequest.rejectionReason}
                  readOnly
                  style={{ background: "#f5f5f5" }}
                />
              </div>
            )}
          </Col>
        </Row>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => ({
  selectedPaymentRequest: ownProps.selectedPaymentRequest,
});

const mapActionsToProps = {
  fetchCompany: actionCompanyCreators.fetchCompany,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(DetailPaymentRequest);