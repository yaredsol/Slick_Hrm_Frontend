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
import * as actionCreators from "../../../state/actionCreators/grnActions";
import { GRN } from "../../../state/actions/actionGRN";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";

interface GRNFormValues {
  id?: string;
  companyId: string;
  carId: string;
  motorNo: string;
  chancyNo: string;
  modelNo: string;
  approvedBy: string;
}

interface CreateGRNProps {
  viewMode: "new" | "edit";
  selectedGRN?: GRNFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createGRN: (
    data: GRN,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateGRN: (
    id: string,
    data: Partial<GRN>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCompany: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: GRNFormValues = {
  companyId: "",
  carId: "",
  motorNo: "",
  chancyNo: "",
  modelNo: "",
  approvedBy: "",
};

const CreateGRN: React.FC<CreateGRNProps> = ({
  viewMode = "new",
  selectedGRN,
  closeedit,
  onSuccess,
  createGRN,
  updateGRN,
  fetchCompany,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<GRNFormValues>(initialFieldValues);
  const [fetchCompanyOptions, setCompanyOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCompanyLabel, setSelectedCompanyLabel] = useState<string>("");

  // Fetch companies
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
        setIsLoading(false);

        if (viewMode === "edit" && selectedGRN?.companyId) {
          const selectedOption = options.find(
            (option) => option.value === selectedGRN.companyId
          );
          if (selectedOption) {
            form.setFieldsValue({
              companyId: selectedOption.value,
            });
            setSelectedCompanyLabel(selectedOption.label);
          }
        }
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch companies",
          placement: "topRight",
          duration: 4.5,
        });
        setCompanyOptions([]);
        setIsLoading(false);
      }
    );
  }, [fetchCompany, viewMode, selectedGRN, form, api]);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedGRN) {
      initialValues.current = {
        id: selectedGRN.id,
        companyId: selectedGRN.companyId ?? "",
        carId: selectedGRN.carId ?? "",
        motorNo: selectedGRN.motorNo ?? "",
        chancyNo: selectedGRN.chancyNo ?? "",
        modelNo: selectedGRN.modelNo ?? "",
        approvedBy: selectedGRN.approvedBy ?? "",
      };
      form.setFieldsValue(initialValues.current);
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedGRN]);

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

  const onFinish = async (values: GRNFormValues) => {
    try {
      const grnData: GRN = {
        id: viewMode === "edit" && selectedGRN?.id ? selectedGRN.id : "",
        companyId: values.companyId,
        carId: values.carId,
        motorNo: values.motorNo,
        chancyNo: values.chancyNo,
        modelNo: values.modelNo,
        approvedBy: values.approvedBy,
      };

      if (viewMode === "new") {
        await createGRN(
          grnData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
            setSelectedCompanyLabel("");
          },
          handleError
        );
      } else if (selectedGRN?.id) {
        await updateGRN(
          selectedGRN.id,
          grnData,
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
    if (viewMode === "edit" && selectedGRN) {
      form.setFieldsValue(initialValues.current);
    } else {
      form.setFieldsValue(initialFieldValues);
    }
    setSelectedCompanyLabel("");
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
        title={viewMode === "new" ? "Create GRN" : "Update GRN"}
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
                name="car"
                label="Car"
                rules={[{ required: true, message: "Please input car ID!" }]}
              >
                <Input placeholder="Enter car" />
              </Form.Item>

              <Form.Item
                name="motorNo"
                label="Motor Number"
                rules={[{ required: true, message: "Please input motor number!" }]}
              >
                <Input placeholder="Enter motor number" />
              </Form.Item>

              <Form.Item
                name="companyId"
                label="Company"
                rules={[{ required: true, message: "Please select a company!" }]}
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
                    placeholder="Select company"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                    notFoundContent={
                      isLoading ? "Loading..." : "No companies found"
                    }
                  />
                </Spin>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="chancyNo"
                label="Chancy Number"
                rules={[{ required: true, message: "Please input chancy number!" }]}
              >
                <Input placeholder="Enter chancy number" />
              </Form.Item>

              <Form.Item
                name="modelNo"
                label="Model Number"
                rules={[{ required: true, message: "Please input model number!" }]}
              >
                <Input placeholder="Enter model number" />
              </Form.Item>

              {/* <Form.Item
                name="approvedBy"
                label="Approved By"
                rules={[{ required: true, message: "Please input approver name!" }]}
              >
                <Input placeholder="Enter approver name" />
              </Form.Item> */}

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
  createGRN: actionCreators.createGRN,
  updateGRN: actionCreators.updateGRN,
  fetchCompany: actionCompanyCreators.fetchCompany,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateGRN);