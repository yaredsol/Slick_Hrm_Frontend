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
} from "antd";
import { CloseCircleOutlined, UploadOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/companyActions";
import { COMPANY } from "../../../state/actions/actionCompany";
import * as actionBusinessGroupCreators from "../../../state/actionCreators/businessGroupActions";
import { fileUrl } from "../../../AppURI";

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
  logo?: File | string;
}

interface CreateCompanyProps {
  viewMode: "new" | "edit";
  selectedCompany?: CompanyFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createCompany: (
    data: FormData,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCompany: (
    id: string,
    data: FormData,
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
  logo: undefined,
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
  const [fileList, setFileList] = useState<any[]>([]);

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
            form.setFieldsValue({
              businessGroupId: selectedOption.value,
            });
            setSelectedBusinessGroupLabel(selectedOption.label);
          }
        }
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch Business Group",
          placement: "topRight",
        });
        setBusinessGroupOptions([]);
        setIsLoading(false);
      }
    );
  }, [fetchBusinessGroup, viewMode, selectedCompany, form, api]);

  useEffect(() => {
    if (viewMode === "edit" && selectedCompany) {
      console.log("Full logo URL:", selectedCompany);
      const transformedCompany: CompanyFormValues = {
        ...selectedCompany,
      };
      initialValues.current = transformedCompany;
      form.setFieldsValue(transformedCompany);

      // If editing and logo exists, show it
      if ((selectedCompany as any).logoUrl) {
        setFileList([
          {
            uid: "-1",
            name: "logo.png",
            status: "done",
            url: (selectedCompany as any).logoUrl,
          },
        ]);
      }
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedCompany]);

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

  const onFinish = async (values: CompanyFormValues) => {
    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("address", values.address);
      formData.append("website", values.website || "");
      formData.append("email", values.email || "");
      formData.append("mobileNo", values.mobileNo || "");
      formData.append("officePhone", values.officePhone || "");
      formData.append("tinNo", values.tinNo);
      formData.append("businessGroupId", values.businessGroupId);
      formData.append(
        "daysUntilHardDelete",
        String(values.daysUntilHardDelete)
      );

      if (fileList.length > 0 && fileList[0].originFileObj) {
        formData.append("logo", fileList[0].originFileObj as File);
      }

      if (viewMode === "new") {
        await createCompany(
          formData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
            setSelectedBusinessGroupLabel("");
            setFileList([]);
          },
          handleError
        );
      } else if (selectedCompany?.id) {
        await updateCompany(
          selectedCompany.id,
          formData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            setSelectedBusinessGroupLabel("");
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
    setSelectedBusinessGroupLabel("");
    setFileList([]);
  };

  const handleBusinessGroupChange = (
    value: string,
    option:
      | { value: string; label: string }
      | { value: string; label: string }[]
  ) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    form.setFieldsValue({ businessGroupId: value });
    setSelectedBusinessGroupLabel(selectedOption.label);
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
        <Form form={form} layout="vertical" onFinish={onFinish}>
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
                rules={[{ type: "url" }]}
              >
                <Input placeholder="Enter company website" />
              </Form.Item>

              <Form.Item name="email" label="Email" rules={[{ type: "email" }]}>
                <Input placeholder="Enter company email" />
              </Form.Item>

              {/* ✅ Logo Upload */}
              <Form.Item name="logo" label="Company Logo">
                <Upload
                  beforeUpload={() => false} // prevent auto upload
                  fileList={fileList}
                  onChange={({ fileList }) => setFileList(fileList)}
                  maxCount={1}
                  accept="image/*"
                  listType="picture"
                >
                  <Button icon={<UploadOutlined />}>Click to Upload</Button>
                </Upload>

                {viewMode === "edit" && selectedCompany?.logo && (
                  <div style={{ marginBottom: 16 }}>
                    <img
                      src={`${fileUrl}${selectedCompany.logo}`}
                      alt="Company Logo"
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

            <Col span={12}>
              <Form.Item name="mobileNo" label="Mobile Number">
                <Input placeholder="Enter mobile number" />
              </Form.Item>

              <Form.Item name="officePhone" label="Office Phone">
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
                  />
                </Spin>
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
  createCompany: actionCreators.createCompany,
  updateCompany: actionCreators.updateCompany,
  fetchBusinessGroup: actionBusinessGroupCreators.fetchBusinessGroup,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCompany);
