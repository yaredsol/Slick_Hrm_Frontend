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
  Upload,
} from "antd";
import { CloseCircleOutlined, UploadOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/rtgsActions";
import { RTGS } from "../../../state/actions/actionRtgs";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";
import type { UploadFile, UploadProps } from 'antd/es/upload/interface';

interface RTGSFormValues {
  id?: string;
  companyId: string;
  companyAccount: string;
  amount: number;
  loanFrom: string;
  status: 'Approved' | 'Rejected';
  slipAttachment: File | null;
  daysUntilHardDelete: number;
}

interface CreateRTGSProps {
  viewMode: "new" | "edit";
  selectedRTGS?: RTGSFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createRTGS: (
    data: RTGS,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateRTGS: (
    id: string,
    data: Partial<RTGS>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCompany: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: RTGSFormValues = {
  companyId: "",
  companyAccount: "",
  amount: 0,
  loanFrom: "",
  status: 'Approved',
  slipAttachment: null,
  daysUntilHardDelete: 45,
};

const { Option } = Select;

const CreateRTGS: React.FC<CreateRTGSProps> = ({
  viewMode = "new",
  selectedRTGS,
  closeedit,
  onSuccess,
  createRTGS,
  updateRTGS,
  fetchCompany,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const initialValues = useRef<RTGSFormValues>(initialFieldValues);
  const [fetchCompanyOptions, setCompanyOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCompanyLabel, setSelectedCompanyLabel] = useState<string>("");

  // Fetch companies
  useEffect(() => {
    setIsLoading(true);
    fetchCompany(
      (data) => {
        // Ensure data is an array before mapping
        const options = Array.isArray(data)
          ? data.map((type: { id: string; name: string }) => ({
              value: type.id,
              label: type.name,
            }))
          : [];
        setCompanyOptions(options);
        setIsLoading(false);

        if (viewMode === "edit" && selectedRTGS?.companyId) {
          const selectedOption = options.find(
            (option) => option.value === selectedRTGS.companyId
          );
          if (selectedOption) {
            form.setFieldsValue({
              companyId: selectedOption.value,
            });
            setSelectedCompanyLabel(selectedOption.label);
          } else {
            console.warn(
              `Company ID ${selectedRTGS.companyId} not found in options`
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
  }, [fetchCompany, viewMode, selectedRTGS, form, api]);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedRTGS) {
      const transformedRTGS: RTGSFormValues = {
        id: selectedRTGS.id,
        companyId: selectedRTGS.companyId ?? "",
        companyAccount: selectedRTGS.companyAccount ?? "",
        amount: selectedRTGS.amount ?? 0,
        loanFrom: selectedRTGS.loanFrom ?? "",
        status: selectedRTGS.status ?? 'Approved',
        slipAttachment: null, // Reset file on edit
        daysUntilHardDelete: selectedRTGS.daysUntilHardDelete ?? 45,
      };
      initialValues.current = transformedRTGS;
      form.setFieldsValue(transformedRTGS);
      setFileList([]);
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
      setFileList([]);
    }
  }, [form, viewMode, selectedRTGS]);

  // Helper function to generate temporary ID for new records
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

  const handleSuccess = () => {
    api.success({
      message: "Success",
      description: viewMode === "new" ? "RTGS created successfully!" : "RTGS updated successfully!",
      placement: "topRight",
      duration: 3,
    });
  };

  // Handle file upload changes
  const handleFileChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    
    // Set the file in form values
    if (newFileList.length > 0 && newFileList[0].originFileObj) {
      form.setFieldsValue({
        slipAttachment: newFileList[0].originFileObj
      });
    } else {
      form.setFieldsValue({
        slipAttachment: null
      });
    }
  };

  // Handle file removal
  const handleRemove = () => {
    setFileList([]);
    form.setFieldsValue({
      slipAttachment: null
    });
  };

  const onFinish = async (values: RTGSFormValues) => {
    try {
      setUploading(true);

      // Validate that slip attachment is provided
      if (!values.slipAttachment) {
        notification.warning({
          message: "Slip Required",
          description: "Please upload a slip attachment!",
          placement: "topRight",
        });
        setUploading(false);
        return;
      }

      const rtgsData: RTGS = {
        id: viewMode === "edit" && selectedRTGS?.id ? selectedRTGS.id : generateTempId(),
        companyId: values.companyId,
        companyAccount: values.companyAccount,
        amount: values.amount,
        loanFrom: values.loanFrom,
        status: values.status,
        slipAttachment: values.slipAttachment,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createRTGS(
          rtgsData,
          () => {
            handleSuccess();
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
            setSelectedCompanyLabel("");
            setFileList([]);
          },
          handleError
        );
      } else if (selectedRTGS?.id) {
        await updateRTGS(
          selectedRTGS.id,
          rtgsData,
          () => {
            handleSuccess();
            if (onSuccess) onSuccess();
            closeedit();
            setSelectedCompanyLabel("");
            setFileList([]);
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    } finally {
      setUploading(false);
    }
  };

  const handleReset = () => {
    if (viewMode === "edit" && selectedRTGS) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedRTGS.id,
        slipAttachment: null,
      });
    } else {
      form.setFieldsValue({
        ...initialFieldValues,
        id: generateTempId(),
      });
    }
    setSelectedCompanyLabel("");
    setFileList([]);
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

  // Upload props configuration
  const uploadProps: UploadProps = {
    beforeUpload: (file) => {
      // Validate file type
      const allowedTypes = [
        'image/jpeg', 
        'image/png', 
        'image/jpg', 
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      const isValidType = allowedTypes.includes(file.type);
      
      if (!isValidType) {
        notification.error({
          message: 'Invalid file type',
          description: 'Please upload JPEG, PNG, PDF, or DOC files only.',
        });
        return Upload.LIST_IGNORE;
      }

      // Validate file size (10MB)
      const isLt10M = file.size / 1024 / 1024 < 10;
      if (!isLt10M) {
        notification.error({
          message: 'File too large',
          description: 'File must be smaller than 10MB!',
        });
        return Upload.LIST_IGNORE;
      }

      return false; // Prevent auto upload
    },
    onChange: handleFileChange,
    onRemove: handleRemove,
    fileList,
    maxCount: 1, // Only allow one file
    accept: ".pdf,.jpg,.jpeg,.png,.doc,.docx", // Specify accepted file types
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
        <Form
          form={form}
          layout="vertical"
          className="formcss"
          onFinish={onFinish}
        >
          <Row gutter={16}>
            <Col span={12}>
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

              <Form.Item
                name="companyAccount"
                label="Company Account"
                rules={[
                  { required: true, message: "Please input company account!" },
                ]}
              >
                <Input placeholder="Enter company account number" />
              </Form.Item>

              <Form.Item
                name="amount"
                label="Amount"
                rules={[
                  { required: true, message: "Please input amount!" },
                  { 
                    type: 'number', 
                    min: 1, 
                    message: 'Amount must be greater than 0!' 
                  },
                ]}
              >
                <InputNumber
                  placeholder="Enter amount"
                  style={{ width: '100%' }}
                  formatter={value => ` ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={value => value?.replace(/\s?|(,*)/g, '') as any}
                />
              </Form.Item>
            </Col>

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
                name="status"
                label="Status"
                rules={[
                  { required: true, message: "Please select status!" },
                ]}
              >
                <Select placeholder="Select status">
                  <Option value="Approved">Approved</Option>
                  <Option value="Rejected">Rejected</Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="slipAttachment"
                label="Slip Attachment"
                rules={[
                  { required: true, message: "Please upload a slip!" },
                ]}
                valuePropName="file"
              >
                <Upload {...uploadProps}>
                  <Button icon={<UploadOutlined />}>Click to Upload Slip</Button>
                </Upload>
                <div style={{ marginTop: 8, fontSize: '12px', color: '#666' }}>
                  Supported formats: PDF, JPG, PNG, DOC, DOCX (Max: 10MB)
                </div>
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{ marginRight: 8 }}
                  loading={uploading}
                >
                  {viewMode === "new" ? "Submit" : "Update"}
                </Button>
                <Button htmlType="button" onClick={handleReset} disabled={uploading}>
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
  createRTGS: actionCreators.createRTGS,
  updateRTGS: actionCreators.updateRTGS,
  fetchCompany: actionCompanyCreators.fetchCompany,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateRTGS);