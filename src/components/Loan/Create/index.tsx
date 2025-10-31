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
  Select,
  Spin,
  Upload,
} from "antd";
import { CloseCircleOutlined, UploadOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/loanActions";
import * as actionCompanyAccountCreators from "../../../state/actionCreators/companyaccountActions";
import type { UploadFile, UploadProps } from "antd/es/upload/interface";
import { fileUrl } from "../../../AppURI";
interface LoanFormValues {
  id?: string;
  companyAccountId: string;
  amount: number;
  loanFrom: string;
  sleepAttachment?: File | string;
}

interface CreateLoanProps {
  viewMode: "new" | "edit";
  selectedLoan?: LoanFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createLoan: (
    data: FormData,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateLoan: (
    id: string,
    data: FormData,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCompanyAccounts: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: LoanFormValues = {
  companyAccountId: "",
  amount: 0,
  loanFrom: "",
  sleepAttachment: undefined,
};

const CreateLoan: React.FC<CreateLoanProps> = ({
  viewMode = "new",
  selectedLoan,
  closeedit,
  onSuccess,
  createLoan,
  updateLoan,
  fetchCompanyAccounts,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<LoanFormValues>(initialFieldValues);
  const [companyAccounts, setCompanyAccounts] = useState<
    { value: string; label: string }[]
  >([]);
  const [selectedCompanyAccountLabel, setSelectedCompanyAccountLabel] =
    useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  // Fetch company accounts
  useEffect(() => {
    setIsLoading(true);
    fetchCompanyAccounts(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((acc: { id: string; accountName: string }) => ({
              value: acc.id,
              label: acc.accountName,
            }))
          : [];
        setCompanyAccounts(options);
        setIsLoading(false);

        if (viewMode === "edit" && selectedLoan?.companyAccountId) {
          const selected = options.find(
            (o) => o.value === selectedLoan.companyAccountId
          );
          if (selected) {
            form.setFieldsValue({ companyAccountId: selected.value });
            setSelectedCompanyAccountLabel(selected.label);
          }
        }
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch company accounts",
          placement: "topRight",
        });
        setIsLoading(false);
      }
    );
  }, [fetchCompanyAccounts, selectedLoan, viewMode, form, api]);

  useEffect(() => {
    if (viewMode === "edit" && selectedLoan) {
      form.setFieldsValue({
        companyAccountId: selectedLoan.companyAccountId,
        amount: selectedLoan.amount,
        loanFrom: selectedLoan.loanFrom,
      });

      if ((selectedLoan.sleepAttachment as any).logoUrl) {
        setFileList([
          {
            uid: "-1",
            name: "sleepAttachment",
            status: "done",
            url: (selectedLoan.sleepAttachment as any).logoUrl,
          },
        ]);
      }
    } else {
      form.resetFields();
      setFileList([]);
    }
  }, [viewMode, selectedLoan, form]);

  const generateTempId = (): string =>
    `temp-${Math.random().toString(36).substr(2, 9)}`;

  const handleCompanyAccountChange = (value: string, option: any) => {
    if (!value) {
      form.setFieldsValue({ companyAccountId: "" });
      setSelectedCompanyAccountLabel("");
    } else if (!Array.isArray(option) && option) {
      form.setFieldsValue({ companyAccountId: option.value });
      setSelectedCompanyAccountLabel(option.label);
    } else {
      setSelectedCompanyAccountLabel(value);
    }
  };

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
    });
  };

  const onFinish = async (values: LoanFormValues) => {
    try {
      const loanData = new FormData();
      loanData.append("companyAccountId", values.companyAccountId);
      loanData.append("amount", (values.amount ?? 0).toString());
      loanData.append("loanFrom", values.loanFrom || "");

      if (fileList.length > 0 && fileList[0].originFileObj) {
        loanData.append("sleepAttachment", fileList[0].originFileObj as File);
      }

      if (viewMode === "new") {
        await createLoan(
          loanData,
          () => {
            api.success({ message: "Loan created successfully!" });
            onSuccess?.();
            closeedit();
            form.resetFields();
            setSelectedCompanyAccountLabel("");
            setFileList([]);
          },
          handleError
        );
      } else if (selectedLoan?.id) {
        await updateLoan(
          selectedLoan.id,
          loanData,
          () => {
            api.success({ message: "Loan updated successfully!" });
            onSuccess?.();
            closeedit();
            setSelectedCompanyAccountLabel("");
            setFileList([]);
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleReset = () => {
    form.resetFields();
    setSelectedCompanyAccountLabel("");
    setFileList([]);
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Loan" : "Update Loan"}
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
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="loanFrom"
                label="Loan From"
                rules={[
                  { required: true, message: "Please input loan source!" },
                ]}
              >
                <Input placeholder="Enter loan source" />
              </Form.Item>

              <Form.Item
                name="companyAccountId"
                label="Company Account"
                rules={[
                  { required: true, message: "Please select company account!" },
                ]}
              >
                <Spin spinning={isLoading}>
                  <Select
                    placeholder="Select Company Account"
                    value={selectedCompanyAccountLabel}
                    onChange={handleCompanyAccountChange}
                    options={companyAccounts}
                    allowClear
                  />
                </Spin>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="amount"
                label="Amount"
                rules={[
                  { required: true, message: "Please enter amount!" },
                  {
                    type: "number",
                    min: 1,
                    message: "Amount must be greater than 0!",
                  },
                ]}
              >
                <InputNumber
                  style={{ width: "100%" }}
                  placeholder="Enter amount"
                />
              </Form.Item>

              <Form.Item name="sleepAttachment" label="Slip Attachment">
                <Upload
                  beforeUpload={() => false}
                  fileList={fileList}
                  onChange={({ fileList }) => setFileList(fileList)}
                  maxCount={1}
                  accept="image/*"
                  listType="picture"
                >
                  <Button icon={<UploadOutlined />}>
                    Upload Image (max 1MB)
                  </Button>
                </Upload>

                {viewMode === "edit" && selectedLoan?.sleepAttachment && (
                  <div style={{ marginTop: 8 }}>
                    <img
                      src={`${fileUrl}${selectedLoan.sleepAttachment}`}
                      alt="Loan Slip"
                      style={{
                        maxWidth: 200,
                        maxHeight: 200,
                        objectFit: "contain",
                      }}
                    />
                  </div>
                )}
              </Form.Item>
            </Col>

            <Col span={24}>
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

const mapActionsToProps = {
  createLoan: actionCreators.createLoan,
  updateLoan: actionCreators.updateLoan,
  fetchCompanyAccounts: actionCompanyAccountCreators.fetchCompanyAccount,
};

export default connect(null, mapActionsToProps)(CreateLoan);
