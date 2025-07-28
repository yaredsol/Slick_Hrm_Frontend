import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/companyActions";
import { COMPANY } from "../../../state/actions/actionCompany";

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
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<CompanyFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedCompany) {
      initialValues.current = { ...selectedCompany };
      form.setFieldsValue(selectedCompany);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedCompany]);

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
        id: viewMode === "edit" && selectedCompany?.id ? selectedCompany.id : "",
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
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleReset = () => {
    form.setFieldsValue(initialFieldValues);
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
                  { required: true, message: "Please input company website!" },
                  {
                    type: "url",
                    message: "Please enter a valid URL (e.g., https://example.com)",
                  },
                ]}
              >
                <Input placeholder="Enter company website" />
              </Form.Item>

              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: "Please input company email!" },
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
                  // {
                  //   required: true,
                  //   message: "Please input mobile number!",
                  // },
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
                label="Business Group ID"
                rules={[
                  {
                    required: true,
                    message: "Please input business group ID!",
                  },
                ]}
              >
                <Input placeholder="Enter business group ID" />
              </Form.Item>

              <Form.Item
                name="daysUntilHardDelete"
                label="Days Until Hard Delete"
                rules={[
                  {
                    required: true,
                    message: "Please enter days until hard delete!",
                  },
                  {
                    type: "number",
                    min: 0,
                    message: "Must be a positive number!",
                  },
                ]}
              >
                <Input
                  type="number"
                  placeholder="Enter days until hard delete"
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
  createCompany: actionCreators.createCompany,
  updateCompany: actionCreators.updateCompany,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateCompany);