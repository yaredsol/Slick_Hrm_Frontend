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
  Upload,
  Select,
} from "antd";
import {
  MinusCircleOutlined,
  PlusOutlined,
  CloseCircleOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/grnActions";
import * as actionCarCreators from "../../../state/actionCreators/carActions";
import * as actionTransportPerformaCreators from "../../../state/actionCreators/transportperformaAction";
import { fileUrl } from "../../../AppURI";

interface GRNCarItem {
  carId?: string;
  quantity?: number;
  motorNo?: string;
  modelNo?: string;
  chassisNo?: string;
  totalCost?: number;
  sellingPrice?: number;
}

interface GRNFormValues {
  id: string;
  transportPerformaId?: string;
  signedDocument?: File | string;
  grnItems?: GRNCarItem[];
  grnNumber?: string;
  daysUntilHardDelete?: number;
  approvedstatus?: boolean;
}

interface CreateGRNProps {
  viewMode: "new" | "edit";
  selectedGRN?: GRNFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createGRN: (
    formData: FormData,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updateGRN: (
    id: string,
    formData: FormData,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllCars: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchTransportPerforma: (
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
  fetchAllCars,
  fetchTransportPerforma,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<GRNFormValues>({
    id: "",
    grnItems: [{ quantity: 1 }],
    daysUntilHardDelete: 45,
  });

  const [carOptions, setCarOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [submitting, setSubmitting] = useState(false);
  const [transportPerformaOptions, setTransportPerformaOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [selectedTransportPerformaLabel, setSelectedTransportPerformaLabel] =
    useState<string>("");
  const [isLoadingTransportPerforma, setIsLoadingTransportPerforma] =
    useState(false);
  const [fileList, setFileList] = useState<any[]>([]);

  useEffect(() => {
    if (viewMode === "edit" && selectedGRN) {
      const initValues: GRNFormValues = {
        id: selectedGRN.id,
        grnNumber: selectedGRN.grnNumber,
        transportPerformaId: selectedGRN.transportPerformaId,
        grnItems: selectedGRN.grnItems?.map((item: GRNCarItem) => ({
          carId: item.carId,
          quantity: item.quantity || 1,
          motorNo: item.motorNo,
          modelNo: item.modelNo,
          chassisNo: item.chassisNo,
          totalCost: item.totalCost,
          sellingPrice: item.sellingPrice,
        })) || [{ quantity: 1 }],
        signedDocument: selectedGRN.signedDocument,
        daysUntilHardDelete: selectedGRN.daysUntilHardDelete || 45,
        approvedstatus: selectedGRN.approvedstatus,
      };
      form.setFieldsValue(initValues);

      // Set the selected transport performa label if it exists
      if (selectedGRN.transportPerformaId) {
        const selectedPerforma = transportPerformaOptions.find(
          (option) => option.value === selectedGRN.transportPerformaId
        );
        if (selectedPerforma) {
          setSelectedTransportPerformaLabel(selectedPerforma.label);
        }
      }

      if (
        selectedGRN.signedDocument &&
        typeof selectedGRN.signedDocument === "string"
      ) {
        setFileList([
          {
            uid: "-1",
            name: "existing-document",
            status: "done",
            url: `${fileUrl}${selectedGRN.signedDocument}`,
          },
        ]);
      }
    } else {
      form.setFieldsValue(initialValues.current);
    }
  }, [viewMode, selectedGRN, form, api, transportPerformaOptions]);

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
  }, [fetchAllCars, api]);

  useEffect(() => {
    setIsLoadingTransportPerforma(true);
    fetchTransportPerforma(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((p: any) => ({ value: p.id, label: p.invoiceNo }))
          : [];
        setTransportPerformaOptions(options);
        setIsLoadingTransportPerforma(false);

        // If in edit mode and we have a selected transport performa, set its label
        if (viewMode === "edit" && selectedGRN?.transportPerformaId) {
          const selectedOption = options.find(
            (opt) => opt.value === selectedGRN.transportPerformaId
          );
          if (selectedOption) {
            setSelectedTransportPerformaLabel(selectedOption.label);
          }
        }
      },
      (error) => {
        api.error({
          message: "Error",
          description: error?.message || "Failed to fetch transport performa",
        });
        setIsLoadingTransportPerforma(false);
      }
    );
  }, [fetchTransportPerforma, api, viewMode, selectedGRN]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const handleTransportPerformaChange = (value: string, option: any) => {
    if (!value) {
      form.setFieldsValue({ transportPerformaId: "" });
      setSelectedTransportPerformaLabel("");
    } else if (!Array.isArray(option) && option) {
      form.setFieldsValue({ transportPerformaId: option.value });
      setSelectedTransportPerformaLabel(option.label);
    } else {
      setSelectedTransportPerformaLabel(value);
    }
  };

  const onFinish = async (values: GRNFormValues) => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      if (viewMode !== "new" && selectedGRN?.id) {
        formData.append("Id", selectedGRN.id);
      }
      if (values.transportPerformaId)
        formData.append("TransportPerformaId", values.transportPerformaId);

      // Add grnNumber to formData
      if (values.grnNumber) {
        formData.append("GRNNumber", values.grnNumber);
      } else if (viewMode === "edit" && selectedGRN?.grnNumber) {
        formData.append("GRNNumber", selectedGRN.grnNumber);
      }

      formData.append("RemoveSignedDocument", "false");

      if (values.grnItems) {
        const totalQuantity = values.grnItems.reduce(
          (sum, item) => sum + (item.quantity || 0),
          0
        );
        formData.append("TotalQuantity", totalQuantity.toString());
      }

      if (fileList.length > 0 && fileList[0].originFileObj) {
        formData.append("SignedDocument", fileList[0].originFileObj);
      }

      const isValidGuid = (value: string | undefined) =>
        value &&
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
          value
        )
          ? value
          : "";

      if (values.grnItems) {
        values.grnItems.forEach((item, index) => {
          formData.append(
            `GRNItems[${index}].CarId`,
            isValidGuid(item.carId) || ""
          );
          formData.append(
            `GRNItems[${index}].Quantity`,
            (item.quantity || 1).toString()
          );
          formData.append(`GRNItems[${index}].MotorNo`, item.motorNo || "");
          formData.append(`GRNItems[${index}].ModelNo`, item.modelNo || "");
          formData.append(`GRNItems[${index}].ChassisNo`, item.chassisNo || "");
          formData.append(
            `GRNItems[${index}].TotalCost`,
            item.totalCost !== undefined ? item.totalCost.toString() : ""
          );
          formData.append(
            `GRNItems[${index}].sellingPrice`,
            item.sellingPrice !== undefined ? item.sellingPrice.toString() : ""
          );
          formData.append(`GRNItems[${index}].GrnId`, "");
          formData.append(`GRNItems[${index}].ItemDescription`, "");
          formData.append(`GRNItems[${index}].SoldStatus`, "");
          formData.append(`GRNItems[${index}].GRNApprovalStaatus`, "");
        });
      }

      if (viewMode === "new") {
        await createGRN(
          formData,
          () => {
            onSuccess?.();
            closeedit();
            form.resetFields();
            setFileList([]);
            setSelectedTransportPerformaLabel("");
          },
          handleError
        );
      } else if (selectedGRN?.id) {
        await updateGRN(
          selectedGRN.id,
          formData,
          () => {
            onSuccess?.();
            closeedit();
            form.resetFields();
            setFileList([]);
            setSelectedTransportPerformaLabel("");
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    form.resetFields();
    setSelectedTransportPerformaLabel("");
    setFileList([]);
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
          onFinish={onFinish}
          initialValues={initialValues.current}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="transportPerformaId"
                label="Transport Performa (Invoice No)"
              >
                <Spin spinning={isLoadingTransportPerforma}>
                  <AutoComplete
                    options={transportPerformaOptions}
                    value={selectedTransportPerformaLabel}
                    placeholder="Select Transport Performa"
                    onSelect={handleTransportPerformaChange}
                    onChange={handleTransportPerformaChange}
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? option.label
                            .toUpperCase()
                            .includes(inputValue.toUpperCase())
                        : false
                    }
                    style={{ width: "100%" }}
                    disabled={isLoadingTransportPerforma}
                  />
                </Spin>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Signed Document" name="signedDocument">
                {viewMode === "edit" && selectedGRN?.signedDocument && (
                  <div>
                    <a
                      href={`${fileUrl}${selectedGRN.signedDocument}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Document
                    </a>
                  </div>
                )}
                <Upload
                  beforeUpload={(file) => {
                    setFileList([
                      { uid: file.uid, name: file.name, originFileObj: file },
                    ]);
                    return false;
                  }}
                  onRemove={() => setFileList([])}
                  fileList={fileList}
                >
                  <Button icon={<UploadOutlined />}>Upload PDF Document</Button>
                </Upload>
              </Form.Item>
            </Col>
          </Row>

          <Form.List name="grnItems">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Row
                    key={key}
                    gutter={[8, 8]}
                    align="middle"
                    style={{ marginBottom: 8 }}
                  >
                    <Col xs={24} sm={12} md={4}>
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
                    <Col xs={24} sm={12} md={2}>
                      <Form.Item
                        {...restField}
                        name={[name, "quantity"]}
                        initialValue={1}
                        rules={[{ required: true, message: "Enter quantity" }]}
                      >
                        <InputNumber
                          min={1}
                          style={{ width: "100%" }}
                          placeholder="Quantity"
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12} md={4}>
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
                    <Col xs={24} sm={12} md={4}>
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
                    <Col xs={24} sm={12} md={4}>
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
                    <Col xs={24} sm={12} md={4}>
                      <Form.Item
                        {...restField}
                        name={[name, "totalCost"]}
                        rules={[
                          { required: true, message: "Enter total cost" },
                          ({ getFieldValue }) => ({
                            validator(_, value) {
                              if (!value) {
                                return Promise.resolve();
                              }

                              const sellingPrice = getFieldValue([
                                "grnItems",
                                name,
                                "sellingPrice",
                              ]);
                              const cost = Number(value);
                              const price = Number(sellingPrice) || 0;

                              if (price > cost || price === 0) {
                                return Promise.resolve();
                              }

                              return Promise.reject(
                                new Error(
                                  "Selling price must be greater than total cost"
                                )
                              );
                            },
                          }),
                        ]}
                      >
                        <InputNumber
                          style={{ width: "100%" }}
                          placeholder="Total Cost"
                          min={0}
                          step={0.01}
                          precision={2}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12} md={4}>
                      <Form.Item
                        {...restField}
                        name={[name, "sellingPrice"]}
                        rules={[
                          { required: true, message: "Enter selling price" },
                          ({ getFieldValue }) => ({
                            validator(_, value) {
                              if (!value) {
                                return Promise.resolve();
                              }

                              const totalCost = getFieldValue([
                                "grnItems",
                                name,
                                "totalCost",
                              ]);

                              const sellingPrice = Number(value);
                              const cost = Number(totalCost) || 0;

                              if (sellingPrice > cost) {
                                return Promise.resolve();
                              }

                              return Promise.reject(
                                new Error(
                                  "Selling price must be greater than total cost"
                                )
                              );
                            },
                          }),
                        ]}
                      >
                        <InputNumber
                          style={{ width: "100%" }}
                          placeholder="Selling Price"
                          min={0}
                          step={0.01}
                          precision={2}
                        />
                      </Form.Item>
                    </Col>
                    <Col
                      xs={24}
                      sm={12}
                      md={2}
                      style={{ display: "flex", alignItems: "center" }}
                    >
                      <MinusCircleOutlined
                        onClick={() => remove(name)}
                        style={{ fontSize: 20, color: "red", marginRight: 8 }}
                      />
                      {name === fields.length - 1 && (
                        <PlusOutlined
                          onClick={() => add()}
                          style={{ fontSize: 20, color: "green" }}
                        />
                      )}
                    </Col>
                  </Row>
                ))}
                {fields.length === 0 && (
                  <Form.Item>
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                    >
                      Add GRN Item
                    </Button>
                  </Form.Item>
                )}
              </>
            )}
          </Form.List>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              style={{ marginRight: 8 }}
              disabled={submitting}
            >
              {viewMode === "new" ? "Submit" : "Update"}
            </Button>
            <Button htmlType="button" onClick={handleReset}>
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
  fetchAllCars: actionCarCreators.fetchCar,
  fetchTransportPerforma:
    actionTransportPerformaCreators.fetchTransportPerforma,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateGRN);
