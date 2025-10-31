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
  companyId?: string;
  companyAccountId?: string;
  transportPerformaId?: string;
  requestName: string;
  amount: number;
  reason: string;
  checkedStatus?: boolean;
  approvedStatus?: boolean;
  authorizedStatus?: boolean;
}

interface CreatePaymentRequestProps {
  closeedit: () => void;
  onSuccess?: () => void;
  createPaymentRequest: (
    data: PAYMENT_REQUEST,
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

const CreatePaymentRequest: React.FC<CreatePaymentRequestProps> = ({
  closeedit,
  onSuccess,
  createPaymentRequest,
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

  // Selected company for fetching accounts
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>("");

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
  }, [fetchCompany, api]);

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
  }, [fetchTransportPerforma, api]);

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
    setCompanyAccountOptions([]);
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
    form.setFieldsValue({ companyAccountId: value });
  };

  // Handle transport performa change
  const handleTransportPerformaChange = (value: string) => {
    form.setFieldsValue({ transportPerformaId: value });
  };

  const onFinish = async (values: PaymentRequestFormValues) => {
    try {
      const paymentRequestData: PAYMENT_REQUEST = {
        id: "", // Empty for create
        companyId: values.companyId,
        companyAccountId: values.companyAccountId,
        transportPerformaId: values.transportPerformaId,
        requestName: values.requestName,
        amount: values.amount,
        reason: values.reason,
      };

      await createPaymentRequest(
        paymentRequestData,
        () => {
          if (onSuccess) onSuccess();
          closeedit();
          handleReset();
        },
        handleError
      );
    } catch (error) {
      handleError(error);
    }
  };

  // Reset function
  const handleReset = () => {
    form.resetFields();
    setSelectedCompanyId("");
    setCompanyAccountOptions([]);
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title="Create Payment Request"
        extra={
          <Button
            type="text"
            icon={<CloseCircleOutlined />}
            onClick={() => {
              closeedit();
              handleReset();
            }}
          />
        }
      >
        <Form
          form={form}
          layout="vertical"
          className="formcss"
          onFinish={onFinish}
          initialValues={{
            requestName: "",
            amount: 0,
            reason: "",
          }}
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
                >
                  Submit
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
  createPaymentRequest: actionCreators.createPaymentRequest,
  fetchTransportPerforma:
    actionTransportPerformaCreators.fetchTransportPerforma,
  fetchCompany: actionCompanyCreators.fetchCompany,
  fetchByCompanyId: actionCompanyAccountCreators.fetchCompanyAccountByCompanyId,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreatePaymentRequest);
