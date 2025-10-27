import React, { useEffect, useRef, useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  notification,
  Row,
  Col,
  AutoComplete,
  Spin,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/companyaccountActions";
import { COMPANY_ACCOUNT } from "../../../state/actions/actioncompanyaccount";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";

interface CompanyAccountFormValues {
  id?: string;
  companyId: string;
  accountName: string;
  logo:string;
  bankName: string;
  bankAccountNumber: string;
   daysUntilHardDelete: number;
}

// type SuccessCallback = (data?: any) => void;
// type ErrorCallback = (error: any) => void;

interface CreateCompanyAccountProps {
   viewMode: "new" | "edit";
  selectedCompanyAccount?: CompanyAccountFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createCompanyAccount: (
    data: COMPANY_ACCOUNT,
   onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCompanyAccount: (
    id: string,
    data: Partial<COMPANY_ACCOUNT>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCompany: (
 onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CompanyAccountFormValues = {
  companyId: "",
  accountName: "",
  bankName: "",
  bankAccountNumber: "", 
  logo:"",
   daysUntilHardDelete: 45,
};

const CreateCompany: React.FC<CreateCompanyAccountProps> = ({
  viewMode = "new",
  selectedCompanyAccount,
  closeedit,
  onSuccess,
  createCompanyAccount,
  updateCompanyAccount,
  fetchCompany,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CompanyAccountFormValues>(initialFieldValues);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCompanyLabel, setSelectedCompanyLabel] = useState<string>("");
  const [fetchCompanyOptions, setCompanyOptions] = useState<
    { value: string; label: string }[]
  >([]);

  // Fetch companies on component mount
  useEffect(() => {
    setIsLoading(true);
    fetchCompany(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((type: { id: string; name: string }) => ({
              value: type.id,
              label: type.name,
            }))
          : [];
        setCompanyOptions(options);
        setIsLoading(false);

        if (viewMode === "edit" && selectedCompanyAccount?.companyId) {
          const selectedOption = options.find(
            (option) => option.value === selectedCompanyAccount.companyId
          );
          if (selectedOption) {
            form.setFieldsValue({
              companyId: selectedOption.value,
            });
            setSelectedCompanyLabel(selectedOption.label);
          } else {
            console.warn(
              `Company ID ${selectedCompanyAccount.companyId} not found in options`
            );
          }
        }
      },
      (error) => {
        console.error("Error details:", error);
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch Company",
          placement: "topRight",
          duration: 4.5,
        });
        setCompanyOptions([]);
        setIsLoading(false);
      }
    );
  }, [fetchCompany, viewMode, selectedCompanyAccount, form, api]);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedCompanyAccount) {
      const transformedCompanyAccount: CompanyAccountFormValues = {
        id: selectedCompanyAccount.id,
        companyId: selectedCompanyAccount.companyId ?? "",
        accountName: selectedCompanyAccount.accountName ?? "",
        logo:selectedCompanyAccount.logo ?? "",
        bankName: selectedCompanyAccount.bankName ?? "",
        bankAccountNumber: selectedCompanyAccount.bankAccountNumber ?? "",
                daysUntilHardDelete: selectedCompanyAccount.daysUntilHardDelete ?? 45,
      };
      initialValues.current = transformedCompanyAccount;
      form.setFieldsValue(transformedCompanyAccount);
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedCompanyAccount]);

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

  const onFinish = async (values: CompanyAccountFormValues) => {
    try {
      const companyAccountData: COMPANY_ACCOUNT = {
        id: viewMode === "edit" && selectedCompanyAccount?.id ? selectedCompanyAccount.id : "",
        companyId: values.companyId,
        accountName: values.accountName,
        bankName: values.bankName,
        logo:values.logo,
        bankAccountNumber: values.bankAccountNumber,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createCompanyAccount(
          companyAccountData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedCompanyAccount?.id) {
        await updateCompanyAccount(
          selectedCompanyAccount.id,
          companyAccountData,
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

  const handleReset = () => {
     if (viewMode === "edit" && selectedCompanyAccount) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedCompanyAccount.id,
      });
      setSelectedCompanyLabel("");
    } else {
      form.setFieldsValue({
        ...initialFieldValues,
        id: generateTempId(),
      });
      setSelectedCompanyLabel("");
    }
  };

  const handleCompanyChange = (
    value: string,
    option:
      | { value: string; label: string }
      | { value: string; label: string }[]
  ) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    form.setFieldsValue({ companyId: value });
    setSelectedCompanyLabel(selectedOption.label);
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Company Account" : "Update Company Account"}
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
            <Form.Item
                name="accountName"
                label="Account Name"
                rules={[
                  { required: true, message: "Please input account name!" },
                  {
                    pattern: /^[a-zA-Z0-9\s]*$/,
                    message: "Please use only letters, numbers and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter account name" />
              </Form.Item>
              <Form.Item
                name="companyId"
                label="Company"
                rules={[
                  {
                    required: true,
                    message: "Please select a Company!",
                  },
                ]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={fetchCompanyOptions}
                    onSelect={handleCompanyChange}
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ companyId: "" });
                        setSelectedCompanyLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ companyId: option.value });
                        setSelectedCompanyLabel(option.label);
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
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No Company found"
                    }
                  />
                </Spin>
              </Form.Item>
              </Col>       
            <Col span={12}>
              <Form.Item
                name="bankName"
                label="Bank Name"
                rules={[
                  { required: true, message: "Please input bank name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter bank name" />
              </Form.Item>

              <Form.Item
                name="bankAccountNumber"
                label="Bank Account Number"
                rules={[
                  {
                    required: true,
                    message: "Please input bank account number!",
                  },
                  {
                    pattern: /^[0-9]*$/,
                    message: "Please use only numbers!",
                  },
                  {
                    min: 8,
                    message: "Account number must be at least 8 digits!",
                  },
                ]}
              >
                <Input placeholder="Enter bank account number" />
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
  createCompanyAccount: actionCreators.createCompanyAccount,
  updateCompanyAccount: actionCreators.updateCompanyAccount,
  fetchCompany: actionCompanyCreators.fetchCompany,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCompany);