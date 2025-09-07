import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  notification,
  Row,
  Col,
  Select,
  Upload,
  Spin,
} from "antd";
import {
  MinusCircleOutlined,
  PlusOutlined,
  CloseCircleOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/grnActions";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";
import * as actionCarCreators from "../../../state/actionCreators/carActions";

interface GRNCarItem {
  carId?: string;
  quantity?: number;
  motorNo?: string;
  modelNo?: string;
  chassisNo?: string;
}

interface GRNOtherItem {
  itemDescription?: string;
  quantity?: number;
  totalPrice?: number;
}

interface GRNFormValues {
  companyId?: string;
  signedDocument?: any;
  itemType?: "car" | "other";
  carItems?: GRNCarItem[];
  otherItems?: GRNOtherItem[];
}

interface CreateGRNProps {
  viewMode: "new" | "edit";
  selectedGRN?: any;
  closeedit: () => void;
  onSuccess?: () => void;
  createGRN: (
    data: any,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateGRN: (
    id: string,
    data: any,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCompany: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllCars: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const CreateGRN: React.FC<CreateGRNProps> = ({
  viewMode = "new",
  selectedGRN,
  closeedit,
  onSuccess,
  createGRN,
  updateGRN,
  fetchCompany,
  fetchAllCars,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const [companyOptions, setCompanyOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [carOptions, setCarOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoadingCompany, setIsLoadingCompany] = useState(false);
  const [fileList, setFileList] = useState<any[]>([]);
  const [itemType, setItemType] = useState<"car" | "other">("car");

  // Fetch Companies
  useEffect(() => {
    setIsLoadingCompany(true);
    fetchCompany(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((company: { id: string; name: string }) => ({
              value: company.id,
              label: company.name,
            }))
          : [];
        setCompanyOptions(options);
        setIsLoadingCompany(false);

        if (viewMode === "edit" && selectedGRN?.companyId) {
          form.setFieldsValue({ companyId: selectedGRN.companyId });
        }
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch companies",
        });
        setIsLoadingCompany(false);
      }
    );
  }, [fetchCompany, viewMode, selectedGRN, form, api]);

  // Fetch Cars
  useEffect(() => {
    fetchAllCars(
      (data) =>
        setCarOptions(
          data.map((c: any) => ({ value: c.id, label: c.carName }))
        ),
      (error) =>
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch cars",
        })
    );
  }, [fetchAllCars]);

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
      const payload = { ...values, signedDocument: fileList[0] || null };
      if (viewMode === "new") {
        await createGRN(
          payload,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
            setFileList([]);
          },
          handleError
        );
      } else if (selectedGRN?.id) {
        await updateGRN(
          selectedGRN.id,
          payload,
          () => {
            if (onSuccess) onSuccess();
            closeedit();
            setFileList([]);
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    }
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
              form.resetFields();
              setFileList([]);
            }}
          />
        }
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            carItems: [{ quantity: 1 }],
            otherItems: [{ quantity: 1 }],
            itemType: "car",
          }}
        >
          {/* Company Selection */}
          <Form.Item
            name="companyId"
            label="Company"
            rules={[{ required: true, message: "Please select a company!" }]}
          >
            <Spin spinning={isLoadingCompany}>
              <Select
                placeholder="Select company"
                options={companyOptions}
                style={{ width: 300 }}
              />
            </Spin>
          </Form.Item>

          {/* Item Type Selection */}
          <Form.Item
            name="itemType"
            label="Item Type"
            rules={[{ required: true, message: "Please select item type!" }]}
          >
            <Select
              options={[
                { value: "car", label: "Car" },
                { value: "other", label: "Other Item" },
              ]}
              style={{ width: 300 }}
              onChange={(val) => {
                setItemType(val);
                if (val === "other") {
                  form.setFieldsValue({ otherItems: [{ quantity: 1 }] });
                } else {
                  form.setFieldsValue({ carItems: [{ quantity: 1 }] });
                }
              }}
            />
          </Form.Item>

          {/* Signed Document Upload */}
          <Form.Item label="Signed Document">
            <Upload
              beforeUpload={(file) => {
                setFileList([file]);
                return false;
              }}
              onRemove={() => setFileList([])}
              fileList={fileList}
            >
              <Button icon={<UploadOutlined />}>Upload Document</Button>
            </Upload>
          </Form.Item>

          {/* Car Items Dynamic List */}
          {itemType === "car" && (
            <Form.List name="carItems">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Row
                      key={key}
                      gutter={16}
                      align="middle"
                      style={{ marginBottom: 8 }}
                    >
                      <Col span={5}>
                        <Form.Item
                          {...restField}
                          name={[name, "carId"]}
                          rules={[{ required: true, message: "Select a car" }]}
                        >
                          <Select
                            placeholder="Select Car"
                            options={carOptions}
                            style={{ width: "100%" }}
                          />
                        </Form.Item>
                      </Col>
                      <Col span={3}>
                        <Form.Item
                          {...restField}
                          name={[name, "quantity"]}
                          initialValue={1}
                        >
                          <InputNumber
                            min={1}
                            value={1}
                            readOnly
                            style={{ width: "100%" }}
                          />
                        </Form.Item>
                      </Col>
                      <Col span={4}>
                        <Form.Item
                          {...restField}
                          name={[name, "motorNo"]}
                          rules={[
                            { required: true, message: "Enter motor number" },
                          ]}
                        >
                          <Input placeholder="Motor No" />
                        </Form.Item>
                      </Col>
                      <Col span={4}>
                        <Form.Item
                          {...restField}
                          name={[name, "modelNo"]}
                          rules={[
                            { required: true, message: "Enter model number" },
                          ]}
                        >
                          <Input placeholder="Model No" />
                        </Form.Item>
                      </Col>
                      <Col span={4}>
                        <Form.Item
                          {...restField}
                          name={[name, "chassisNo"]}
                          rules={[
                            { required: true, message: "Enter chassis number" },
                          ]}
                        >
                          <Input placeholder="Chassis No" />
                        </Form.Item>
                      </Col>
                      <Col span={4}>
                        <MinusCircleOutlined
                          onClick={() => remove(name)}
                          style={{ fontSize: 20, color: "red" }}
                        />
                        <PlusOutlined
                          onClick={() => add()}
                          style={{
                            fontSize: 20,
                            color: "green",
                            marginLeft: 8,
                          }}
                        />
                      </Col>
                    </Row>
                  ))}
                </>
              )}
            </Form.List>
          )}

          {/* Other Items Dynamic List */}
          {itemType === "other" && (
            <Form.List name="otherItems">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Row
                      key={key}
                      gutter={16}
                      align="middle"
                      style={{ marginBottom: 8 }}
                    >
                      <Col span={8}>
                        <Form.Item
                          {...restField}
                          name={[name, "itemDescription"]}
                          rules={[
                            {
                              required: true,
                              message: "Enter item description",
                            },
                          ]}
                        >
                          <Input placeholder="Item Description" />
                        </Form.Item>
                      </Col>
                      <Col span={4}>
                        <Form.Item
                          {...restField}
                          name={[name, "quantity"]}
                          initialValue={1}
                          rules={[
                            { required: true, message: "Enter quantity" },
                          ]}
                        >
                          <InputNumber min={1} style={{ width: "100%" }} />
                        </Form.Item>
                      </Col>
                      <Col span={4}>
                        <Form.Item
                          {...restField}
                          name={[name, "totalPrice"]}
                          rules={[
                            { required: true, message: "Enter total price" },
                          ]}
                        >
                          <InputNumber
                            min={0}
                            style={{ width: "100%" }}
                            placeholder="Total Price"
                          />
                        </Form.Item>
                      </Col>
                      <Col span={4}>
                        <MinusCircleOutlined
                          onClick={() => remove(name)}
                          style={{ fontSize: 20, color: "red" }}
                        />
                        <PlusOutlined
                          onClick={() => add()}
                          style={{
                            fontSize: 20,
                            color: "green",
                            marginLeft: 8,
                          }}
                        />
                      </Col>
                    </Row>
                  ))}
                </>
              )}
            </Form.List>
          )}

          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
              {viewMode === "new" ? "Submit" : "Update"}
            </Button>
            <Button htmlType="button" onClick={() => form.resetFields()}>
              Reset
            </Button>
          </Form.Item>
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
  fetchAllCars: actionCarCreators.fetchCar,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateGRN);
