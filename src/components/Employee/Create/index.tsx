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
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/employeeAction";
import { EMPLOYEE } from "../../../state/actions/actionEmployee";
import * as actioncompanyCreators from "../../../state/actionCreators/companyActions";
import * as actionroleCreators from "../../../state/actionCreators/roleActions";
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
  companyid: string;
  roleid: string;
  employementIdNumber: string;
  tinNumber: string;
  daysUntilHardDelete: number;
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
    onSuccess: () => void,
    onError: ErrorCallback,
    request?: any
  ) => Promise<void>;
  fetchRole: (
    onSuccess: () => void,
    onError: ErrorCallback,
    request?: any
  ) => Promise<void>;

  companies: { id: string; companyName: string }[];
  roles: { id: string; roleName: string }[];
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
  companyid: "",
  roleid: "",
  employementIdNumber: "",
  tinNumber: "",
  daysUntilHardDelete: 45,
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
  companies,
  roles,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<EmployeeFormValues>(initialFieldValues);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCompanyLabel, setSelectedCompanyLabel] = useState("");
  const [selectedRoleLabel, setSelectedRoleLabel] = useState("");
  const [companyOptions, setCompanyOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [roleOptions, setRoleOptions] = useState<
    { value: string; label: string }[]
  >([]);

  // Map companies and roles from Redux store to AutoComplete options
  useEffect(() => {
    setCompanyOptions(
      companies.map((c) => ({ value: c.id, label: c.companyName }))
    );
  }, [companies]);

  useEffect(() => {
    setRoleOptions(roles.map((r) => ({ value: r.id, label: r.roleName })));
  }, [roles]);

  // Fetch companies and roles once on mount
  useEffect(() => {
    const fetchDropdownData = async () => {
      setIsLoading(true);
      try {
        await fetchCompany(
          () => {},
          (error) => handleFetchError(error, "companies")
        );
        await fetchRole(
          () => {},
          (error) => handleFetchError(error, "roles")
        );
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDropdownData();
  }, [fetchCompany, fetchRole]);

  const handleFetchError = (error: any, resource: string) => {
    api.error({
      message: "Error",
      description: error?.message || `Failed to fetch ${resource}`,
      placement: "topRight",
      duration: 4.5,
    });
  };

  // Initialize or reset form based on mode and selectedEmployee
  useEffect(() => {
    if (viewMode !== "new" && selectedEmployee) {
      const transformedEmployee: EmployeeFormValues = {
        ...selectedEmployee,
        password: "",
        confirmPassword: "",
      };
      initialValues.current = transformedEmployee;
      form.setFieldsValue({
        ...transformedEmployee,
        dateofBirth: transformedEmployee.dateofBirth
          ? dayjs(transformedEmployee.dateofBirth)
          : null,
      });

      // Set labels for dropdowns
      const comp = companyOptions.find(
        (opt) => opt.value === selectedEmployee.companyid
      );
      setSelectedCompanyLabel(comp?.label || "");

      const rol = roleOptions.find(
        (opt) => opt.value === selectedEmployee.roleid
      );
      setSelectedRoleLabel(rol?.label || "");
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
      setSelectedCompanyLabel("");
      setSelectedRoleLabel("");
    }
  }, [form, viewMode, selectedEmployee, companyOptions, roleOptions]);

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
      const employeeData: EMPLOYEE = {
        ...values,
        id:
          viewMode === "edit" && selectedEmployee?.id
            ? selectedEmployee.id
            : values.id,
        dateofBirth: values.dateofBirth,
      };

      if (viewMode === "new" && createEmployee) {
        await createEmployee(
          employeeData,
          () => {
            onSuccess?.();
            closeedit();
            form.resetFields();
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
        dateofBirth: selectedEmployee.dateofBirth
          ? dayjs(selectedEmployee.dateofBirth)
          : null,
      });
      const comp = companyOptions.find(
        (opt) => opt.value === selectedEmployee.companyid
      );
      setSelectedCompanyLabel(comp?.label || "");
      const rol = roleOptions.find(
        (opt) => opt.value === selectedEmployee.roleid
      );
      setSelectedRoleLabel(rol?.label || "");
    } else {
      form.setFieldsValue(initialFieldValues);
      setSelectedCompanyLabel("");
      setSelectedRoleLabel("");
    }
  };

  const handleDropdownChange = (field: string, value: string, option: any) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    form.setFieldsValue({ [field]: value });

    switch (field) {
      case "companyid":
        setSelectedCompanyLabel(selectedOption?.label || "");
        break;
      case "roleid":
        setSelectedRoleLabel(selectedOption?.label || "");
        break;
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
                name="companyid"
                label="Company"
                rules={[
                  { required: true, message: "Please select a company!" },
                ]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={companyOptions}
                    onSelect={(value, option) =>
                      handleDropdownChange("companyid", value, option)
                    }
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ companyid: "" });
                        setSelectedCompanyLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ companyid: option.value });
                        setSelectedCompanyLabel(option.label);
                      } else {
                        setSelectedCompanyLabel(value);
                      }
                    }}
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
                name="roleid"
                label="Role"
                rules={[{ required: true, message: "Please select a role!" }]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={roleOptions}
                    onSelect={(value, option) =>
                      handleDropdownChange("roleid", value, option)
                    }
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ roleid: "" });
                        setSelectedRoleLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ roleid: option.value });
                        setSelectedRoleLabel(option.label);
                      } else {
                        setSelectedRoleLabel(value);
                      }
                    }}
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
                name="employmentIdNumber"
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

const mapStateToProps = (state: any) => ({
  companies: state.companyReducer?.companies || [],
  roles: state.roleReducer?.roles || [],
});

const mapActionsToProps = {
  createEmployee: actionCreators.createEmployee,
  updateEmployee: actionCreators.updateEmployee,
  fetchCompany: actioncompanyCreators.fetchCompany,
  fetchRole: actionroleCreators.fetchRole,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateEmployee);
