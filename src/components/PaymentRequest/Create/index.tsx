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
  Checkbox,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/paymentrequestActions";
import { PAYMENT_REQUEST } from "../../../state/actions/actionPaymentRequest";
import * as actionTransportPerformaCreators from "../../../state/actionCreators/transportperformaAction";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";
import * as actionCompanyAccountCreators from "../../../state/actionCreators/companyaccountActions";
import { CollectionQuery } from "../../../shared/models/collection-query.model";

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

interface PaymentRequestFormValues {
  id?: string;
  companyId?: string;
  companyAccountId?: string;
  transportPerformaId: string;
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
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  updatePaymentRequest: (
    id: string,
    data: Partial<PAYMENT_REQUEST>,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchTransportPerforma: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCompany: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllCompanyAccounts: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback,
    request: CollectionQuery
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
  fetchAllCompanyAccounts,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<PaymentRequestFormValues>(initialFieldValues);
  const [transportPerformaOptions, setTransportPerformaOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [companyOptions, setCompanyOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [companyAccountOptions, setCompanyAccountOptions] = useState<
    { value: string; label: string; companyId: string }[]
  >([]);
  const [filteredCompanyAccountOptions, setFilteredCompanyAccountOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingCompany, setIsLoadingCompany] = useState(false);
  const [isLoadingCompanyAccounts, setIsLoadingCompanyAccounts] = useState(false);
  const [selectedTransportPerformaLabel, setSelectedTransportPerformaLabel] =
    useState<string>("");
  const [selectedCompanyLabel, setSelectedCompanyLabel] = useState<string>("");
  const [selectedCompanyAccountLabel, setSelectedCompanyAccountLabel] = useState<string>("");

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

        if (viewMode === "edit" && selectedPaymentRequest?.companyId) {
          const selectedOption = options.find(
            (option) => option.value === selectedPaymentRequest.companyId
          );
          if (selectedOption) {
            form.setFieldsValue({
              companyId: selectedOption.value,
            });
            setSelectedCompanyLabel(selectedOption.label);
          }
        }
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch Companies",
          placement: "topRight",
          duration: 4.5,
        });
        setCompanyOptions([]);
        setIsLoadingCompany(false);
      }
    );
  }, [fetchCompany, viewMode, selectedPaymentRequest, form, api]);

  // Fetch company accounts
  useEffect(() => {
    setIsLoadingCompanyAccounts(true);
    const request: CollectionQuery = {
      pageNumber: 1,
      pageSize: 1000,
      filters: []
    };

    fetchAllCompanyAccounts(
      () => {
        setIsLoadingCompanyAccounts(false);
      },
      (error) => {
        api.error({
          message: "Error",
          description: error || "Failed to fetch Company Accounts",
          placement: "topRight",
          duration: 4.5,
        });
        setCompanyAccountOptions([]);
        setFilteredCompanyAccountOptions([]);
        setIsLoadingCompanyAccounts(false);
      },
      request
    );
  }, [fetchAllCompanyAccounts, api]);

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

        if (
          viewMode === "edit" &&
          selectedPaymentRequest?.transportPerformaId
        ) {
          const selectedOption = options.find(
            (option) =>
              option.value === selectedPaymentRequest.transportPerformaId
          );
          if (selectedOption) {
            form.setFieldsValue({
              transportPerformaId: selectedOption.value,
            });
            setSelectedTransportPerformaLabel(selectedOption.label);
          }
        }
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch Transport Performa",
          placement: "topRight",
          duration: 4.5,
        });
        setTransportPerformaOptions([]);
        setIsLoading(false);
      }
    );
  }, [fetchTransportPerforma, viewMode, selectedPaymentRequest, form, api]);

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
      duration: 4.5,
    });
  };

  // Handle company change - filter company accounts
  const handleCompanyChange = (
    value: string,
    option:
      | { value: string; label: string }
      | { value: string; label: string }[]
  ) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    form.setFieldsValue({ 
      companyId: value,
      companyAccountId: ""
    });
    setSelectedCompanyLabel(selectedOption.label);
    setSelectedCompanyAccountLabel("");

    // Filter company accounts based on selected company
    if (value) {
      const filtered = companyAccountOptions.filter(acc => acc.companyId === value);
      setFilteredCompanyAccountOptions(filtered);
    } else {
      setFilteredCompanyAccountOptions([]);
    }
  };

  // Handle company account change
  const handleCompanyAccountChange = (
    value: string,
    option:
      | { value: string; label: string }
      | { value: string; label: string }[]
  ) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    form.setFieldsValue({ companyAccountId: value });
    setSelectedCompanyAccountLabel(selectedOption.label);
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
            form.resetFields();
            setSelectedTransportPerformaLabel("");
            setSelectedCompanyLabel("");
            setSelectedCompanyAccountLabel("");
            setFilteredCompanyAccountOptions([]);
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
            setSelectedTransportPerformaLabel("");
            setSelectedCompanyLabel("");
            setSelectedCompanyAccountLabel("");
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleReset = () => {
    if (viewMode === "edit" && selectedPaymentRequest) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedPaymentRequest.id,
      });
      setSelectedTransportPerformaLabel("");
      setSelectedCompanyLabel("");
      setSelectedCompanyAccountLabel("");
      setFilteredCompanyAccountOptions([]);
    } else {
      form.setFieldsValue({
        ...initialFieldValues,
        id: generateTempId(),
      });
      setSelectedTransportPerformaLabel("");
      setSelectedCompanyLabel("");
      setSelectedCompanyAccountLabel("");
      setFilteredCompanyAccountOptions([]);
    }
  };

  const handleTransportPerformaChange = (
    value: string,
    option:
      | { value: string; label: string }
      | { value: string; label: string }[]
  ) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    form.setFieldsValue({ transportPerformaId: value });
    setSelectedTransportPerformaLabel(selectedOption.label);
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
                  <AutoComplete
                    options={companyOptions}
                    onSelect={handleCompanyChange}
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ 
                          companyId: "",
                          companyAccountId: ""
                        });
                        setSelectedCompanyLabel("");
                        setSelectedCompanyAccountLabel("");
                        setFilteredCompanyAccountOptions([]);
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({
                          companyId: option.value,
                          companyAccountId: ""
                        });
                        setSelectedCompanyLabel(option.label);
                        setSelectedCompanyAccountLabel("");
                        
                      
                        const filtered = companyAccountOptions.filter(acc => acc.companyId === option.value);
                        setFilteredCompanyAccountOptions(filtered);
                      } else {
                        setSelectedCompanyLabel(value);
                      }
                    }}
                    value={selectedCompanyLabel}
                    placeholder="Select Company"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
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
                rules={[{ required: true, message: "Please select company account!" }]}
              >
                <Spin spinning={isLoadingCompanyAccounts}>
                  <AutoComplete
                    options={filteredCompanyAccountOptions}
                    onSelect={handleCompanyAccountChange}
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ companyAccountId: "" });
                        setSelectedCompanyAccountLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({
                          companyAccountId: option.value,
                        });
                        setSelectedCompanyAccountLabel(option.label);
                      } else {
                        setSelectedCompanyAccountLabel(value);
                      }
                    }}
                    value={selectedCompanyAccountLabel}
                    placeholder="Select Company Account"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoadingCompanyAccounts || !form.getFieldValue("companyId")}
                    notFoundContent={
                      !form.getFieldValue("companyId") 
                        ? "Please select a company first" 
                        : filteredCompanyAccountOptions.length === 0 
                        ? "No company accounts found for this company" 
                        : "No company accounts found"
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
                  <AutoComplete
                    options={transportPerformaOptions}
                    onSelect={handleTransportPerformaChange}
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ transportPerformaId: "" });
                        setSelectedTransportPerformaLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({
                          transportPerformaId: option.value,
                        });
                        setSelectedTransportPerformaLabel(option.label);
                      } else {
                        setSelectedTransportPerformaLabel(value);
                      }
                    }}
                    value={selectedTransportPerformaLabel}
                    placeholder="Select Transport Performa"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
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
  fetchAllCompanyAccounts: actionCompanyAccountCreators.fetchAllCompanyAccounts,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreatePaymentRequest);