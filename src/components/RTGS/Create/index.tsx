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
  Upload,
} from "antd";
import { CloseCircleOutlined, UploadOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/rtgsActions";
import * as actionCompanyAccountCreators from "../../../state/actionCreators/companyaccountActions";
import type { UploadFile, UploadProps } from "antd/es/upload/interface";
import { fileUrl } from "../../../AppURI";

interface RTGSFormValues {
  id?: string;
  fromCompanyAccountId: string;
  toCompanyAccountId: string;
  amount: number;
  sleepAttachment?: File | string;
}

interface CreateRTGSProps {
  viewMode: "new" | "edit";
  selectedRTGS?: RTGSFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createRTGS: (
    data: FormData,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateRTGS: (
    id: string,
    data: FormData,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllCompanyAccounts: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: RTGSFormValues = {
  fromCompanyAccountId: "",
  toCompanyAccountId: "",
  amount: 0,
  sleepAttachment: undefined,
};

const CreateRTGS: React.FC<CreateRTGSProps> = ({
  viewMode = "new",
  selectedRTGS,
  closeedit,
  onSuccess,
  createRTGS,
  updateRTGS,
  fetchAllCompanyAccounts,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<RTGSFormValues>(initialFieldValues);
  const [companyAccounts, setCompanyAccounts] = useState<
    { value: string; label: string }[]
  >([]);
  const [selectedFromAccountLabel, setSelectedFromAccountLabel] =
    useState<string>("");
  const [selectedToAccountLabel, setSelectedToAccountLabel] =
    useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  // Fetch company accounts
  useEffect(() => {
    setIsLoading(true);
    fetchAllCompanyAccounts(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((acc: { id: string; accountName: string }) => ({
              value: acc.id,
              label: acc.accountName,
            }))
          : [];
        setCompanyAccounts(options);
        setIsLoading(false);

        // Set initial values for edit mode after options are loaded
        if (viewMode === "edit" && selectedRTGS) {
          const fromAccount = options.find(
            (o) => o.value === selectedRTGS.fromCompanyAccountId
          );
          const toAccount = options.find(
            (o) => o.value === selectedRTGS.toCompanyAccountId
          );

          if (fromAccount) {
            setSelectedFromAccountLabel(fromAccount.label);
          }
          if (toAccount) {
            setSelectedToAccountLabel(toAccount.label);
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
  }, [fetchAllCompanyAccounts, selectedRTGS, viewMode, api]);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedRTGS) {
      const transformedRTGS: RTGSFormValues = {
        id: selectedRTGS.id,
        fromCompanyAccountId: selectedRTGS.fromCompanyAccountId ?? "",
        toCompanyAccountId: selectedRTGS.toCompanyAccountId ?? "",
        amount: selectedRTGS.amount ?? 0,
        sleepAttachment: selectedRTGS.sleepAttachment ?? undefined,
      };
      initialValues.current = transformedRTGS;
      form.setFieldsValue(transformedRTGS);

      // Set file list for attachment
      if (selectedRTGS.sleepAttachment) {
        setFileList([
          {
            uid: "-1",
            name: "sleepAttachment",
            status: "done",
            url: `${fileUrl}${selectedRTGS.sleepAttachment}`,
          },
        ]);
      }
    } else {
      form.setFieldsValue(initialFieldValues);
      setFileList([]);
      setSelectedFromAccountLabel("");
      setSelectedToAccountLabel("");
    }
  }, [form, viewMode, selectedRTGS]);

  const handleFromAccountChange = (
    value: string,
    option:
      | { value: string; label: string }
      | { value: string; label: string }[]
  ) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    if (!value) {
      form.setFieldsValue({ fromCompanyAccountId: "" });
      setSelectedFromAccountLabel("");
    } else if (selectedOption) {
      form.setFieldsValue({ fromCompanyAccountId: selectedOption.value });
      setSelectedFromAccountLabel(selectedOption.label);
    } else {
      setSelectedFromAccountLabel(value);
    }
  };

  const handleToAccountChange = (
    value: string,
    option:
      | { value: string; label: string }
      | { value: string; label: string }[]
  ) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    if (!value) {
      form.setFieldsValue({ toCompanyAccountId: "" });
      setSelectedToAccountLabel("");
    } else if (selectedOption) {
      form.setFieldsValue({ toCompanyAccountId: selectedOption.value });
      setSelectedToAccountLabel(selectedOption.label);
    } else {
      setSelectedToAccountLabel(value);
    }
  };

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
    });
  };

  const onFinish = async (values: RTGSFormValues) => {
    try {
      console.log("Form values:", values); // Debug log

      if (values.fromCompanyAccountId === values.toCompanyAccountId) {
        api.warning({
          message: "Invalid Account Selection",
          description: "From Account and To Account cannot be the same!",
          placement: "topRight",
        });
        return;
      }

      const rtgsData = new FormData();
      rtgsData.append("fromCompanyAccountId", values.fromCompanyAccountId);
      rtgsData.append("toCompanyAccountId", values.toCompanyAccountId);
      rtgsData.append("amount", (values.amount ?? 0).toString());
      if (fileList.length > 0 && fileList[0].originFileObj) {
        rtgsData.append("sleepAttachment", fileList[0].originFileObj as File);
      }

      if (viewMode === "new") {
        await createRTGS(
          rtgsData,
          () => {
            api.success({ message: "RTGS created successfully!" });
            onSuccess?.();
            closeedit();
            handleReset();
          },
          handleError
        );
      } else if (selectedRTGS?.id) {
        await updateRTGS(
          selectedRTGS.id,
          rtgsData,
          () => {
            api.success({ message: "RTGS updated successfully!" });
            onSuccess?.();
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
    setSelectedFromAccountLabel("");
    setSelectedToAccountLabel("");
    setFileList([]);
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create RTGS" : "Update RTGS"}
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
                name="fromCompanyAccountId"
                label="From Company Account"
                rules={[
                  { required: true, message: "Please select from account!" },
                ]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={companyAccounts}
                    onSelect={handleFromAccountChange}
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ fromCompanyAccountId: "" });
                        setSelectedFromAccountLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({
                          fromCompanyAccountId: option.value,
                        });
                        setSelectedFromAccountLabel(option.label);
                      } else {
                        setSelectedFromAccountLabel(value);
                      }
                    }}
                    value={selectedFromAccountLabel}
                    placeholder="Select From Account"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No accounts found"
                    }
                  />
                </Spin>
              </Form.Item>

              <Form.Item
                name="toCompanyAccountId"
                label="To Company Account"
                rules={[
                  { required: true, message: "Please select to account!" },
                ]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={companyAccounts}
                    onSelect={handleToAccountChange}
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ toCompanyAccountId: "" });
                        setSelectedToAccountLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({
                          toCompanyAccountId: option.value,
                        });
                        setSelectedToAccountLabel(option.label);
                      } else {
                        setSelectedToAccountLabel(value);
                      }
                    }}
                    value={selectedToAccountLabel}
                    placeholder="Select To Account"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No accounts found"
                    }
                  />
                </Spin>
              </Form.Item>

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
            </Col>

            <Col span={12}>
              <Form.Item name="sleepAttachment" label="Slip Attachment">
                <Upload
                  beforeUpload={() => false}
                  fileList={fileList}
                  onChange={({ fileList }) => setFileList(fileList)}
                  maxCount={1}
                  accept="image/*"
                  listType="picture"
                >
                  <Button icon={<UploadOutlined />}>Upload Image</Button>
                </Upload>

                {viewMode === "edit" && selectedRTGS?.sleepAttachment && (
                  <div style={{ marginTop: 8 }}>
                    <img
                      src={`${fileUrl}${selectedRTGS.sleepAttachment}`}
                      alt="RTGS Slip"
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
  createRTGS: actionCreators.createRTGS,
  updateRTGS: actionCreators.updateRTGS,
  fetchAllCompanyAccounts: actionCompanyAccountCreators.fetchCompanyAccount,
};

export default connect(null, mapActionsToProps)(CreateRTGS);
