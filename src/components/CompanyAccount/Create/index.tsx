import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/companyaccountActions";
import { COMPANY_ACCOUNT } from "../../../state/actions/actioncompanyaccount";

interface CompanyAccountFormValues {
  ID?: string;
  CompanyId: string;
  AccountName: string;
  BankName: string;
  BankAccountNumber: string;
  DaysUntilHardDelete: number;
}

interface CreateCompanyAccountProps {
  viewMode: "new" | "edit";
  selectedAccount?: CompanyAccountFormValues;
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
}

const initialFieldValues: CompanyAccountFormValues = {
  CompanyId: "",
  AccountName: "",
  BankName: "",
  BankAccountNumber: "",
  DaysUntilHardDelete: 45,
};

const CreateCompanyAccount: React.FC<CreateCompanyAccountProps> = ({
  viewMode = "new",
  selectedAccount,
  closeedit,
  onSuccess,
  createCompanyAccount,
  updateCompanyAccount,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CompanyAccountFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedAccount) {
      initialValues.current = { ...selectedAccount };
      form.setFieldsValue(selectedAccount);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedAccount]);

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
      const accountData: COMPANY_ACCOUNT = {
        ID: viewMode === "edit" && selectedAccount?.ID ? selectedAccount.ID : "",
        CompanyId: values.CompanyId,
        AccountName: values.AccountName,
        BankName: values.BankName,
        BankAccountNumber: values.BankAccountNumber,
        DaysUntilHardDelete: values.DaysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createCompanyAccount(
          accountData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
          },
          handleError
        );
      } else if (selectedAccount?.ID) {
        await updateCompanyAccount(
          selectedAccount.ID,
          accountData,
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
    form.setFieldsValue(initialFieldValues);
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
                name="AccountName"
                label="Account Name"
                rules={[
                  { required: true, message: "Please input account name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter account name" />
              </Form.Item>

              <Form.Item
                name="BankAccountNumber"
                label="Bank Account Number"
                rules={[
                  { required: true, message: "Please input account number!" },
                  {
                    pattern: /^[A-Z0-9]*$/,
                    message: "Please use capital letters and numbers only!",
                  },
                ]}
              >
                <Input placeholder="Enter bank account number" />
              </Form.Item>

              <Form.Item
                name="CompanyId"
                label="Company ID"
                // rules={[
                //   { required: true, message: "Please input company ID!" },
                // ]}
              >
                <Input placeholder="Enter company ID" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="BankName"
                label="Bank Name"
                rules={[
                  { required: true, message: "Please input bank name!" },
                ]}
              >
                <Input placeholder="Enter bank name" />
              </Form.Item>

              <Form.Item
                name="DaysUntilHardDelete"
                label="Days Until Hard Delete"
                rules={[
                  {
                    required: true,
                    message: "Please enter days until hard delete!",
                  },
                  {
                    type: "number",
                    min: 0,
                    message: "Must be a positive number!",
                  },
                ]}
              >
                <Input
                  type="number"
                  placeholder="Enter days until hard delete"
                />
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
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCompanyAccount);