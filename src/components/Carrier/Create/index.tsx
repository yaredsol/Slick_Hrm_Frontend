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
// Import Carrier actions
import * as actionCreators from "../../../state/actionCreators/carrierActions";
import { CARRIER } from "../../../state/actions/actionCarrier";
// Import Company actions (for the company dropdown)
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";

interface CarrierFormValues {
  id?: string;
  plateNumber: string;
  driver: string;
  companyId: string;
  capacity: number;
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
  fetchCompany: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: CarrierFormValues = {
  plateNumber: "",
  driver: "",
  companyId: "",
  capacity: 0,
  description: "",
  daysUntilHardDelete: 45, // Default value, can be changed
};

const CreateCarrier: React.FC<CreateCarrierProps> = ({
  viewMode = "new",
  selectedCarrier,
  closeedit,
  onSuccess,
  createCarrier,
  updateCarrier,
  fetchCompany,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CarrierFormValues>(initialFieldValues);
  const [fetchCompanyOptions, setCompanyOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCompanyLabel, setSelectedCompanyLabel] = useState<string>("");

  // Fetch companies for the dropdown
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

        if (viewMode === "edit" && selectedCarrier?.companyId) {
          const selectedOption = options.find(
            (option) => option.value === selectedCarrier.companyId
          );
          if (selectedOption) {
            form.setFieldsValue({
              companyId: selectedOption.value,
            });
            setSelectedCompanyLabel(selectedOption.label);
          } else {
            console.warn(
              `Company ID ${selectedCarrier.companyId} not found in options`
            );
          }
        }
      },
      (error) => {
        console.error("Error details:", error);
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch Companies",
          placement: "topRight",
          duration: 4.5,
        });
        setCompanyOptions([]);
        setIsLoading(false);
      }
    );
  }, [fetchCompany, viewMode, selectedCarrier, form, api]);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedCarrier) {
      const transformedCarrier: CarrierFormValues = {
        id: selectedCarrier.id,
        plateNumber: selectedCarrier.plateNumber ?? "",
        driver: selectedCarrier.driver ?? "",
        companyId: selectedCarrier.companyId ?? "",
        capacity: selectedCarrier.capacity ?? 0,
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

  const onFinish = async (values: CarrierFormValues) => {
    try {
      const carrierData: CARRIER = {
        id: viewMode === "edit" && selectedCarrier?.id ? selectedCarrier.id : "",
        plateNumber: values.plateNumber,
        driver: values.driver,
        companyId: values.companyId,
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
            setSelectedCompanyLabel("");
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
    if (viewMode === "edit" && selectedCarrier) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedCarrier.id,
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
                name="driver"
                label="Driver"
                rules={[
                  { required: true, message: "Please input driver name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter driver name" />
              </Form.Item>
              <Form.Item
                name="capacity"
                label="Capacity"
                rules={[
                  { required: true, message: "Please input capacity!" },
                  {
                    type: 'number',
                    min: 1,
                    message: 'Capacity must be at least 1!',
                  },
                ]}
              >
                <InputNumber 
                  placeholder="Enter capacity" 
                  style={{ width: '100%' }}
                  min={1}
                />
              </Form.Item>
            </Col>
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
  fetchCompany: actionCompanyCreators.fetchCompany,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCarrier);