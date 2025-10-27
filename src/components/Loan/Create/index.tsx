import React, { useEffect, useState, useRef } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Select,
  Upload,
  notification,
  Row,
  Col,
} from "antd";
import { CloseCircleOutlined, UploadOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/loanActions";
import { LOAN } from "../../../state/actions/actionLoan";
import type { UploadFile, UploadProps } from 'antd/es/upload/interface';

interface LoanFormValues {
  id?: string;
  fromAccount: string;
  toAccount: string;
  amount: number;
  status: 'approved' | 'rejected';
  slipAttachment: File | null;
  daysUntilHardDelete: number;
}

interface CreateLoanProps {
  viewMode: "new" | "edit";
  selectedLoan?: LoanFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createLoan: (
    data: LOAN,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateLoan: (
    id: string,
    data: Partial<LOAN>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: LoanFormValues = {
  fromAccount: "",
  toAccount: "",
  amount: 0,
  status: 'approved',
  slipAttachment: null,
  daysUntilHardDelete: 45,
};

const { Option } = Select;

const CreateLoan: React.FC<CreateLoanProps> = ({
  viewMode = "new",
  selectedLoan,
  closeedit,
  onSuccess,
  createLoan,
  updateLoan,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const initialValues = useRef<LoanFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedLoan) {
      const transformedLoan: LoanFormValues = {
        id: selectedLoan.id,
        fromAccount: selectedLoan.fromAccount ?? "",
        toAccount: selectedLoan.toAccount ?? "",
        amount: selectedLoan.amount ?? 0,
        status: selectedLoan.status ?? 'approved',
        slipAttachment: null, 
        daysUntilHardDelete: selectedLoan.daysUntilHardDelete ?? 45,
      };
      initialValues.current = transformedLoan;
      form.setFieldsValue(transformedLoan);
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
  }, [form, viewMode, selectedLoan]);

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
      description: viewMode === "new" ? "Loan created successfully!" : "Loan updated successfully!",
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

  const onFinish = async (values: LoanFormValues) => {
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

      const loanData: LOAN = {
        id: viewMode === "edit" && selectedLoan?.id ? selectedLoan.id : generateTempId(),
        fromAccount: values.fromAccount,
        toAccount: values.toAccount,
        amount: values.amount,
        status: values.status,
        slipAttachment: values.slipAttachment, 
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createLoan(
          loanData,
          () => {
            handleSuccess();
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
            setFileList([]);
          },
          handleError
        );
      } else if (selectedLoan?.id) {
        await updateLoan(
          selectedLoan.id,
          loanData,
          () => {
            handleSuccess();
            if (onSuccess) onSuccess();
            closeedit();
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
    if (viewMode === "edit" && selectedLoan) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedLoan.id,
        slipAttachment: null,
      });
    } else {
      form.setFieldsValue({
        ...initialFieldValues,
        id: generateTempId(),
      });
    }
    setFileList([]);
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
        <Form
          form={form}
          layout="vertical"
          className="formcss"
          onFinish={onFinish}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="fromAccount"
                label="From Account"
                rules={[
                  { required: true, message: "Please input from account!" },
                ]}
              >
                <Input placeholder="Enter from account number" />
              </Form.Item>

              <Form.Item
                name="toAccount"
                label="To Account"
                rules={[
                  { required: true, message: "Please input to account!" },
                ]}
              >
                <Input placeholder="Enter to account number" />
              </Form.Item>

              <Form.Item
                name="amount"
                label="Amount"
                rules={[
                  { required: true, message: "Please input amount!" },
                  {
                    type: 'number',
                    min: 1,
                    message: 'Amount must be greater than 0!',
                  },
                ]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  placeholder="Enter loan amount"
                  formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={value => value?.replace(/\$\s?|(,*)/g, '') as any}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="status"
                label="Status"
                rules={[{ required: true, message: "Please select status!" }]}
              >
                <Select placeholder="Select status">
                  <Option value="approved">Approved</Option>
                  <Option value="rejected">Rejected</Option>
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
  createLoan: actionCreators.createLoan,
  updateLoan: actionCreators.updateLoan,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateLoan);