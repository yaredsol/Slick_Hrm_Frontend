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
  DatePicker,
  Select,
  Typography,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/employeeAction";
import { EMPLOYEE } from "../../../state/actions/actionEmployee";
import * as actionBranchCreators from "../../../state/actionCreators/branchActions";
import dayjs from "dayjs";

const { Text } = Typography;

interface EmployeeFormValues {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  username: string;
  dateOfBirth: string;
  position: string;
  branchId: string;
  employmentIdNumber: string;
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
    onError: (error: any) => void
  ) => Promise<void>;
  updateEmployee?: (
    id: string,
    data: Partial<EMPLOYEE>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchBranches?: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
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
  username: "",
  dateOfBirth: "",
  position: "",
  branchId: "",
  employmentIdNumber: "",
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
  fetchBranches,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<EmployeeFormValues>(initialFieldValues);
  const [fetchBranchOptions, setBranchOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedBranchLabel, setSelectedBranchLabel] = useState<string>("");
  const [passwordVisible, setPasswordVisible] = useState(false);

  // Fetch branches
  useEffect(() => {
    if (fetchBranches) {
      setIsLoading(true);
      fetchBranches(
        (data) => {
          const options = Array.isArray(data)
            ? data.map((branch: { id: string; branchName: string }) => ({
                value: branch.id,
                label: branch.branchName,
              }))
            : [];
          setBranchOptions(options);
          setIsLoading(false);

          if (viewMode !== "new" && selectedEmployee?.branchId) {
            const selectedOption = options.find(
              (option) => option.value === selectedEmployee.branchId
            );
            if (selectedOption) {
              form.setFieldsValue({
                branchId: selectedOption.value,
              });
              setSelectedBranchLabel(selectedOption.label);
            }
          }
        },
        (error) => {
          console.error("Error fetching branches:", error);
          api.error({
            message: "Error",
            description: error?.message || "Failed to fetch branches",
            placement: "topRight",
            duration: 4.5,
          });
          setIsLoading(false);
        }
      );
    }
  }, [fetchBranches, viewMode, selectedEmployee, form, api]);

  // Initialize form values
  useEffect(() => {
    if (viewMode !== "new" && selectedEmployee) {
      const transformedEmployee: EmployeeFormValues = {
        ...selectedEmployee,
        firstName: selectedEmployee.firstName ?? "",
        lastName: selectedEmployee.lastName ?? "",
        email: selectedEmployee.email ?? "",
        phoneNumber: selectedEmployee.phoneNumber ?? "",
        username: selectedEmployee.username ?? "",
        dateOfBirth: selectedEmployee.dateOfBirth ?? "",
        position: selectedEmployee.position ?? "",
        branchId: selectedEmployee.branchId ?? "",
        employmentIdNumber: selectedEmployee.employmentIdNumber ?? "",
        tinNumber: selectedEmployee.tinNumber ?? "",
        daysUntilHardDelete: selectedEmployee.daysUntilHardDelete ?? 45,
      };
      initialValues.current = transformedEmployee;
      form.setFieldsValue({
        ...transformedEmployee,
        dateOfBirth: transformedEmployee.dateOfBirth
          ? dayjs(transformedEmployee.dateOfBirth)
          : null,
      });
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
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
      const employeeData: EMPLOYEE = {
        ...values,
        id: viewMode === "edit" && selectedEmployee?.id ? selectedEmployee.id : values.id,
        dateOfBirth: values.dateOfBirth,
      };

      if (viewMode === "new" && createEmployee) {
        await createEmployee(
          employeeData,
          () => {
            onSuccess?.();
            closeedit();
            form.resetFields();
            setSelectedBranchLabel("");
          },
          handleError
        );
      } else if (viewMode === "edit" && updateEmployee && selectedEmployee?.id) {
        await updateEmployee(
          selectedEmployee.id,
          employeeData,
          () => {
            onSuccess?.();
            closeedit();
            setSelectedBranchLabel("");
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
        dateOfBirth: selectedEmployee.dateOfBirth
          ? dayjs(selectedEmployee.dateOfBirth)
          : null,
      });
    } else {
      form.setFieldsValue(initialFieldValues);
    }
    setSelectedBranchLabel("");
  };

  const handleBranchChange = (
    value: string,
    option: { value: string; label: string } | { value: string; label: string }[]
  ) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    form.setFieldsValue({ branchId: value });
    setSelectedBranchLabel(selectedOption.label);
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
      pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      message: "Must contain uppercase, lowercase, number, and special character"
    }
  ];

  const isViewMode = viewMode === "view";
  const inputProps = isViewMode 
    ? { 
        bordered: false, 
        readOnly: true, 
        className: "view-mode-input" 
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
                <Input 
                  placeholder="Enter first name" 
                  {...inputProps} 
                />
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
                <Input 
                  placeholder="Enter last name" 
                  {...inputProps} 
                />
              </Form.Item>

              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: "Please input email!" },
                  { type: "email", message: "Invalid email format" },
                ]}
              >
                <Input 
                  placeholder="Enter email" 
                  type="email"
                  {...inputProps} 
                />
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
                <Input 
                  placeholder="Enter phone number" 
                  {...inputProps} 
                />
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
            </Col>

            <Col span={12}>
              <Form.Item
                name="username"
                label="Username"
                rules={[
                  { required: true, message: "Please input username!" },
                  {
                    pattern: /^[a-zA-Z0-9_]+$/,
                    message: "Alphanumeric and underscore only",
                  },
                ]}
              >
                <Input 
                  placeholder="Enter username" 
                  {...inputProps} 
                />
              </Form.Item>

              <Form.Item
                name="dateOfBirth"
                label="Date of Birth"
                rules={[
                  { required: true, message: "Please select date of birth!" },
                ]}
              >
                {isViewMode ? (
                  <Text>
                    {form.getFieldValue('dateOfBirth') 
                      ? dayjs(form.getFieldValue('dateOfBirth')).format('YYYY-MM-DD') 
                      : 'N/A'}
                  </Text>
                ) : (
                  <DatePicker
                    style={{ width: "100%" }}
                    placeholder="Select date of birth"
                    disabledDate={(current) => 
                      current && current > dayjs().endOf('day')
                    }
                  />
                )}
              </Form.Item>

              <Form.Item
                name="position"
                label="Position"
               rules={[
                  { required: true, message: "Please input employment ID!" },
                ]}
              >
                <Input 
                  placeholder="Enter Postion" 
                  {...inputProps} 
                />
              </Form.Item>

              <Form.Item
                name="branchId"
                label="Branch"
                rules={[
                  { required: true, message: "Please select a branch!" },
                ]}
              >
                {isViewMode ? (
                  <Text>{selectedBranchLabel || 'N/A'}</Text>
                ) : (
                  <Spin spinning={isLoading}>
                    <AutoComplete
                      options={fetchBranchOptions}
                      onSelect={handleBranchChange}
                      onChange={(value, option) => {
                        if (!value) {
                          form.setFieldsValue({ branchId: "" });
                          setSelectedBranchLabel("");
                        } else if (!Array.isArray(option) && option) {
                          form.setFieldsValue({ branchId: option.value });
                          setSelectedBranchLabel(option.label);
                        } else {
                          setSelectedBranchLabel(value);
                        }
                      }}
                      value={selectedBranchLabel}
                      placeholder="Select branch"
                      filterOption={(inputValue, option) =>
                        option?.label
                          ? String(option.label)
                              .toUpperCase()
                              .includes(String(inputValue).toUpperCase())
                          : false
                      }
                      disabled={isLoading}
                      notFoundContent={
                        isLoading ? "Loading..." : "No branches found"
                      }
                    />
                  </Spin>
                )}
              </Form.Item>

              <Form.Item
                name="employmentIdNumber"
                label="Employment ID"
                rules={[
                  { required: true, message: "Please input employment ID!" },
                ]}
              >
                <Input 
                  placeholder="Enter employment ID" 
                  {...inputProps} 
                />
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
                <Input 
                  placeholder="Enter TIN number" 
                  {...inputProps} 
                />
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
  fetchBranches: actionBranchCreators.fetchBranch,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateEmployee);