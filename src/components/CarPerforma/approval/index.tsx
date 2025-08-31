import React, { useEffect, useState } from "react";
import { Card, Form, Button, Input, Col, Row, Upload, Select } from "antd";
import { UploadOutlined, DownloadOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCarPerformaCreators from "../../../state/actionCreators/carperformaAction";
import { useNavigate } from "react-router-dom";
import { fileUrl } from "../../../AppURI"; // Import your fileUrl constant

const { Option } = Select;

interface CarItem {
  carId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  carName?: string;
}

interface CARPERFORMA {
  id: string;
  customerId?: string;
  onBehalfcompanyId: string;
  toCompanyIdId?: string;
  invoiceNumber?: string;
  customerName?: string;
  companyName?: string;
  status?: string;
  authorizedStatus?: boolean;
  approvedStatus?: boolean;
  checkedStatus?: boolean;
  authorizedBy?: string;
  approvedBy?: string;
  checkedBy?: string;
  cancellationPolicyIds?: string[];
  companyAccountIds?: string[];
  paymentMethodIds?: string[];
  specialInstructionIds?: string[];
  termAndConditionIds?: string[];
  carItems: CarItem[];
  rejectionReason?: string;
  approvalDocument?: File | string; // Changed from File to string for file path
}

interface ClientApprovalProps {
  selectedCarperforma: CARPERFORMA;
  closeApproval: () => void;
  updateCarPerforma: (
    id: string,
    data: Partial<CARPERFORMA>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const ClientApprovalCarPerforma: React.FC<ClientApprovalProps> = ({
  selectedCarperforma,
  updateCarPerforma,
  closeApproval,
}) => {
  const [form] = Form.useForm();
  const [showRejectionReason, setShowRejectionReason] = useState(false);
  const [showAttachment, setShowAttachment] = useState(false);
  const [fileList, setFileList] = useState<any[]>([]);
  const navigate = useNavigate();

  const isAlreadyApproved = selectedCarperforma.status === "true";
  const isStatusNull = selectedCarperforma.status === null;

  useEffect(() => {
    form.resetFields();
    setShowRejectionReason(false);
    setShowAttachment(false);
    setFileList([]);
  }, [form]);

  const handleSelectChange = (value: string) => {
    setShowRejectionReason(value === "false");
    setShowAttachment(value === "true");
  };

  const onFinish = async (values: any) => {
    const id = selectedCarperforma.id;
    if (!id) return;

    try {
      const updateData: Partial<CARPERFORMA> = {
        id: id,
        checkedStatus: selectedCarperforma.checkedStatus,
        authorizedStatus: selectedCarperforma.authorizedStatus,
        approvedStatus: selectedCarperforma.approvedStatus,
        rejectionReason:
          values.rejectionReason || selectedCarperforma.rejectionReason,
        status: values.status,
        customerId: selectedCarperforma.customerId,
        invoiceNumber: selectedCarperforma.invoiceNumber,
        toCompanyIdId: selectedCarperforma.toCompanyIdId,
        onBehalfcompanyId: selectedCarperforma.onBehalfcompanyId,
        companyAccountIds: selectedCarperforma.companyAccountIds,
        cancellationPolicyIds: selectedCarperforma.cancellationPolicyIds,
        paymentMethodIds: selectedCarperforma.paymentMethodIds,
        specialInstructionIds: selectedCarperforma.specialInstructionIds,
        termAndConditionIds: selectedCarperforma.termAndConditionIds,
        carItems: selectedCarperforma.carItems,
      };

      // Include PDF if uploaded (only for status null case)
      if (fileList.length > 0 && fileList[0].originFileObj) {
        updateData.approvalDocument = fileList[0].originFileObj as File;
      }

      await updateCarPerforma(
        id,
        updateData,
        () => {
          form.resetFields();
          setShowRejectionReason(false);
          setShowAttachment(false);
          setFileList([]);
          closeApproval();
          navigate("/carPerforma");
          window.location.reload();
        },
        (error: any) => {
          console.error("Approval update error:", error);
        }
      );
    } catch (error) {
      console.error("Unexpected error:", error);
    }
  };

  return (
    <div className="insidefrontcontainer">
      <Card
        title={
          isAlreadyApproved
            ? "Car Performa Client Approval Status and Attachment"
            : "Edit Car Performa Client Approval Status"
        }
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          {/* Show form only if status is null */}
          {isStatusNull && (
            <>
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item name="status" label="Status">
                    <Select
                      placeholder="Select status"
                      onChange={handleSelectChange}
                    >
                      <Option value="true">Approved</Option>
                      <Option value="false">Rejected</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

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
                  <Input.TextArea
                    rows={3}
                    placeholder="Enter rejection reason"
                  />
                </Form.Item>
              )}

              {showAttachment && (
                <Form.Item
                  name="approvalDocument"
                  label="Approval Document (PDF)"
                >
                  <Upload
                    beforeUpload={(file) => {
                      if (file.type !== "application/pdf") {
                        alert("You can only upload PDF files!");
                        return Upload.LIST_IGNORE;
                      }
                      if (file.size / 1024 / 1024 > 3) {
                        alert("File size must be smaller than 3MB!");
                        return Upload.LIST_IGNORE;
                      }
                      return false;
                    }}
                    fileList={fileList}
                    onChange={({ fileList }) => setFileList(fileList)}
                    maxCount={1}
                    accept="application/pdf"
                  >
                    <Button icon={<UploadOutlined />}>Upload PDF</Button>
                  </Upload>
                </Form.Item>
              )}
            </>
          )}

          {/* Show download only if status is true and document exists */}
          {isAlreadyApproved && selectedCarperforma.approvalDocument && (
            <Form.Item label="Approval Document">
              <Button
                icon={<DownloadOutlined />}
                type="primary"
                href={`${fileUrl}${selectedCarperforma.approvalDocument}`}
                target="_blank"
                download
              >
                Download Approval Document
              </Button>
            </Form.Item>
          )}

          {/* Show submit button only for status null */}
          {isStatusNull && (
            <Form.Item>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
              <Button style={{ marginLeft: 10 }} onClick={closeApproval}>
                Cancel
              </Button>
            </Form.Item>
          )}

          {/* Show close button only for status true */}
          {isAlreadyApproved && (
            <Form.Item>
              <Button onClick={closeApproval}>Close</Button>
            </Form.Item>
          )}
        </Form>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps, {
  updateCarPerforma: actionCarPerformaCreators.updateCarPerforma,
})(ClientApprovalCarPerforma);
