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
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/companyActions";
import { COMPANY } from "../../../state/actions/actionCompany";
import * as actionBusinessGroupCreators from "../../../state/actionCreators/businessGroupActions";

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

  // Fetch business groups
  useEffect(() => {
    setIsLoading(true);
    fetchBusinessGroup(
      (data) => {
        // Ensure data is an array before mapping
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
          } else {
            console.warn(
              `Business group ID ${selectedCompany.businessGroupId} not found in options`
            );
          }
        }
      },
      (error) => {
        console.error("Error details:", error);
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

  // Initialize form values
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
      };
      initialValues.current = transformedCompany;
      form.setFieldsValue(transformedCompany);
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedCompany]);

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

  const onFinish = async (values: CompanyFormValues) => {
    try {
      const companyData: COMPANY = {
        id:
          viewMode === "edit" && selectedCompany?.id ? selectedCompany.id : "",
        name: values.name,
        address: values.address,
        website: values.website,
        email: values.email,
        mobileNo: values.mobileNo,
        officePhone: values.officePhone,
        tinNo: values.tinNo,
        businessGroupId: values.businessGroupId,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createCompany(
          companyData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
            setSelectedBusinessGroupLabel("");
          },
          handleError
        );
      } else if (selectedCompany?.id) {
        await updateCompany(
          selectedCompany.id,
          companyData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            setSelectedBusinessGroupLabel("");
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
      });
      setSelectedBusinessGroupLabel("");
    } else {
      form.setFieldsValue({
        ...initialFieldValues,
        id: generateTempId(),
      });
      setSelectedBusinessGroupLabel("");
    }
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
                rules={[
                  {
                    type: "url",
                    message:
                      "Please enter a valid URL (e.g., https://example.com)",
                  },
                ]}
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
