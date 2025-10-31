import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  notification,
  Row,
  Col,
  Spin,
  Select,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/paymentrequestActions";
import { PAYMENT_REQUEST } from "../../../state/actions/actionPaymentRequest";
import * as actionTransportPerformaCreators from "../../../state/actionCreators/transportperformaAction";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";
import * as actionCompanyAccountCreators from "../../../state/actionCreators/companyaccountActions";

interface PaymentRequestFormValues {
  id: string;
  companyId?: string;
  companyAccountId?: string;
  transportPerformaId?: string;
  requestName: string;
  amount: number;
  reason: string;
  checkedStatus?: boolean;
  approvedStatus?: boolean;
  authorizedStatus?: boolean;
  daysUntilHardDelete?: number;
}

interface EditPaymentRequestProps {
  selectedPaymentRequest: PaymentRequestFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  updatePaymentRequest: (
    id: string,
    data: Partial<PAYMENT_REQUEST>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchTransportPerforma: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCompany: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchByCompanyId: (
    companyId: string,
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const EditPaymentRequest: React.FC<EditPaymentRequestProps> = ({
  selectedPaymentRequest,
  closeedit,
  onSuccess,
  updatePaymentRequest,
  fetchTransportPerforma,
  fetchCompany,
  fetchByCompanyId,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();

  // Options state
  const [transportPerformaOptions, setTransportPerformaOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [companyOptions, setCompanyOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [companyAccountOptions, setCompanyAccountOptions] = useState<
    { value: string; label: string }[]
  >([]);

  // Loading states
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingCompany, setIsLoadingCompany] = useState(false);
  const [isLoadingCompanyAccounts, setIsLoadingCompanyAccounts] =
    useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Track loaded state
  const [dataLoaded, setDataLoaded] = useState(false);

  // Selected values state
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>("");
  const [selectedCompanyAccountId, setSelectedCompanyAccountId] =
    useState<string>("");
  const [selectedTransportPerformaId, setSelectedTransportPerformaId] =
    useState<string>("");

  // Fetch companies on component mount
  useEffect(() => {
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
        setIsLoadingCompany(false);

        // Set selected company after options are loaded
        if (selectedPaymentRequest.companyId) {
          setSelectedCompanyId(selectedPaymentRequest.companyId);
        }
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch Companies",
          placement: "topRight",
        });
        setCompanyOptions([]);
        setIsLoadingCompany(false);
      }
    );
  }, [fetchCompany, api, selectedPaymentRequest]);

  // Fetch transport performa on component mount
  useEffect(() => {
    setIsLoading(true);
    fetchTransportPerforma(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((item: { id: string; invoiceNo: string }) => ({
              value: item.id,
              label: item.invoiceNo,
            }))
          : [];
        setTransportPerformaOptions(options);
        setIsLoading(false);

        // Set selected transport performa after options are loaded
        if (selectedPaymentRequest.transportPerformaId) {
          setSelectedTransportPerformaId(
            selectedPaymentRequest.transportPerformaId
          );
        }
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch Transport Performa",
          placement: "topRight",
        });
        setTransportPerformaOptions([]);
        setIsLoading(false);
      }
    );
  }, [fetchTransportPerforma, api, selectedPaymentRequest]);

  // Fetch company accounts when company is selected
  const fetchCompanyAccounts = (companyId: string) => {
    if (!companyId) {
      setCompanyAccountOptions([]);
      setIsLoadingCompanyAccounts(false);
      return;
    }

    setIsLoadingCompanyAccounts(true);
    fetchByCompanyId(
      companyId,
      (data) => {
        const options = Array.isArray(data)
          ? data.map((item: any) => ({
              value: item.id,
              label: item.accountNumber || item.accountName || item.id,
            }))
          : [];
        setCompanyAccountOptions(options);
        setIsLoadingCompanyAccounts(false);

        // Set selected company account after options are loaded
        if (selectedPaymentRequest.companyAccountId) {
          setSelectedCompanyAccountId(selectedPaymentRequest.companyAccountId);
        }
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch Company Accounts",
          placement: "topRight",
        });
        setCompanyAccountOptions([]);
        setIsLoadingCompanyAccounts(false);
      }
    );
  };

  // Initialize form with selected payment request data
  useEffect(() => {
    if (selectedPaymentRequest) {
      // Set form values
      form.setFieldsValue({
        companyId: selectedPaymentRequest.companyId,
        companyAccountId: selectedPaymentRequest.companyAccountId,
        transportPerformaId: selectedPaymentRequest.transportPerformaId,
        requestName: selectedPaymentRequest.requestName,
        amount: selectedPaymentRequest.amount,
        reason: selectedPaymentRequest.reason,
        checkedStatus: selectedPaymentRequest.checkedStatus,
        approvedStatus: selectedPaymentRequest.approvedStatus,
        authorizedStatus: selectedPaymentRequest.authorizedStatus,
      });

      // Set selected IDs
      setSelectedCompanyId(selectedPaymentRequest.companyId || "");
      setSelectedCompanyAccountId(
        selectedPaymentRequest.companyAccountId || ""
      );
      setSelectedTransportPerformaId(
        selectedPaymentRequest.transportPerformaId || ""
      );

      // Fetch company accounts if company is selected
      if (selectedPaymentRequest.companyId) {
        fetchCompanyAccounts(selectedPaymentRequest.companyId);
      }

      setDataLoaded(true);
    }
  }, [selectedPaymentRequest, form]);

  // Fetch company accounts when selected company changes
  useEffect(() => {
    if (selectedCompanyId) {
      fetchCompanyAccounts(selectedCompanyId);
    }
  }, [selectedCompanyId]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
    });
  };

  // Handle company change
  const handleCompanyChange = (value: string) => {
    setSelectedCompanyId(value);
    setSelectedCompanyAccountId("");
    form.setFieldsValue({
      companyId: value,
      companyAccountId: undefined, // Clear account when company changes
    });

    if (value) {
      fetchCompanyAccounts(value);
    }
  };

  // Handle company account change
  const handleCompanyAccountChange = (value: string) => {
    setSelectedCompanyAccountId(value);
    form.setFieldsValue({ companyAccountId: value });
  };

  // Handle transport performa change
  const handleTransportPerformaChange = (value: string) => {
    setSelectedTransportPerformaId(value);
    form.setFieldsValue({ transportPerformaId: value });
  };

  const onFinish = async (values: PaymentRequestFormValues) => {
    setSubmitting(true);
    try {
      const paymentRequestData: PAYMENT_REQUEST = {
        id: selectedPaymentRequest.id,
        companyId: values.companyId,
        companyAccountId: values.companyAccountId,
        transportPerformaId: values.transportPerformaId,
        requestName: values.requestName,
        amount: values.amount,
        reason: values.reason,
        checkedStatus: values.checkedStatus,
        approvedStatus: values.approvedStatus,
        authorizedStatus: values.authorizedStatus,
      };

      await updatePaymentRequest(
        selectedPaymentRequest.id,
        paymentRequestData,
        () => {
          if (onSuccess) onSuccess();
          closeedit();
        },
        handleError
      );
    } catch (error) {
      handleError(error);
    } finally {
      setSubmitting(false);
    }
  };

  // Reset function - reset to original values
  // Reset function - clear all fields to empty/default values
  const handleReset = () => {
    form.resetFields(); // This clears all form fields

    // Reset selected IDs to empty
    setSelectedCompanyId("");
    setSelectedCompanyAccountId("");
    setSelectedTransportPerformaId("");

    // Clear company account options
    setCompanyAccountOptions([]);
  };

  if (!dataLoaded) {
    return (
      <div className="insidefrontcontainer">
        <Card title="Update Payment Request">
          <div style={{ textAlign: "center", padding: "50px" }}>
            <Spin size="large" />
            <div style={{ marginTop: "16px" }}>
              Loading payment request data...
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title="Update Payment Request"
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={() => {
              closeedit();
            }}
          />
        }
      >
        <Form
          form={form}
          layout="vertical"
          className="formcss"
          onFinish={onFinish}
          key={selectedPaymentRequest.id} // Force re-render when payment request changes
        >
          <Row gutter={16}>
            <Col span={12}>
              {/* Company Field */}
              <Form.Item
                name="companyId"
                label="Company"
                rules={[{ required: true, message: "Please select company!" }]}
              >
                <Spin spinning={isLoadingCompany}>
                  <Select
                    value={selectedCompanyId || undefined}
                    onChange={handleCompanyChange}
                    placeholder="Select Company"
                    showSearch
                    filterOption={(input, option) =>
                      (option?.label ?? "")
                        .toLowerCase()
                        .includes(input.toLowerCase())
                    }
                    options={companyOptions}
                    disabled={isLoadingCompany}
                    notFoundContent={
                      isLoadingCompany ? "Loading..." : "No Company found"
                    }
                  />
                </Spin>
              </Form.Item>

              {/* Company Account Field */}
              <Form.Item
                name="companyAccountId"
                label="Company Account"
                rules={[
                  { required: true, message: "Please select company account!" },
                ]}
              >
                <Spin spinning={isLoadingCompanyAccounts}>
                  <Select
                    value={selectedCompanyAccountId || undefined}
                    onChange={handleCompanyAccountChange}
                    placeholder="Select Company Account"
                    showSearch
                    filterOption={(input, option) =>
                      (option?.label ?? "")
                        .toLowerCase()
                        .includes(input.toLowerCase())
                    }
                    options={companyAccountOptions}
                    disabled={isLoadingCompanyAccounts || !selectedCompanyId}
                    notFoundContent={
                      isLoadingCompanyAccounts
                        ? "Loading..."
                        : companyAccountOptions.length === 0
                        ? "No Company Account found"
                        : "No matching accounts"
                    }
                  />
                </Spin>
              </Form.Item>

              <Form.Item
                name="requestName"
                label="Request Name"
                rules={[
                  { required: true, message: "Please input request name!" },
                ]}
              >
                <Input placeholder="Enter request name" />
              </Form.Item>

              {/* Transport Performa Field */}
              <Form.Item
                name="transportPerformaId"
                label="Transport Performa"
                rules={[
                  {
                    required: true,
                    message: "Please select transport performa!",
                  },
                ]}
              >
                <Spin spinning={isLoading}>
                  <Select
                    value={selectedTransportPerformaId || undefined}
                    onChange={handleTransportPerformaChange}
                    placeholder="Select Transport Performa"
                    showSearch
                    filterOption={(input, option) =>
                      (option?.label ?? "")
                        .toLowerCase()
                        .includes(input.toLowerCase())
                    }
                    options={transportPerformaOptions}
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No Transport Performa found"
                    }
                  />
                </Spin>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="amount"
                label="Amount"
                rules={[
                  { required: true, message: "Please input amount!" },
                  {
                    type: "number",
                    min: 0,
                    message: "Amount must be positive",
                  },
                ]}
              >
                <InputNumber
                  style={{ width: "100%" }}
                  placeholder="Enter amount"
                  min={0}
                />
              </Form.Item>

              <Form.Item
                name="reason"
                label="Reason"
                rules={[{ required: true, message: "Please input reason!" }]}
              >
                <Input.TextArea
                  rows={4}
                  placeholder="Enter reason for payment request"
                />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{ marginRight: 8 }}
                  loading={submitting}
                >
                  Update
                </Button>
                <Button htmlType="button" onClick={handleReset}>
                  Reset
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

const mapActionsToProps = {
  updatePaymentRequest: actionCreators.updatePaymentRequest,
  fetchTransportPerforma:
    actionTransportPerformaCreators.fetchTransportPerforma,
  fetchCompany: actionCompanyCreators.fetchCompany,
  fetchByCompanyId: actionCompanyAccountCreators.fetchCompanyAccountByCompanyId,
};

export default connect(mapStateToProps, mapActionsToProps)(EditPaymentRequest);
