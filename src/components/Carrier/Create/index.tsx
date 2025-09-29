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
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/carrierActions";
import { CARRIER } from "../../../state/actions/actionCarrier";
// 🔹 Import employee actions instead of company actions
import * as actionEmployeeCreators from "../../../state/actionCreators/employeeAction";

interface CarrierFormValues {
  id?: string;
  plateNumber: string;
  employeeId: string;
  capacity: string;
  description?: string;
  daysUntilHardDelete: number;
}
interface CreateCarrierProps {
  viewMode: "new" | "edit";
  selectedCarrier?: CarrierFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createCarrier: (
    data: CARRIER,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateCarrier: (
    id: string,
    data: Partial<CARRIER>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchEmployee: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CarrierFormValues = {
  plateNumber: "",
  employeeId: "",
  capacity: "",
  description: "",
  daysUntilHardDelete: 45,
};

const CreateCarrier: React.FC<CreateCarrierProps> = ({
  viewMode = "new",
  selectedCarrier,
  closeedit,
  onSuccess,
  createCarrier,
  updateCarrier,
  fetchEmployee,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CarrierFormValues>(initialFieldValues);

  // 🔹 Employee options state
  const [employeeOptions, setEmployeeOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedEmployeeLabel, setSelectedEmployeeLabel] =
    useState<string>("");

  // 🔹 Fetch employees for dropdown
  useEffect(() => {
    setIsLoading(true);
    fetchEmployee(
      (data) => {
        const options = Array.isArray(data)
          ? data.map(
              (emp: { id: string; firstName: string; lastName: string }) => ({
                value: emp.id,
                label: emp.firstName + "  " + emp.lastName,
              })
            )
          : [];
        setEmployeeOptions(options);
        setIsLoading(false);

        if (viewMode === "edit" && selectedCarrier?.employeeId) {
          const selectedOption = options.find(
            (option) => option.value === selectedCarrier.employeeId
          );
          if (selectedOption) {
            form.setFieldsValue({
              employeeId: selectedOption.value,
            });
            setSelectedEmployeeLabel(selectedOption.label);
          } else {
            console.warn(
              `Employee ID ${selectedCarrier.employeeId} not found in options`
            );
          }
        }
      },
      (error) => {
        console.error("Error fetching employees:", error);
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch employees",
          placement: "topRight",
          duration: 4.5,
        });
        setEmployeeOptions([]);
        setIsLoading(false);
      }
    );
  }, [fetchEmployee, viewMode, selectedCarrier, form, api]);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedCarrier) {
      const transformedCarrier: CarrierFormValues = {
        id: selectedCarrier.id,
        plateNumber: selectedCarrier.plateNumber ?? "",
        employeeId: selectedCarrier.employeeId ?? "",
        capacity: selectedCarrier.capacity ?? "",
        description: selectedCarrier.description ?? "",
        daysUntilHardDelete: selectedCarrier.daysUntilHardDelete ?? 45,
      };
      initialValues.current = transformedCarrier;
      form.setFieldsValue(transformedCarrier);
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedCarrier]);

  // Temp ID generator
  const generateTempId = (): string =>
    `temp-${Math.random().toString(36).substr(2, 9)}`;

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: CarrierFormValues) => {
    try {
      const carrierData: CARRIER = {
        id:
          viewMode === "edit" && selectedCarrier?.id ? selectedCarrier.id : "",
        plateNumber: values.plateNumber,
        employeeId: values.employeeId,
        capacity: values.capacity,
        description: values.description,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createCarrier(
          carrierData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
            setSelectedEmployeeLabel("");
          },
          handleError
        );
      } else if (selectedCarrier?.id) {
        await updateCarrier(
          selectedCarrier.id,
          carrierData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            setSelectedEmployeeLabel("");
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleReset = () => {
    if (viewMode === "edit" && selectedCarrier) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedCarrier.id,
      });
      setSelectedEmployeeLabel("");
    } else {
      form.setFieldsValue({
        ...initialFieldValues,
        id: generateTempId(),
      });
      setSelectedEmployeeLabel("");
    }
  };

  const handleEmployeeChange = (
    value: string,
    option:
      | { value: string; label: string }
      | { value: string; label: string }[]
  ) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    form.setFieldsValue({ employeeId: value });
    setSelectedEmployeeLabel(selectedOption.label);
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Carrier" : "Update Carrier"}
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
                name="plateNumber"
                label="Plate Number"
                rules={[
                  { required: true, message: "Please input plate number!" },
                ]}
              >
                <Input placeholder="Enter plate number" />
              </Form.Item>
              <Form.Item
                name="employeeId"
                label="Driver (Employee)"
                rules={[
                  { required: true, message: "Please select an Employee!" },
                ]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={employeeOptions}
                    onSelect={handleEmployeeChange}
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ employeeId: "" });
                        setSelectedEmployeeLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ employeeId: option.value });
                        setSelectedEmployeeLabel(option.label);
                      } else {
                        setSelectedEmployeeLabel(value);
                      }
                    }}
                    value={selectedEmployeeLabel}
                    placeholder="Select Employee"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No Employee found"
                    }
                  />
                </Spin>
              </Form.Item>
              <Form.Item
                name="capacity"
                label="Capacity"
                rules={[{ required: true, message: "Please input capacity!" }]}
              >
                <Input
                  placeholder="Enter capacity"
                  style={{ width: "100%" }}
                  min={1}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="description" label="Description">
                <Input.TextArea rows={4} placeholder="Enter description" />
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
  createCarrier: actionCreators.createCarrier,
  updateCarrier: actionCreators.updateCarrier,
  fetchEmployee: actionEmployeeCreators.fetchEmployee, // 🔹 use employee actions
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCarrier);
