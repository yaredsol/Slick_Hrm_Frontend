import React, { useEffect, useState, useRef } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  notification,
  Row,
  Col,
  AutoComplete,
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
  id?: string;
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

interface CreatePaymentRequestProps {
  viewMode: "new" | "edit";
  selectedPaymentRequest?: PaymentRequestFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createPaymentRequest: (
    data: PAYMENT_REQUEST,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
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

const initialFieldValues: PaymentRequestFormValues = {
  companyId: "",
  companyAccountId: "",
  transportPerformaId: "",
  requestName: "",
  amount: 0,
  reason: "",
  checkedStatus: false,
  approvedStatus: false,
  authorizedStatus: false,
};

const CreatePaymentRequest: React.FC<CreatePaymentRequestProps> = ({
  viewMode = "new",
  selectedPaymentRequest,
  closeedit,
  onSuccess,
  createPaymentRequest,
  updatePaymentRequest,
  fetchTransportPerforma,
  fetchCompany,
  fetchByCompanyId,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<PaymentRequestFormValues>(initialFieldValues);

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

  // Selected values state
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>("");
  const [selectedCompanyAccountId, setSelectedCompanyAccountId] =
    useState<string>("");
  const [selectedTransportPerformaId, setSelectedTransportPerformaId] =
    useState<string>("");

  // Fetch companies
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

        // After companies are loaded, set the selected company in edit mode
        if (viewMode === "edit" && selectedPaymentRequest?.companyId) {
          const selectedCompany = options.find(
            (option) => option.value === selectedPaymentRequest.companyId
          );
          if (selectedCompany) {
            setSelectedCompanyId(selectedCompany.value);
          }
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
  }, [fetchCompany, api, viewMode, selectedPaymentRequest]);

  // Fetch transport performa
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

        // After transport performa are loaded, set the selected one in edit mode
        if (
          viewMode === "edit" &&
          selectedPaymentRequest?.transportPerformaId
        ) {
          const selectedPerforma = options.find(
            (option) =>
              option.value === selectedPaymentRequest.transportPerformaId
          );
          if (selectedPerforma) {
            setSelectedTransportPerformaId(selectedPerforma.value);
          }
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
  }, [fetchTransportPerforma, api, viewMode, selectedPaymentRequest]);

  // Fetch company accounts by company ID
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

        // After company accounts are loaded, set the selected one in edit mode
        if (viewMode === "edit" && selectedPaymentRequest?.companyAccountId) {
          const selectedAccount = options.find(
            (option) => option.value === selectedPaymentRequest.companyAccountId
          );
          if (selectedAccount) {
            setSelectedCompanyAccountId(selectedAccount.value);
          }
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

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedPaymentRequest) {
      const transformedPaymentRequest: PaymentRequestFormValues = {
        id: selectedPaymentRequest.id,
        companyId: selectedPaymentRequest.companyId,
        companyAccountId: selectedPaymentRequest.companyAccountId,
        transportPerformaId: selectedPaymentRequest.transportPerformaId,
        requestName: selectedPaymentRequest.requestName,
        amount: selectedPaymentRequest.amount,
        reason: selectedPaymentRequest.reason,
        checkedStatus: selectedPaymentRequest.checkedStatus,
        approvedStatus: selectedPaymentRequest.approvedStatus,
        authorizedStatus: selectedPaymentRequest.authorizedStatus,
      };

      initialValues.current = transformedPaymentRequest;
      form.setFieldsValue(transformedPaymentRequest);

      // Set selected IDs
      setSelectedCompanyId(selectedPaymentRequest.companyId || "");
      setSelectedCompanyAccountId(
        selectedPaymentRequest.companyAccountId || ""
      );
      setSelectedTransportPerformaId(
        selectedPaymentRequest.transportPerformaId || ""
      );

      // Fetch company accounts if we have a company ID
      if (selectedPaymentRequest.companyId) {
        fetchCompanyAccounts(selectedPaymentRequest.companyId);
      }
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedPaymentRequest]);

  const generateTempId = (): string => {
    return `temp-${Math.random().toString(36).substr(2, 9)}`;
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
    setSelectedCompanyAccountId("");
    setCompanyAccountOptions([]);
    form.setFieldsValue({
      companyId: value,
      companyAccountId: "",
    });

    // Fetch company accounts for the selected company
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
    try {
      const paymentRequestData: PAYMENT_REQUEST = {
        id:
          viewMode === "edit" && selectedPaymentRequest?.id
            ? selectedPaymentRequest.id
            : "",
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

      if (viewMode === "new") {
        await createPaymentRequest(
          paymentRequestData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            handleReset();
          },
          handleError
        );
      } else if (selectedPaymentRequest?.id) {
        await updatePaymentRequest(
          selectedPaymentRequest.id,
          paymentRequestData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    }
  };

  // Reset function
  const handleReset = () => {
    form.resetFields();
    setSelectedCompanyId("");
    setSelectedCompanyAccountId("");
    setSelectedTransportPerformaId("");
    setCompanyAccountOptions([]);
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={
          viewMode === "new"
            ? "Create Payment Request"
            : "Update Payment Request"
        }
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
                />
              </Form.Item>

              <Form.Item
                name="reason"
                label="Reason"
                rules={[{ required: true, message: "Please input reason!" }]}
              >
                <Input.TextArea rows={2} placeholder="Enter reason" />
              </Form.Item>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{ marginRight: 8 }}
                >
                  {viewMode === "new" ? "Submit" : "Update"}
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
  updatePaymentRequest: actionCreators.updatePaymentRequest,
  fetchTransportPerforma:
    actionTransportPerformaCreators.fetchTransportPerforma,
  fetchCompany: actionCompanyCreators.fetchCompany,
  fetchByCompanyId: actionCompanyAccountCreators.fetchCompanyAccountByCompanyId,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreatePaymentRequest);
