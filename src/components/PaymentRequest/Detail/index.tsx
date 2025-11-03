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
  Select,
  notification,
} from "antd";
import { connect } from "react-redux";
import { PAYMENT_REQUEST } from "../../../state/actions/actionPaymentRequest";
import * as actionPaymentRequestCreators from "../../../state/actionCreators/paymentrequestActions";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";

interface PaymentRequest extends PAYMENT_REQUEST {
  id: string;
  companyId?: string;
  rejectionReason?: string;
}

interface DetailPaymentRequestProps {
  selectedPaymentRequest: PaymentRequest;
  closeedit: () => void;
  onSuccess?: () => void;
  fetchCompany: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updatePaymentRequest: (
    id: string,
    data: Partial<PAYMENT_REQUEST>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const DetailPaymentRequest: React.FC<DetailPaymentRequestProps> = ({
  selectedPaymentRequest,
  closeedit,
  onSuccess,
  fetchCompany,
  updatePaymentRequest,
}) => {
  const [companyOptions, setCompanyOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [selectedCompanyLabel, setSelectedCompanyLabel] = useState<string>("");
  const [isLoadingCompany, setIsLoadingCompany] = useState(false);
  const [showRejectionReason, setShowRejectionReason] = useState(false);
  const [form] = Form.useForm();

  // Reset form when component mounts
  useEffect(() => {
    form.resetFields();
    setShowRejectionReason(false);
  }, [form]);

  // Handle select change for rejection
  const handleSelectChange = (value: boolean) => {
    setShowRejectionReason(value === false);
  };

  // Form submission handler
  const onFinish = async (values: any) => {
    const id = selectedPaymentRequest.id;

    if (!id) return;

    try {
      await updatePaymentRequest(
        id,
        {
          ...selectedPaymentRequest,
          id,
          checkedStatus:
            values.checkedStatus !== undefined
              ? values.checkedStatus
              : selectedPaymentRequest.checkedStatus,
          authorizedStatus:
            values.authorizedStatus !== undefined
              ? values.authorizedStatus
              : selectedPaymentRequest.authorizedStatus,
          approvedStatus:
            values.approvedStatus !== undefined
              ? values.approvedStatus
              : selectedPaymentRequest.approvedStatus,
          rejectionReason: values.rejectionReason || "",
        },
        () => {
          // Show success notification
          notification.success({
            message: "Success",
            description: "Payment request status updated successfully!",
          });
          form.resetFields();
          setShowRejectionReason(false);
          onSuccess?.();
          closeedit();
        },
        (error: any) => {
          // Show error notification
          notification.error({
            message: "Error",
            description:
              "Failed to update payment request status. Please try again.",
          });
        }
      );
    } catch (error: any) {
      // Show error notification
      notification.error({
        message: "Error",
        description: "An unexpected error occurred. Please try again.",
      });
    }
  };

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
      <Card title="Payment Request Details">
        <Row gutter={16}>
          <Col span={12}>
            {/* Company Field */}
            <div style={{ marginBottom: 16 }}>
              <label>
                <strong>Company</strong>
              </label>
              <Input
                value={selectedPaymentRequest.companyName}
                readOnly
                bordered
                style={{ background: "#f5f5f5" }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label>
                <strong>Company Account</strong>
              </label>
              <Input
                value={selectedPaymentRequest.companyAccountName}
                readOnly
                bordered
                style={{ background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>
                <strong>Request Name</strong>
              </label>
              <Input
                value={selectedPaymentRequest.requestName}
                readOnly
                bordered
                style={{ background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>
                <strong>Transport Performa ID</strong>
              </label>
              <Input
                value={selectedPaymentRequest.invoiceNumber || "N/A"}
                readOnly
                bordered
                style={{ background: "#f5f5f5" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label>
                <strong>Amount</strong>
              </label>
              <InputNumber
                value={selectedPaymentRequest.amount}
                readOnly
                style={{
                  width: "100%",
                  background: "#f5f5f5",
                  borderColor: "#d9d9d9",
                }}
                formatter={(value) =>
                  `ETB ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                }
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>
                <strong>Reason</strong>
              </label>
              <Input.TextArea
                rows={3}
                value={selectedPaymentRequest.reason}
                readOnly
                style={{ background: "#f5f5f5" }}
              />
            </div>

            {/* Display rejection reason if exists */}
            {selectedPaymentRequest.rejectionReason && (
              <div style={{ marginBottom: 16 }}>
                <label>
                  <strong>Rejection Reason</strong>
                </label>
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

        {/* Status Approval Form - Added this section */}
        <div
          style={{
            marginTop: 20,
            borderTop: "1px solid #d9d9d9",
            paddingTop: 20,
          }}
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            initialValues={{
              checkedStatus: undefined,
              authorizedStatus: undefined,
              approvedStatus: undefined,
            }}
          >
            <Row gutter={16}>
              {/* Checked Status - Show when all statuses are null */}
              {selectedPaymentRequest.checkedStatus === null &&
                selectedPaymentRequest.authorizedStatus === null &&
                selectedPaymentRequest.approvedStatus === null && (
                  <Col span={8}>
                    <Form.Item name="checkedStatus" label="Checked Status">
                      <Select
                        placeholder="Select status"
                        onChange={handleSelectChange}
                      >
                        <Select.Option value={true}>Checked</Select.Option>
                        <Select.Option value={false}>Rejected</Select.Option>
                      </Select>
                    </Form.Item>
                  </Col>
                )}

              {/* Authorized Status - Show when checked is true but authorized and approved are null */}
              {selectedPaymentRequest.checkedStatus === true &&
                selectedPaymentRequest.authorizedStatus === null &&
                selectedPaymentRequest.approvedStatus === null && (
                  <Col span={8}>
                    <Form.Item
                      name="authorizedStatus"
                      label="Authorized Status"
                    >
                      <Select
                        placeholder="Select status"
                        onChange={handleSelectChange}
                      >
                        <Select.Option value={true}>Authorized</Select.Option>
                        <Select.Option value={false}>Rejected</Select.Option>
                      </Select>
                    </Form.Item>
                  </Col>
                )}

              {/* Approved Status - Show when checked and authorized are true but approved is null */}
              {selectedPaymentRequest.checkedStatus === true &&
                selectedPaymentRequest.authorizedStatus === true &&
                selectedPaymentRequest.approvedStatus === null && (
                  <Col span={8}>
                    <Form.Item name="approvedStatus" label="Approved Status">
                      <Select
                        placeholder="Select status"
                        onChange={handleSelectChange}
                      >
                        <Select.Option value={true}>Approved</Select.Option>
                        <Select.Option value={false}>Rejected</Select.Option>
                      </Select>
                    </Form.Item>
                  </Col>
                )}
            </Row>

            {/* Rejection Reason Input */}
            {showRejectionReason && (
              <Form.Item
                name="rejectionReason"
                label="Rejection Reason"
                rules={[
                  {
                    required: true,
                    message: "Please provide a reason for rejection!",
                  },
                ]}
              >
                <Input.TextArea rows={3} placeholder="Enter rejection reason" />
              </Form.Item>
            )}

            {/* Submit Button - Only show when not fully approved and not rejected at any stage */}
            {selectedPaymentRequest.checkedStatus !== false &&
              selectedPaymentRequest.authorizedStatus !== false &&
              selectedPaymentRequest.approvedStatus !== false &&
              !(
                selectedPaymentRequest.checkedStatus === true &&
                selectedPaymentRequest.authorizedStatus === true &&
                selectedPaymentRequest.approvedStatus === true
              ) && (
                <Form.Item>
                  <Button type="primary" htmlType="submit">
                    Submit Status
                  </Button>
                </Form.Item>
              )}
          </Form>
        </div>

        <Button onClick={closeedit}>Back</Button>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => ({
  selectedPaymentRequest: ownProps.selectedPaymentRequest,
});

const mapActionsToProps = {
  fetchCompany: actionCompanyCreators.fetchCompany,
  updatePaymentRequest: actionPaymentRequestCreators.updatePaymentRequest,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(DetailPaymentRequest);
