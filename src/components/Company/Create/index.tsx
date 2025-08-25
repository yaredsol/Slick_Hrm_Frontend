import React, { useEffect, useState, useRef } from "react";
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
  Upload,
  Image,
  Progress,
} from "antd";
import {
  CloseCircleOutlined,
  UploadOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/companyActions";
import { COMPANY } from "../../../state/actions/actionCompany";
import * as actionBusinessGroupCreators from "../../../state/actionCreators/businessGroupActions";
import type { RcFile, UploadFile, UploadProps } from "antd/es/upload/interface";
import axios from "axios";

interface CompanyFormValues {
  id?: string;
  name: string;
  address: string;
  website: string;
  email: string;
  mobileNo?: string;
  officePhone?: string;
  tinNo: string;
  businessGroupId: string;
  daysUntilHardDelete: number;
  logo?: string;
}

interface CreateCompanyProps {
  viewMode: "new" | "edit";
  selectedCompany?: CompanyFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createCompany: (
    data: COMPANY,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCompany: (
    id: string,
    data: Partial<COMPANY>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchBusinessGroup: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CompanyFormValues = {
  name: "",
  address: "",
  website: "",
  email: "",
  mobileNo: "",
  officePhone: "",
  tinNo: "",
  businessGroupId: "",
  daysUntilHardDelete: 45,
  logo: "",
};

const CreateCompany: React.FC<CreateCompanyProps> = ({
  viewMode = "new",
  selectedCompany,
  closeedit,
  onSuccess,
  createCompany,
  updateCompany,
  fetchBusinessGroup,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CompanyFormValues>(initialFieldValues);
  const [fetchBusinessGroupOptions, setBusinessGroupOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedBusinessGroupLabel, setSelectedBusinessGroupLabel] =
    useState<string>("");
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [logoPreview, setLogoPreview] = useState<string>("");
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  // File upload constraints
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  const ALLOWED_FILE_TYPES = ["image/jpeg", "image/png", "image/gif"];

  // Fetch business groups
  useEffect(() => {
    setIsLoading(true);
    fetchBusinessGroup(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((type: { id: string; businessGroupName: string }) => ({
              value: type.id,
              label: type.businessGroupName,
            }))
          : [];
        setBusinessGroupOptions(options);
        setIsLoading(false);

        if (viewMode === "edit" && selectedCompany?.businessGroupId) {
          const selectedOption = options.find(
            (option) => option.value === selectedCompany.businessGroupId
          );
          if (selectedOption) {
            form.setFieldsValue({ businessGroupId: selectedOption.value });
            setSelectedBusinessGroupLabel(selectedOption.label);
          }
        }
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch Business Group",
          placement: "topRight",
          duration: 4.5,
        });
        setBusinessGroupOptions([]);
        setIsLoading(false);
      }
    );
  }, [fetchBusinessGroup, viewMode, selectedCompany, form, api]);

  // Initialize form values and logo
  useEffect(() => {
    if (viewMode === "edit" && selectedCompany) {
      const transformedCompany: CompanyFormValues = {
        id: selectedCompany.id,
        name: selectedCompany.name ?? "",
        address: selectedCompany.address ?? "",
        website: selectedCompany.website ?? "",
        email: selectedCompany.email ?? "",
        mobileNo: selectedCompany.mobileNo ?? "",
        officePhone: selectedCompany.officePhone ?? "",
        tinNo: selectedCompany.tinNo ?? "",
        businessGroupId: selectedCompany.businessGroupId ?? "",
        daysUntilHardDelete: selectedCompany.daysUntilHardDelete ?? 45,
        logo: selectedCompany.logo ?? "",
      };
      initialValues.current = transformedCompany;
      form.setFieldsValue(transformedCompany);

      if (selectedCompany.logo) {
        setLogoPreview(selectedCompany.logo);
        setFileList([
          {
            uid: "-1",
            name: "company-logo",
            status: "done",
            url: selectedCompany.logo,
          },
        ]);
      }
    } else {
      const newValues = { ...initialFieldValues, id: generateTempId() };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
      setLogoPreview("");
      setFileList([]);
    }
  }, [form, viewMode, selectedCompany]);

  const generateTempId = (): string =>
    `temp-${Math.random().toString(36).substr(2, 9)}`;

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
    setIsUploading(false);
    setUploadProgress(0);
  };

  // Validate file before upload
  const beforeUpload = (file: RcFile): boolean => {
    const isValidType = ALLOWED_FILE_TYPES.includes(file.type);
    if (!isValidType) {
      api.error({
        message: "Invalid File Type",
        description: "You can only upload JPG, PNG, or GIF files!",
        placement: "topRight",
      });
      return false;
    }

    const isValidSize = file.size <= MAX_FILE_SIZE;
    if (!isValidSize) {
      api.error({
        message: "File Too Large",
        description: "Image must be smaller than 5MB!",
        placement: "topRight",
      });
      return false;
    }

    return true;
  };

  // Handle file upload with progress tracking
  const handleUpload: UploadProps["onChange"] = async (info) => {
    let newFileList = [...info.fileList];
    newFileList = newFileList.slice(-1); // Keep only the latest file

    if (newFileList.length > 0 && newFileList[0].originFileObj) {
      const file = newFileList[0].originFileObj as RcFile;

      // Preview
      const reader = new FileReader();
      reader.onload = (e) => setLogoPreview(e.target?.result as string);
      reader.readAsDataURL(file);

      // Update file list with status
      newFileList[0] = {
        ...newFileList[0],
        status: "uploading",
        percent: 0,
      };
      setFileList(newFileList);

      // Simulate upload progress (replace with actual upload if needed)
      setIsUploading(true);
      const formData = new FormData();
      formData.append("LogoFile", file);

      try {
        // Example axios upload with progress tracking
        await axios.post("/api/upload-logo", formData, {
          onUploadProgress: (progressEvent) => {
            if (progressEvent.total) {
              const percent = Math.round(
                (progressEvent.loaded * 100) / progressEvent.total
              );
              setUploadProgress(percent);
              setFileList([
                {
                  ...newFileList[0],
                  percent,
                  status: percent === 100 ? "done" : "uploading",
                },
              ]);
            }
          },
        });

        setIsUploading(false);
        setFileList([
          {
            ...newFileList[0],
            status: "done",
            percent: 100,
          },
        ]);
      } catch (error) {
        setFileList([
          {
            ...newFileList[0],
            status: "error",
          },
        ]);
        handleError(error);
      }
    } else {
      setFileList(newFileList);
    }
  };

  const handleRemoveLogo = () => {
    setFileList([]);
    setLogoPreview("");
    setUploadProgress(0);
    setIsUploading(false);
    form.setFieldsValue({ logo: "" });
  };

  // Updated onFinish: send FormData with proper handling
  const onFinish = async (values: CompanyFormValues) => {
    try {
      setIsUploading(true);
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        if (value !== undefined && value !== null && key !== "logo")
          formData.append(key, value as string);
      });

      if (fileList.length > 0 && fileList[0].originFileObj) {
        formData.append("LogoFile", fileList[0].originFileObj as RcFile);
      }

      const config = {
        onUploadProgress: (progressEvent: ProgressEvent) => {
          if (progressEvent.total) {
            const percent = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress(percent);
          }
        },
      };

      if (viewMode === "new") {
        await createCompany(
          formData as any,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
            setSelectedBusinessGroupLabel("");
            setFileList([]);
            setLogoPreview("");
            setUploadProgress(0);
            setIsUploading(false);
          },
          handleError
        );
      } else if (selectedCompany?.id) {
        await updateCompany(
          selectedCompany.id,
          formData as any,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            setSelectedBusinessGroupLabel("");
            setUploadProgress(0);
            setIsUploading(false);
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleReset = () => {
    if (viewMode === "edit" && selectedCompany) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedCompany.id,
        logo: selectedCompany.logo,
      });
      setSelectedBusinessGroupLabel("");
      setLogoPreview(selectedCompany.logo || "");
      setFileList(
        selectedCompany.logo
          ? [
              {
                uid: "-1",
                name: "company-logo",
                status: "done",
                url: selectedCompany.logo,
              },
            ]
          : []
      );
    } else {
      form.setFieldsValue({ ...initialFieldValues, id: generateTempId() });
      setSelectedBusinessGroupLabel("");
      setLogoPreview("");
      setFileList([]);
    }
    setUploadProgress(0);
    setIsUploading(false);
  };

  const handleBusinessGroupChange = (
    value: string,
    option: { value: string; label: string }
  ) => {
    form.setFieldsValue({ businessGroupId: value });
    setSelectedBusinessGroupLabel(option.label);
  };

  const uploadProps: UploadProps = {
    onRemove: handleRemoveLogo,
    beforeUpload,
    fileList,
    onChange: handleUpload,
    accept: ALLOWED_FILE_TYPES.join(","),
    maxCount: 1,
    progress: {
      strokeColor: {
        "0%": "#108ee9",
        "100%": "#87d068",
      },
      size: 3,
      format: (percent) => `${percent}%`,
    },
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Company" : "Update Company"}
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
                name="name"
                label="Company Name"
                rules={[
                  { required: true, message: "Please input company name!" },
                ]}
              >
                <Input placeholder="Enter company name" />
              </Form.Item>
              <Form.Item
                name="address"
                label="Address"
                rules={[
                  { required: true, message: "Please input company address!" },
                ]}
              >
                <Input.TextArea rows={2} placeholder="Enter company address" />
              </Form.Item>
              <Form.Item
                name="website"
                label="Website"
                rules={[{ type: "url", message: "Please enter a valid URL" }]}
              >
                <Input placeholder="Enter company website" />
              </Form.Item>
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { type: "email", message: "Please enter a valid email!" },
                ]}
              >
                <Input placeholder="Enter company email" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Company Logo">
                {logoPreview ? (
                  <div style={{ marginBottom: 16 }}>
                    <Image
                      src={logoPreview}
                      alt="Company Logo"
                      style={{ maxWidth: 100, maxHeight: 100, marginBottom: 8 }}
                    />
                    <Button
                      icon={<DeleteOutlined />}
                      onClick={handleRemoveLogo}
                      size="small"
                      style={{ marginLeft: 8 }}
                      disabled={isUploading}
                    >
                      Remove Logo
                    </Button>
                  </div>
                ) : null}
                <Upload {...uploadProps} disabled={isUploading}>
                  <Button icon={<UploadOutlined />} disabled={isUploading}>
                    {isUploading ? "Uploading..." : "Upload Logo"}
                  </Button>
                </Upload>
                {isUploading && (
                  <Progress
                    percent={uploadProgress}
                    style={{ marginTop: 8 }}
                    status={uploadProgress === 100 ? "success" : "active"}
                  />
                )}
              </Form.Item>
              <Form.Item
                name="mobileNo"
                label="Mobile Number"
                rules={[
                  {
                    pattern: /^[0-9+]+$/,
                    message: "Please enter a valid phone number!",
                  },
                ]}
              >
                <Input placeholder="Enter mobile number" />
              </Form.Item>
              <Form.Item
                name="officePhone"
                label="Office Phone"
                rules={[
                  {
                    pattern: /^[0-9+]+$/,
                    message: "Please enter a valid phone number!",
                  },
                ]}
              >
                <Input placeholder="Enter office phone" />
              </Form.Item>
              <Form.Item
                name="tinNo"
                label="TIN Number"
                rules={[
                  { required: true, message: "Please input TIN number!" },
                ]}
              >
                <Input placeholder="Enter TIN number" />
              </Form.Item>
              <Form.Item
                name="businessGroupId"
                label="Business Group"
                rules={[
                  {
                    required: true,
                    message: "Please select a Business Group!",
                  },
                ]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={fetchBusinessGroupOptions}
                    onSelect={handleBusinessGroupChange}
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ businessGroupId: "" });
                        setSelectedBusinessGroupLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ businessGroupId: option.value });
                        setSelectedBusinessGroupLabel(option.label);
                      } else {
                        setSelectedBusinessGroupLabel(value);
                      }
                    }}
                    value={selectedBusinessGroupLabel}
                    placeholder="Select Business Group"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No business groups found"
                    }
                  />
                </Spin>
              </Form.Item>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{ marginRight: 8 }}
                  disabled={isUploading}
                >
                  {viewMode === "new" ? "Submit" : "Update"}
                </Button>
                <Button
                  htmlType="button"
                  onClick={handleReset}
                  disabled={isUploading}
                >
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
  createCompany: actionCreators.createCompany,
  updateCompany: actionCreators.updateCompany,
  fetchBusinessGroup: actionBusinessGroupCreators.fetchBusinessGroup,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCompany);
