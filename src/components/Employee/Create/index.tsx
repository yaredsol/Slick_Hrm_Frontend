import React, { useEffect, useState, useRef } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  notification,
  Row,
  Col,
  Spin,
  DatePicker,
  Typography,
  AutoComplete,
  Switch,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/employeeAction";
import { EMPLOYEE } from "../../../state/actions/actionEmployee";
import * as actioncompanyCreators from "../../../state/actionCreators/companyActions";
import * as actionroleCreators from "../../../state/actionCreators/roleActions";
import * as actionBranchCreators from "../../../state/actionCreators/branchActions"; // Added branch actions
import dayjs from "dayjs";

const { Text } = Typography;

type ErrorCallback = (error: any) => void;

interface EmployeeFormValues {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  userName: string;
  dateofBirth: string;
  position: string;
  companyId: string;
  branchId?: string; // Added branch
  roleId: string;
  employementIdNumber: string;
  tinNumber: string;
  daysUntilHardDelete: number;
  isActive?: boolean;
}

interface CreateEmployeeProps {
  viewMode: "new" | "edit" | "view";
  selectedEmployee?: EmployeeFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createEmployee?: (
    data: EMPLOYEE,
    onSuccess: () => void,
    onError: ErrorCallback
  ) => Promise<void>;
  updateEmployee?: (
    id: string,
    data: Partial<EMPLOYEE>,
    onSuccess: () => void,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchCompany: (
    onSuccess: (data: any) => void,
    onError: ErrorCallback,
    request?: any
  ) => Promise<void>;
  fetchRole: (
    onSuccess: (data: any) => void,
    onError: ErrorCallback,
    request?: any
  ) => Promise<void>;
  fetchBranchesByCompanyId: (
    companyId: string,
    onSuccess: (data: any) => void,
    onError: ErrorCallback
  ) => Promise<void>;
}

const initialFieldValues: EmployeeFormValues = {
  id: "",
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  password: "",
  confirmPassword: "",
  userName: "",
  dateofBirth: "",
  position: "",
  companyId: "",
  branchId: "",
  roleId: "",
  employementIdNumber: "",
  tinNumber: "",
  daysUntilHardDelete: 45,
  isActive: true,
};

const CreateEmployee: React.FC<CreateEmployeeProps> = ({
  viewMode = "new",
  selectedEmployee,
  closeedit,
  onSuccess,
  createEmployee,
  updateEmployee,
  fetchCompany,
  fetchRole,
  fetchBranchesByCompanyId,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<EmployeeFormValues>(initialFieldValues);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCompanyLabel, setSelectedCompanyLabel] = useState("");
  const [selectedRoleLabel, setSelectedRoleLabel] = useState("");
  const [selectedBranchLabel, setSelectedBranchLabel] = useState(""); // Branch label
  const [companyOptions, setCompanyOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [roleOptions, setRoleOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [branchOptions, setBranchOptions] = useState<
    { value: string; label: string }[]
  >([]); // Branch options

  // Fetch companies and roles
  useEffect(() => {
    setIsLoading(true);

    fetchCompany(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((company: { id: string; name: string }) => ({
              value: company.id,
              label: company.name,
            }))
          : [];
        setCompanyOptions(options);

        if (viewMode === "edit" && selectedEmployee?.companyId) {
          const selectedOption = options.find(
            (option) => option.value === selectedEmployee.companyId
          );
          if (selectedOption) {
            setSelectedCompanyLabel(selectedOption.label);
            handleFetchBranches(
              selectedEmployee.companyId,
              selectedEmployee.branchId
            );
          }
        }
      },
      (error) => handleFetchError(error, "companies")
    );

    fetchRole(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((role: { id: string; name: string }) => ({
              value: role.id,
              label: role.name,
            }))
          : [];
        setRoleOptions(options);

        if (viewMode === "edit" && selectedEmployee?.roleId) {
          const selectedOption = options.find(
            (option) => option.value === selectedEmployee.roleId
          );
          if (selectedOption) {
            setSelectedRoleLabel(selectedOption.label);
          }
        }

        setIsLoading(false);
      },
      (error) => {
        handleFetchError(error, "roles");
        setIsLoading(false);
      }
    );
  }, [fetchCompany, fetchRole, viewMode, selectedEmployee]);

  const handleFetchBranches = (
    companyId: string,
    selectedBranchId?: string
  ) => {
    if (!companyId) return;

    // Prefer explicit selectedBranchId, fallback to employee
    const branchIdToSelect = selectedBranchId ?? selectedEmployee?.branchId;
    console.log("newaman", branchIdToSelect);

    fetchBranchesByCompanyId(
      companyId,
      (data) => {
        const options = Array.isArray(data)
          ? data.map((branch: { id: string; branchName: string }) => ({
              value: branch.id,
              label: branch.branchName,
            }))
          : [];

        setBranchOptions(options);

        if (branchIdToSelect) {
          const selected = options.find((b) => b.value === branchIdToSelect);

          if (selected) {
            setSelectedBranchLabel(selected.label);
            form.setFieldsValue({ branchId: selected.value });
          } else {
            // If branchId no longer valid, reset
            setSelectedBranchLabel("");
            form.setFieldsValue({ branchId: "" });
          }
        } else {
          // No branch preselected
          setSelectedBranchLabel("");
          form.setFieldsValue({ branchId: "" });
        }
      },
      (error) => handleFetchError(error, "branches")
    );
  };

  const handleFetchError = (error: any, resource: string) => {
    api.error({
      message: "Error",
      description: error?.message || `Failed to fetch ${resource}`,
      placement: "topRight",
      duration: 4.5,
    });
  };

  useEffect(() => {
    if (viewMode !== "new" && selectedEmployee) {
      const transformedEmployee: EmployeeFormValues = {
        ...selectedEmployee,
        password: "",
        confirmPassword: "",
        isActive:
          selectedEmployee.isActive !== undefined
            ? selectedEmployee.isActive
            : true,
      };
      initialValues.current = transformedEmployee;
      form.setFieldsValue({
        ...transformedEmployee,
        dateofBirth: transformedEmployee.dateofBirth
          ? dayjs(transformedEmployee.dateofBirth)
          : null,
      });
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
      setSelectedCompanyLabel("");
      setSelectedRoleLabel("");
      setSelectedBranchLabel("");
    }
  }, [form, viewMode, selectedEmployee]);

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

  const onFinish = async (values: EmployeeFormValues) => {
    try {
      const formattedDate = values.dateofBirth
        ? dayjs(values.dateofBirth).format("YYYY-MM-DD")
        : "";

      const employeeData: EMPLOYEE = {
        ...values,
        id:
          viewMode === "edit" && selectedEmployee?.id
            ? selectedEmployee.id
            : values.id,
        dateofBirth: formattedDate,
        isActive: values.isActive !== undefined ? values.isActive : true,
      };

      if (viewMode === "new" && createEmployee) {
        await createEmployee(
          employeeData,
          () => {
            onSuccess?.();
            closeedit();
            form.resetFields();
            setSelectedCompanyLabel("");
            setSelectedRoleLabel("");
            setSelectedBranchLabel("");
          },
          handleError
        );
      } else if (
        viewMode === "edit" &&
        updateEmployee &&
        selectedEmployee?.id
      ) {
        await updateEmployee(
          selectedEmployee.id,
          employeeData,
          () => {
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
    if (viewMode === "edit" && selectedEmployee) {
      form.setFieldsValue({
        ...initialValues.current,
        isActive:
          selectedEmployee.isActive !== undefined
            ? selectedEmployee.isActive
            : true,
        dateofBirth: selectedEmployee.dateofBirth
          ? dayjs(selectedEmployee.dateofBirth)
          : null,
      });

      const selectedCompanyOption = companyOptions.find(
        (option) => option.value === selectedEmployee.companyId
      );
      setSelectedCompanyLabel(selectedCompanyOption?.label || "");

      const selectedRoleOption = roleOptions.find(
        (option) => option.value === selectedEmployee.roleId
      );
      setSelectedRoleLabel(selectedRoleOption?.label || "");

      handleFetchBranches(
        selectedEmployee.companyId,
        selectedEmployee.branchId
      );
    } else {
      form.setFieldsValue(initialFieldValues);
      setSelectedCompanyLabel("");
      setSelectedRoleLabel("");
      setSelectedBranchLabel("");
      setBranchOptions([]);
    }
  };

  const handleCompanySelect = (
    value: string,
    option: { value: string; label: string }
  ) => {
    form.setFieldsValue({ companyId: value, branchId: "" });
    setSelectedCompanyLabel(option.label);
    setSelectedBranchLabel("");
    handleFetchBranches(value);
  };

  const handleCompanyChange = (value: string, option: any) => {
    if (!value) {
      form.setFieldsValue({ companyId: "", branchId: "" });
      setSelectedCompanyLabel("");
      setSelectedBranchLabel("");
      setBranchOptions([]);
    } else if (option && !Array.isArray(option)) {
      form.setFieldsValue({ companyId: option.value, branchId: "" });
      setSelectedCompanyLabel(option.label);
      setSelectedBranchLabel("");
      handleFetchBranches(option.value);
    } else {
      setSelectedCompanyLabel(value);
    }
  };

  const handleRoleSelect = (
    value: string,
    option: { value: string; label: string }
  ) => {
    form.setFieldsValue({ roleId: value });
    setSelectedRoleLabel(option.label);
  };

  const handleRoleChange = (value: string, option: any) => {
    if (!value) {
      form.setFieldsValue({ roleId: "" });
      setSelectedRoleLabel("");
    } else if (option && !Array.isArray(option)) {
      form.setFieldsValue({ roleId: option.value });
      setSelectedRoleLabel(option.label);
    } else {
      setSelectedRoleLabel(value);
    }
  };

  const handleBranchSelect = (
    value: string,
    option: { value: string; label: string }
  ) => {
    form.setFieldsValue({ branchId: value });
    setSelectedBranchLabel(option.label);
  };

  const handleBranchChange = (value: string, option: any) => {
    if (!value) {
      form.setFieldsValue({ branchId: "" });
      setSelectedBranchLabel("");
    } else if (option && !Array.isArray(option)) {
      form.setFieldsValue({ branchId: option.value });
      setSelectedBranchLabel(option.label);
    } else {
      setSelectedBranchLabel(value);
    }
  };

  const validatePassword = ({ getFieldValue }: any) => ({
    validator(_: any, value: string) {
      if (!value || getFieldValue("password") === value) {
        return Promise.resolve();
      }
      return Promise.reject(new Error("The two passwords do not match!"));
    },
  });

  const passwordRules = [
    { required: true, message: "Please input password!" },
    { min: 8, message: "Minimum 8 characters" },
    {
      pattern:
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      message:
        "Must contain uppercase, lowercase, number, and special character",
    },
  ];

  const isViewMode = viewMode === "view";
  const inputProps = isViewMode
    ? {
        bordered: false,
        readOnly: true,
        className: "view-mode-input",
      }
    : {};

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={
          viewMode === "new"
            ? "Create Employee"
            : viewMode === "edit"
            ? "Update Employee"
            : "Employee Details"
        }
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
          disabled={isViewMode}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="firstName"
                label="First Name"
                rules={[
                  { required: true, message: "Please input first name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Letters and spaces only",
                  },
                ]}
              >
                <Input placeholder="Enter first name" {...inputProps} />
              </Form.Item>

              <Form.Item
                name="lastName"
                label="Last Name"
                rules={[
                  { required: true, message: "Please input last name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Letters and spaces only",
                  },
                ]}
              >
                <Input placeholder="Enter last name" {...inputProps} />
              </Form.Item>

              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: "Please input email!" },
                  { type: "email", message: "Invalid email format" },
                ]}
              >
                <Input placeholder="Enter email" type="email" {...inputProps} />
              </Form.Item>

              <Form.Item
                name="phoneNumber"
                label="Phone Number"
                rules={[
                  { required: true, message: "Please input phone number!" },
                  {
                    pattern: /^\+?[0-9\s\-()]+$/,
                    message: "Invalid phone number",
                  },
                ]}
              >
                <Input placeholder="Enter phone number" {...inputProps} />
              </Form.Item>

              {viewMode === "new" && (
                <>
                  <Form.Item
                    name="password"
                    label="Password"
                    rules={passwordRules}
                    hasFeedback
                  >
                    <Input.Password
                      placeholder="Enter password"
                      visibilityToggle={{
                        visible: passwordVisible,
                        onVisibleChange: setPasswordVisible,
                      }}
                    />
                  </Form.Item>

                  <Form.Item
                    name="confirmPassword"
                    label="Confirm Password"
                    dependencies={["password"]}
                    rules={[
                      { required: true, message: "Please confirm password!" },
                      validatePassword,
                    ]}
                    hasFeedback
                  >
                    <Input.Password
                      placeholder="Confirm password"
                      visibilityToggle={{
                        visible: passwordVisible,
                        onVisibleChange: setPasswordVisible,
                      }}
                    />
                  </Form.Item>
                </>
              )}
              <Form.Item
                name="userName"
                label="User Name"
                rules={[
                  { required: true, message: "Please input User Name!" },
                  {
                    pattern: /^[a-zA-Z0-9_]+$/,
                    message: "Alphanumeric and underscore only",
                  },
                ]}
              >
                <Input placeholder="Enter User Name" {...inputProps} />
              </Form.Item>
              {viewMode === "edit" && (
                <Form.Item
                  name="isActive"
                  label="Active"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              )}
            </Col>

            <Col span={12}>
              <Form.Item
                name="dateofBirth"
                label="Date of Birth"
                rules={[
                  { required: true, message: "Please select date of birth!" },
                ]}
              >
                {isViewMode ? (
                  <Text>
                    {form.getFieldValue("dateofBirth")
                      ? dayjs(form.getFieldValue("dateofBirth")).format(
                          "YYYY-MM-DD"
                        )
                      : "N/A"}
                  </Text>
                ) : (
                  <DatePicker
                    style={{ width: "100%" }}
                    placeholder="Select date of birth"
                    disabledDate={(current) =>
                      current && current > dayjs().endOf("day")
                    }
                  />
                )}
              </Form.Item>

              <Form.Item
                name="position"
                label="Position"
                rules={[{ required: true, message: "Please input position!" }]}
              >
                <Input placeholder="Enter position" {...inputProps} />
              </Form.Item>

              <Form.Item
                name="companyId"
                label="Company"
                rules={[
                  { required: true, message: "Please select a company!" },
                ]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={companyOptions}
                    onSelect={handleCompanySelect}
                    onChange={handleCompanyChange}
                    value={selectedCompanyLabel}
                    placeholder="Select company"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading || isViewMode}
                    notFoundContent={
                      isLoading ? "Loading..." : "No companies found"
                    }
                  />
                </Spin>
              </Form.Item>

              <Form.Item
                name="branchId"
                label="Branch"
                rules={[
                  {
                    required: branchOptions.length > 0,
                    message: "Please select a branch!",
                  },
                ]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={branchOptions}
                    value={selectedBranchLabel}
                    onSelect={handleBranchSelect}
                    onChange={handleBranchChange}
                    placeholder={
                      branchOptions.length > 0
                        ? "Select branch"
                        : "No branches available"
                    }
                    disabled={
                      isViewMode || branchOptions.length === 0 || isLoading
                    }
                    notFoundContent={
                      isLoading ? "Loading..." : "No branches found"
                    }
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                  />
                </Spin>
              </Form.Item>

              <Form.Item
                name="roleId"
                label="Role"
                rules={[{ required: true, message: "Please select a role!" }]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={roleOptions}
                    onSelect={handleRoleSelect}
                    onChange={handleRoleChange}
                    value={selectedRoleLabel}
                    placeholder="Select role"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading || isViewMode}
                    notFoundContent={
                      isLoading ? "Loading..." : "No roles found"
                    }
                  />
                </Spin>
              </Form.Item>

              <Form.Item
                name="employementIdNumber"
                label="Employment ID"
                rules={[
                  { required: true, message: "Please input employment ID!" },
                ]}
              >
                <Input placeholder="Enter employment ID" {...inputProps} />
              </Form.Item>

              <Form.Item
                name="tinNumber"
                label="TIN Number"
                rules={[
                  { required: true, message: "Please input TIN number!" },
                  {
                    pattern: /^[0-9]+$/,
                    message: "Numbers only",
                  },
                ]}
              >
                <Input placeholder="Enter TIN number" {...inputProps} />
              </Form.Item>

              {!isViewMode && (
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
              )}
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

const mapActionsToProps = {
  createEmployee: actionCreators.createEmployee,
  updateEmployee: actionCreators.updateEmployee,
  fetchCompany: actioncompanyCreators.fetchCompany,
  fetchRole: actionroleCreators.fetchRole,
  fetchBranchesByCompanyId: actionBranchCreators.fetchBranchesByCompanyId, // Added
};

export default connect(mapStateToProps, mapActionsToProps)(CreateEmployee);
