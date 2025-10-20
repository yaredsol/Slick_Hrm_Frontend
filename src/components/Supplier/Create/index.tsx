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
  Select ,
} from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/supplierActions";
import * as actionSupplierTypeCreators from "../../../state/actionCreators/supplierTypeActions";
import { SUPPLIER } from "../../../state/actions/actionSupplier";

interface SupplierFormValues {
  id?: string;
  name: string;
  address: string;
  website: string;
  email: string;
  mobileNo: string;
  officePhone: string;
  tinNo: string;
  supplierTypeId: string;
  supplierTypeName: string;
  daysUntilHardDelete: number;
}

// Define callback types to match Redux action creator expectations
type SuccessCallback = (data?: any) => void;
type ErrorCallback = (error: any) => void;

interface CreateSupplierProps {
  viewMode: "new" | "edit";
  selectedSupplier?: SUPPLIER; // Use SUPPLIER to match Redux state
  closeedit: () => void;
  onSuccess?: () => void;
  createSupplier: (
    data: SUPPLIER,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  updateSupplier: (
    id: string,
    data: Partial<SUPPLIER>,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchSupplierType: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
}

const initialFieldValues: SupplierFormValues = {
  name: "",
  address: "",
  website: "",
  email: "",
  mobileNo: "",
  officePhone: "",
  tinNo: "",
  supplierTypeId: "",
  supplierTypeName: " ",
  daysUntilHardDelete: 45,
};

const CreateSupplier: React.FC<CreateSupplierProps> = ({
  viewMode = "new",
  selectedSupplier,
  closeedit,
  onSuccess,
  createSupplier,
  updateSupplier,
  fetchSupplierType,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<SupplierFormValues>(initialFieldValues);
  const [supplierTypeOptions, setSupplierTypeOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [selectedSupplierTypeName, setSelectedSupplierTypeName] = useState<string>("");

  // Fetch supplier types on component mount
  useEffect(() => {
    fetchSupplierType(
      (data) => {
        const options = data.map((type: { id: string; typeName: string }) => ({
          value: type.id,
          label: type.typeName,
        }));
        setSupplierTypeOptions(options);

        // Set supplier type name for edit mode
        if (viewMode === "edit" && selectedSupplier?.supplierTypeId) {
          const foundType = data.find((type: { id: string; typeName: string }) => 
            type.id === selectedSupplier.supplierTypeId
          );
          if (foundType) {
            setSelectedSupplierTypeName(foundType.typeName);
          }
        }
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch supplier types",
          placement: "topRight",
          duration: 4.5,
        });
      }
    );
  }, [fetchSupplierType, viewMode, selectedSupplier, form, api]);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedSupplier) {
      const transformedSupplier: SupplierFormValues = {
        id: selectedSupplier.id,
        name: selectedSupplier.name ?? "",
        address: selectedSupplier.address ?? "",
        website: selectedSupplier.website ?? "",
        email: selectedSupplier.email ?? "",
        mobileNo: selectedSupplier.mobileNo ?? "",
        officePhone: selectedSupplier.officePhone ?? "",
        tinNo: selectedSupplier.tinNo ?? "",
        supplierTypeId: selectedSupplier.supplierTypeId ?? "",
        supplierTypeName: selectedSupplier.supplierTypeName ?? "",
        daysUntilHardDelete: selectedSupplier.daysUntilHardDelete ?? 45,
      };
      initialValues.current = transformedSupplier;
      form.setFieldsValue(transformedSupplier);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedSupplier]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: SupplierFormValues) => {
    try {
      const supplierData: SUPPLIER = {
        id:
          viewMode === "edit" && selectedSupplier?.id
            ? selectedSupplier.id
            : "",
        name: values.name,
        address: values.address,
        website: values.website,
        email: values.email,
        mobileNo: values.mobileNo,
        officePhone: values.officePhone,
        tinNo: values.tinNo,
        supplierTypeId: values.supplierTypeId,
        supplierTypeName: values.supplierTypeName,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createSupplier(
          supplierData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
            setSelectedSupplierTypeName("");
          },
          handleError
        );
      } else if (selectedSupplier?.id) {
        await updateSupplier(
          selectedSupplier.id,
          supplierData,
          () => {
            if (onSuccess) onSuccess();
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
    form.setFieldsValue(initialFieldValues); // Always reset to empty values
    setSelectedSupplierTypeName("");
  };

  const handleSupplierTypeChange = (option: any) => {
  form.setFieldsValue({ supplierTypeId: option.value }); 
  setSelectedSupplierTypeName(option.label); 
};


  const handleSupplierTypeSearch = (value: string) => {
    setSelectedSupplierTypeName(value);
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Supplier" : "Update Supplier"}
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
                label="Supplier Name"
                rules={[
                  { required: true, message: "Please input supplier name!" },
                  {
                    pattern: /^[a-zA-Z\s]*$/,
                    message: "Please use only letters and spaces!",
                  },
                ]}
              >
                <Input placeholder="Enter supplier name" />
              </Form.Item>
              <Form.Item
                name="address"
                label="Address"
                rules={[
                  {
                    required: true,
                    message: "Please input Address!",
                  },
                ]}
              >
                <Input placeholder="Enter Address" />
              </Form.Item>
              <Form.Item
                name="website"
                label="Website"
                rules={[
                  {
                    required: true,
                    message: "Please input Website!",
                  },
                ]}
              >
                <Input placeholder="Enter Website" />
              </Form.Item>
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  {
                    required: true,
                    message: "Please input Email!",
                  },
                ]}
              >
                <Input placeholder="Enter Email" />
              </Form.Item>
              <Form.Item
                name="mobileNo"
                label="Mobile Phone"
                rules={[
                  {
                    required: true,
                    message: "Please input Mobile Phone!",
                  },
                  {
                    pattern: /^(\+?\d{1,3}[- ]?)?\d{9,15}$/,
                    message: "Enter a valid Mobile phone number",
                  },
                ]}
              >
                <Input placeholder="Enter Mobile Phone" />
              </Form.Item>
              <Form.Item
                name="officePhone"
                label="Office Phone"
                rules={[
                  {
                    required: true,
                    message: "Please input Office Phone!",
                  },
                  {
                    pattern: /^(\+?\d{1,3}[- ]?)?\d{9,15}$/,
                    message: "Enter a valid office phone number",
                  },
                ]}
              >
                <Input placeholder="Enter Office Phone" />
              </Form.Item>
              <Form.Item
                name="tinNo"
                label="Tin No"
                rules={[
                  {
                    required: true,
                    message: "Please input Tin No!",
                  },
                  {
                    pattern: /^(\+?\d{1,3}[- ]?)?\d{9,15}$/,
                    message: "Enter a valid Tin No",
                  },
                ]}
              >
                <Input placeholder="Enter Tin No" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="supplierTypeId"
                label="Supplier Type"
                rules={[
                  {
                    required: true,
                    message: "Please select a Supplier Type!",
                  },
                ]}
              >
                <Select
                    showSearch
                    labelInValue
                    placeholder="Select Supplier Type"
                    options={supplierTypeOptions}
                    value={
                      selectedSupplierTypeName
                        ? { value: form.getFieldValue("supplierTypeId"), label: selectedSupplierTypeName }
                        : undefined
                    }
                    onChange={(option) => {
                      form.setFieldsValue({ supplierTypeId: option.value });
                      setSelectedSupplierTypeName(option.label);
                    }}
                    filterOption={(input, option) =>
                      (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
                    }
                  />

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
  createSupplier: actionCreators.createSupplier,
  updateSupplier: actionCreators.updateSupplier,
  fetchSupplierType: actionSupplierTypeCreators.fetchSupplierType,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateSupplier);