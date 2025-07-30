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
import * as actionCreators from "../../../state/actionCreators/branchActions";
import { BRANCH } from "../../../state/actions/actionBranch";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";
interface BranchFormValues {
  id?: string;
  branchName: string;
  branchAddress: string;
  companyId: string;
  daysUntilHardDelete: number;
}

interface CreateBranchProps {
  viewMode: "new" | "edit";
  selectedBranch?: BranchFormValues;
  onSuccess?: () => void;
  closeedit: () => void;
  createBranch: (
    data: BRANCH,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateBranch: (
    id: string,
    data: Partial<BRANCH>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCompany: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: BranchFormValues = {
  branchName: "",
  branchAddress: "",
  companyId: "",
  daysUntilHardDelete: 45,
};

const CreateBranch: React.FC<CreateBranchProps> = ({
  viewMode = "new",
  selectedBranch,
  closeedit,
  onSuccess,
  createBranch,
  updateBranch,
  fetchCompany,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<BranchFormValues>(initialFieldValues);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCompanyLabel, setSelectedCompanyLabel] = useState<string>("");
  const [fetchCompanyOptions, setCompanyOptions] = useState<
    { value: string; label: string }[]
  >([]);

  // Fetch business groups
  useEffect(() => {
    setIsLoading(true);
    fetchCompany(
      (data) => {
        // Ensure data is an array before mapping
        const options = Array.isArray(data)
          ? data.map((type: { Id: string; name: string }) => ({
              value: type.Id,
              label: type.name,
            }))
          : [];
        setCompanyOptions(options);
        setIsLoading(false);

        if (viewMode === "edit" && selectedBranch?.companyId) {
          const selectedOption = options.find(
            (option) => option.value === selectedBranch.companyId
          );
          if (selectedOption) {
            form.setFieldsValue({
              companyId: selectedOption.value,
            });
            setSelectedCompanyLabel(selectedOption.label);
          } else {
            console.warn(
              `Company ID ${selectedBranch.companyId} not found in options`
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
        setCompanyOptions([]);
        setIsLoading(false);
      }
    );
  }, [fetchCompany, viewMode, selectedBranch, form, api]);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedBranch) {
      const transformedBranch: BranchFormValues = {
        id: selectedBranch.id,
        branchName: selectedBranch.branchName ?? "",
        branchAddress: selectedBranch.branchAddress ?? "",
        companyId: selectedBranch.companyId ?? "",
        daysUntilHardDelete: selectedBranch.daysUntilHardDelete ?? 45,
      };
      initialValues.current = transformedBranch;
      form.setFieldsValue(transformedBranch);
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedBranch]);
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

  const onFinish = async (values: BranchFormValues) => {
    try {
      const branchData: BRANCH = {
        id: viewMode === "edit" && selectedBranch?.id ? selectedBranch.id : "",
        branchName: values.branchName,
        branchAddress: values.branchAddress,
        companyId: values.companyId,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createBranch(
          branchData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
            setSelectedCompanyLabel("");
          },
          handleError
        );
      } else if (selectedBranch?.id) {
        await updateBranch(
          selectedBranch.id,
          branchData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            setSelectedCompanyLabel("");
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleReset = () => {
    if (viewMode === "edit" && selectedBranch) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedBranch.id,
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
        title={viewMode === "new" ? "Create Branch" : "Update Branch"}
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
                name="branchName"
                label="Branch Name"
                rules={[
                  { required: true, message: "Please input branch name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter branch name" />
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
              <Form.Item name="branchAddress" label="Branch Address">
                <Input.TextArea rows={4} placeholder="Enter branch address" />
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
  createBranch: actionCreators.createBranch,
  updateBranch: actionCreators.updateBranch,
  fetchCompany: actionCompanyCreators.fetchCompany,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateBranch);
