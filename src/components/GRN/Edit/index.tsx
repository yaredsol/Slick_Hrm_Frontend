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
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";
import * as actionCarCreators from "../../../state/actionCreators/carActions";
import * as actionTransportPerformaCreators from "../../../state/actionCreators/transportperformaAction";
import * as actionBranchCreators from "../../../state/actionCreators/branchActions";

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
  companyId?: string;
  transportPerformaId?: string;
  branchId?: string;
  signedDocument?: File | string;
  grnItems?: GRNCarItem[];
  daysUntilHardDelete?: number;
}

interface GRNItem {
  id: string;
  companyId?: string;
  transportPerformaId?: string;
  branchId?: string;
  signedDocument?: string;
  grnItems?: GRNCarItem[];
  companyName?: string;
  branchName?: string;
  transportInvoiceNo?: string;
  grnNumber?: string;
}

interface EditGRNProps {
  closeedit: () => void;
  onSuccess?: () => void;
  selectedGRN: GRNItem;
  updateGRN: (
    id: string,
    formData: FormData,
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
  fetchTransportPerforma: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchBranchesByCompanyId: (
    companyId: string,
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const EditGRN: React.FC<EditGRNProps> = ({
  closeedit,
  onSuccess,
  selectedGRN,
  updateGRN,
  fetchCompany,
  fetchAllCars,
  fetchTransportPerforma,
  fetchBranchesByCompanyId,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();

  const [companyOptions, setCompanyOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [selectedCompanyLabel, setSelectedCompanyLabel] = useState<string>("");
  const [isLoadingCompany, setIsLoadingCompany] = useState(false);
  const [carOptions, setCarOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [transportPerformaOptions, setTransportPerformaOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [branchOptions, setBranchOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoadingTransportPerforma, setIsLoadingTransportPerforma] =
    useState(false);
  const [isLoadingBranches, setIsLoadingBranches] = useState(false);
  const [fileList, setFileList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch companies, cars, transport performa
  useEffect(() => {
    setIsLoadingCompany(true);
    Promise.all([
      fetchCompany(
        (data) => {
          setCompanyOptions(
            data.map((c: any) => ({ value: c.id, label: c.name }))
          );
          setIsLoadingCompany(false);
        },
        (err) => {
          api.error({
            message: "Error",
            description: err?.message || "Failed to fetch companies",
            placement: "topRight",
            duration: 4.5,
          });
          setIsLoadingCompany(false);
        }
      ),
      fetchAllCars(
        (data) =>
          setCarOptions(
            data.map((c: any) => ({ value: c.id, label: c.carName }))
          ),
        (err) =>
          api.error({
            message: "Error",
            description: err?.message || "Failed to fetch cars",
            placement: "topRight",
            duration: 4.5,
          })
      ),
      fetchTransportPerforma(
        (data) => {
          setTransportPerformaOptions(
            data.map((p: any) => ({ value: p.id, label: p.invoiceNo }))
          );
          setIsLoadingTransportPerforma(false);
        },
        (err) => {
          api.error({
            message: "Error",
            description: err?.message || "Failed to fetch transport performa",
            placement: "topRight",
            duration: 4.5,
          });
          setIsLoadingTransportPerforma(false);
        }
      ),
    ]).finally(() => {
      // Set form values after fetches
      if (selectedGRN) {
        const initialValues = {
          id: selectedGRN.id,
          companyId: selectedGRN.companyId,
          transportPerformaId: selectedGRN.transportPerformaId,
          branchId: selectedGRN.branchId,
          grnItems: selectedGRN.grnItems || [],
        };
        form.setFieldsValue(initialValues);

        if (selectedGRN.signedDocument) {
          setFileList([
            {
              uid: "-1",
              name: "Signed Document",
              status: "done",
              url: selectedGRN.signedDocument,
            },
          ]);
        }

        const companyLabel =
          companyOptions.find((c) => c.value === selectedGRN.companyId)
            ?.label || "";
        setSelectedCompanyLabel(companyLabel);

        // Fetch branches for the company
        if (selectedGRN.companyId) {
          setIsLoadingBranches(true);
          fetchBranchesByCompanyId(
            selectedGRN.companyId,
            (branches) => {
              setBranchOptions(
                branches.map((b: any) => ({
                  value: b.id,
                  label: b.branchName || b.name,
                }))
              );
              setIsLoadingBranches(false);
            },
            (err) => {
              api.error({
                message: "Error",
                description: err?.message || "Failed to fetch branches",
                placement: "topRight",
                duration: 4.5,
              });
              setIsLoadingBranches(false);
            }
          );
        }
      }
      setLoading(false);
    });
  }, [
    selectedGRN,
    fetchCompany,
    fetchAllCars,
    fetchTransportPerforma,
    fetchBranchesByCompanyId,
    api,
    form,
    companyOptions,
  ]);

  const handleError = (error: any) => {
    api.error({
      message: "Error",
      description: error?.message || "An error occurred",
      placement: "topRight",
      duration: 4.5,
    });
  };

  const handleCompanyChange = (value: string, option: any) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    form.setFieldsValue({ companyId: value, branchId: undefined });
    setSelectedCompanyLabel(selectedOption?.label || "");
    setBranchOptions([]);

    if (value) {
      setIsLoadingBranches(true);
      fetchBranchesByCompanyId(
        value,
        (data) => {
          setBranchOptions(
            data.map((b: any) => ({
              value: b.id,
              label: b.branchName || b.name,
            }))
          );
          setIsLoadingBranches(false);
        },
        (error) => {
          api.error({
            message: "Error",
            description: error?.message || "Failed to fetch branches",
            placement: "topRight",
            duration: 4.5,
          });
          setIsLoadingBranches(false);
        }
      );
    }
  };

  const handleTransportPerformaChange = (value: string) => {
    form.setFieldsValue({ transportPerformaId: value });
  };

  const onFinish = async (values: GRNFormValues) => {
    try {
      if (!values.branchId) {
        api.error({
          message: "Error",
          description: "Please select a branch before submitting.",
          placement: "topRight",
          duration: 4.5,
        });
        return;
      }
      if (!values.grnItems || values.grnItems.length === 0) {
        api.error({
          message: "Error",
          description: "At least one GRN item is required.",
          placement: "topRight",
          duration: 4.5,
        });
        return;
      }

      const formData = new FormData();
      if (values.companyId) formData.append("CompanyId", values.companyId);
      if (values.transportPerformaId)
        formData.append("TransportPerformaId", values.transportPerformaId);
      if (values.branchId) formData.append("BranchId", values.branchId);
      formData.append("RemoveSignedDocument", "false");

      if (fileList.length > 0 && fileList[0].originFileObj) {
        formData.append("SignedDocument", fileList[0].originFileObj);
      }

      if (values.grnItems) {
        values.grnItems.forEach((item, index) => {
          formData.append(`GRNItems[${index}].CarId`, item.carId || "");
          formData.append(
            `GRNItems[${index}].Quantity`,
            (item.quantity || 1).toString()
          );
          formData.append(`GRNItems[${index}].MotorNo`, item.motorNo || "");
          formData.append(`GRNItems[${index}].ModelNo`, item.modelNo || "");
          formData.append(`GRNItems[${index}].ChassisNo`, item.chassisNo || "");
          formData.append(
            `GRNItems[${index}].TotalCost`,
            item.totalCost?.toString() || ""
          );
          formData.append(
            `GRNItems[${index}].SellingPrice`,
            item.sellingPrice?.toString() || ""
          );
          formData.append(
            `GRNItems[${index}].TransferedBranchId`,
            values.branchId || ""
          );
          formData.append(`GRNItems[${index}].GrnId`, values.id || "");
          formData.append(`GRNItems[${index}].ItemDescription`, "");
          formData.append(`GRNItems[${index}].SoldStatus`, "");
          formData.append(`GRNItems[${index}].GRNApprovalStaatus`, "");
        });
      }

      await updateGRN(
        values.id,
        formData,
        () => {
          if (onSuccess) onSuccess();
          closeedit();
        },
        handleError
      );
    } catch (error) {
      handleError(error);
    }
  };

  const handleReset = () => {
    form.resetFields();
    setSelectedCompanyLabel("");
    setFileList([]);
    setBranchOptions([]);
  };

  if (loading) {
    return <Spin size="large" />;
  }

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title="Edit GRN"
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
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="companyId"
                label="Company"
                rules={[
                  { required: true, message: "Please select a company!" },
                ]}
              >
                <Spin spinning={isLoadingCompany}>
                  <AutoComplete
                    options={companyOptions}
                    value={selectedCompanyLabel}
                    placeholder="Select Company"
                    onSelect={handleCompanyChange}
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({
                          companyId: "",
                          branchId: undefined,
                        });
                        setSelectedCompanyLabel("");
                        setBranchOptions([]);
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ companyId: option.value });
                        setSelectedCompanyLabel(option.label);
                      } else {
                        setSelectedCompanyLabel(value);
                      }
                    }}
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? option.label
                            .toUpperCase()
                            .includes(inputValue.toUpperCase())
                        : false
                    }
                    style={{ width: "100%" }}
                  />
                </Spin>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="transportPerformaId"
                label="Transport Performa (Invoice No)"
              >
                <Spin spinning={isLoadingTransportPerforma}>
                  <Select
                    placeholder="Select Transport Performa"
                    options={transportPerformaOptions}
                    onChange={handleTransportPerformaChange}
                    style={{ width: "100%" }}
                    allowClear
                  />
                </Spin>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="branchId"
                label="Branch"
                rules={[{ required: true, message: "Please select a branch!" }]}
              >
                <Spin spinning={isLoadingBranches}>
                  <Select
                    placeholder="Select Branch"
                    options={branchOptions}
                    style={{ width: "100%" }}
                    disabled={
                      !form.getFieldValue("companyId") || isLoadingBranches
                    }
                  />
                </Spin>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Signed Document" name="signedDocument">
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

          <Form.List
            name="grnItems"
            rules={[
              {
                validator: async (_, grnItems) => {
                  if (!grnItems || grnItems.length === 0) {
                    return Promise.reject(
                      new Error("At least one GRN item is required")
                    );
                  }
                  return Promise.resolve();
                },
              },
            ]}
          >
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }, idx) => (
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
                        ]}
                      >
                        <InputNumber
                          style={{ width: "100%" }}
                          placeholder="Total Cost"
                          min={0}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12} md={4}>
                      <Form.Item
                        {...restField}
                        name={[name, "sellingPrice"]}
                        rules={[
                          { required: true, message: "Enter selling price" },
                        ]}
                      >
                        <InputNumber
                          style={{ width: "100%" }}
                          placeholder="Selling Price"
                          min={0}
                        />
                      </Form.Item>
                    </Col>
                    <Col
                      xs={24}
                      sm={12}
                      md={1}
                      style={{ display: "flex", alignItems: "center" }}
                    >
                      <MinusCircleOutlined
                        onClick={() => remove(name)}
                        style={{ fontSize: 20, color: "red", marginRight: 8 }}
                      />
                      {idx === fields.length - 1 && (
                        <PlusOutlined
                          onClick={() => add()}
                          style={{ fontSize: 20, color: "green" }}
                        />
                      )}
                    </Col>
                  </Row>
                ))}
                {fields.length === 0 && (
                  <Button
                    type="dashed"
                    onClick={() => add()}
                    block
                    icon={<PlusOutlined />}
                  >
                    Add Item
                  </Button>
                )}
              </>
            )}
          </Form.List>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              style={{ marginRight: 8 }}
              disabled={isLoadingBranches}
            >
              Update
            </Button>
            <Button
              htmlType="button"
              style={{ marginRight: 8 }}
              onClick={handleReset}
            >
              Reset
            </Button>
            <Button htmlType="button" onClick={closeedit}>
              Cancel
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

const mapActionsToProps = {
  updateGRN: actionCreators.updateGRN,
  fetchCompany: actionCompanyCreators.fetchCompany,
  fetchAllCars: actionCarCreators.fetchCar,
  fetchTransportPerforma:
    actionTransportPerformaCreators.fetchTransportPerforma,
  fetchBranchesByCompanyId: actionBranchCreators.fetchBranchesByCompanyId,
};

export default connect(mapStateToProps, mapActionsToProps)(EditGRN);
