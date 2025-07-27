import React, { useEffect, useRef } from "react";
import { Button, Card, Form, Input, notification, Row, Col } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/branchActions";
import { BRANCH } from "../../../state/actions/actionBranch";

interface BranchFormValues {
  id?: string;
  branchName: string;
  branchAddress: string;
  companyid: string;
  daysUntilHardDelete: number;
}

interface CreateBranchProps {
  viewMode: "new" | "edit";
  selectedBranch?: BranchFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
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
}

const initialFieldValues: BranchFormValues = {
  branchName: "",
  branchAddress: "",
  companyid: "",
  daysUntilHardDelete: 45,
};

const CreateBranch: React.FC<CreateBranchProps> = ({
  viewMode = "new",
  selectedBranch,
  closeedit,
  onSuccess,
  createBranch,
  updateBranch,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<BranchFormValues>(initialFieldValues);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedBranch) {
      initialValues.current = { ...selectedBranch };
      form.setFieldsValue(selectedBranch);
    } else {
      initialValues.current = { ...initialFieldValues };
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedBranch]);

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
        companyid: values.companyid,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createBranch(
          branchData,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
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
                name="companyid"
                label="Company ID"
                rules={[
                  { required: true, message: "Please input company ID!" },
                ]}
              >
                <Input placeholder="Enter company ID" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="branchAddress"
                label="Branch Address"
                rules={[
                  { required: true, message: "Please input branch address!" },
                ]}
              >
                <Input.TextArea rows={4} placeholder="Enter branch address" />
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
  createBranch: actionCreators.createBranch,
  updateBranch: actionCreators.updateBranch,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateBranch);