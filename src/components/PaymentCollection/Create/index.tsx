import React, { useEffect, useState, useRef } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  DatePicker,
  Select,
  notification,
  Row,
  Col,
  AutoComplete,
  Spin,
  Upload,
} from "antd";
import { CloseCircleOutlined, UploadOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import * as actionCreators from "../../../state/actionCreators/paymentcollection";
import { PAYMENT_COLLECTION } from "../../../state/actions/actionPaymentCollection";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";
import * as actionCompanyAccountCreators from "../../../state/actionCreators/companyaccountActions";
import * as actionTransportPerformaCreators from "../../../state/actionCreators/transportperformaAction";
import * as actionCarSaleCreators from "../../../state/actionCreators/carSaleActions";
import * as actionCarPerformaCreators from "../../../state/actionCreators/carperformaAction";
import type { UploadFile, UploadProps } from 'antd/es/upload/interface';

const { TextArea } = Input;
const { Option }  = Select;

interface PaymentCollectionFormValues {
  id?: string;
  transportPerformaId: string;
  companyId: string;
  companyAccountId: string;
  amount: number;
  settledDate: string;
  carSaleId: string;
  carPerformaId: string;
  note: string;
  status: boolean;
  slipAttachment: string;
  daysUntilHardDelete: number;
}

interface CreatePaymentCollectionProps {
  viewMode: "new" | "edit";
  selectedPaymentCollection?: PaymentCollectionFormValues;
  closeedit: () => void;
  onSuccess?: () => void;
  createPaymentCollection: (
    data: PAYMENT_COLLECTION,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  updatePaymentCollection: (
    id: string,
    data: Partial<PAYMENT_COLLECTION>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCompany: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCompanyAccount: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchTransportPerforma: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCarSale: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCarPerforma: (
    onSuccess: (data: any) => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const initialFieldValues: PaymentCollectionFormValues = {
  transportPerformaId: "",
  companyId: "",
  companyAccountId: "",
  amount: 0,
  settledDate: "",
  carSaleId: "",
  carPerformaId: "",
  note: "",
  status: false,
  slipAttachment: "",
  daysUntilHardDelete: 45,
};

const CreatePaymentCollection: React.FC<CreatePaymentCollectionProps> = ({
  viewMode = "new",
  selectedPaymentCollection,
  closeedit,
  onSuccess,
  createPaymentCollection,
  updatePaymentCollection,
  fetchCompany,
  fetchCompanyAccount,
  fetchTransportPerforma,
  fetchCarSale,
  fetchCarPerforma,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<PaymentCollectionFormValues>(initialFieldValues);
  
  // State for dropdown options
  const [companyOptions, setCompanyOptions] = useState<{ value: string; label: string }[]>([]);
  const [companyAccountOptions, setCompanyAccountOptions] = useState<{ value: string; label: string }[]>([]);
  const [transportPerformaOptions, setTransportPerformaOptions] = useState<{ value: string; label: string }[]>([]);
  const [carSaleOptions, setCarSaleOptions] = useState<{ value: string; label: string }[]>([]);
  const [carPerformaOptions, setCarPerformaOptions] = useState<{ value: string; label: string }[]>([]);
  
  // State for loading and selected labels
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCompanyLabel, setSelectedCompanyLabel] = useState<string>("");
  const [selectedCompanyAccountLabel, setSelectedCompanyAccountLabel] = useState<string>("");
  const [selectedTransportPerformaLabel, setSelectedTransportPerformaLabel] = useState<string>("");
  const [selectedCarSaleLabel, setSelectedCarSaleLabel] = useState<string>("");
  const [selectedCarPerformaLabel, setSelectedCarPerformaLabel] = useState<string>("");
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  // Fetch all related data
  useEffect(() => {
    setIsLoading(true);
    
    const fetchAllData = async () => {
      try {
        // Fetch companies
        fetchCompany(
          (data) => {
            const options = Array.isArray(data)
              ? data.map((item: { id: string; name: string }) => ({
                  value: item.id,
                  label: item.name,
                }))
              : [];
            setCompanyOptions(options);
          },
          (error) => handleFetchError("Companies", error)
        );

        // Fetch company accounts
        fetchCompanyAccount(
          (data) => {
            const options = Array.isArray(data)
              ? data.map((item: { id: string; accountName: string }) => ({
                  value: item.id,
                  label: item.accountName,
                }))
              : [];
            setCompanyAccountOptions(options);
          },
          (error) => handleFetchError("Company Accounts", error)
        );

        // Fetch transport performas
        fetchTransportPerforma(
          (data) => {
            const options = Array.isArray(data)
              ? data.map((item: { id: string; invoiceNo: string }) => ({
                  value: item.id,
                  label: item.invoiceNo,
                }))
              : [];
            setTransportPerformaOptions(options);
          },
          (error) => handleFetchError("Transport Performas", error)
        );

        // Fetch car sales
        fetchCarSale(
          (data) => {
            const options = Array.isArray(data)
              ? data.map((item: { id: string; carSalesNumber: string }) => ({
                  value: item.id,
                  label: item.carSalesNumber,
                }))
              : [];
            setCarSaleOptions(options);
          },
          (error) => handleFetchError("Car Sales", error)
        );

        // Fetch car performas
        fetchCarPerforma(
          (data) => {
            const options = Array.isArray(data)
              ? data.map((item: { id: string; invoiceNumber: string }) => ({
                  value: item.id,
                  label: item.invoiceNumber,
                }))
              : [];
            setCarPerformaOptions(options);
          },
          (error) => handleFetchError("Car Performas", error)
        );

      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllData();
  }, [
    fetchCompany,
    fetchCompanyAccount,
    fetchTransportPerforma,
    fetchCarSale,
    fetchCarPerforma,
  ]);

  // Initialize form values
  useEffect(() => {
    if (viewMode === "edit" && selectedPaymentCollection) {
      const transformedPayment: PaymentCollectionFormValues = {
        id: selectedPaymentCollection.id,
        transportPerformaId: selectedPaymentCollection.transportPerformaId ?? "",
        companyId: selectedPaymentCollection.companyId ?? "",
        companyAccountId: selectedPaymentCollection.companyAccountId ?? "",
        amount: selectedPaymentCollection.amount ?? 0,
        settledDate: selectedPaymentCollection.settledDate ?? "",
        carSaleId: selectedPaymentCollection.carSaleId ?? "",
        carPerformaId: selectedPaymentCollection.carPerformaId ?? "",
        note: selectedPaymentCollection.note ?? "",
        status: selectedPaymentCollection.status ?? false,
        slipAttachment: selectedPaymentCollection.slipAttachment ?? "",
        daysUntilHardDelete: selectedPaymentCollection.daysUntilHardDelete ?? 45,
      };
      initialValues.current = transformedPayment;
      form.setFieldsValue(transformedPayment);

      // Set selected labels for display
      setSelectedLabels(transformedPayment);
    } else {
      const newValues = {
        ...initialFieldValues,
        id: generateTempId(),
      };
      initialValues.current = newValues;
      form.setFieldsValue(initialFieldValues);
    }
  }, [form, viewMode, selectedPaymentCollection]);

  const setSelectedLabels = (payment: PaymentCollectionFormValues) => {
    // Set company label
    const companyOption = companyOptions.find(opt => opt.value === payment.companyId);
    setSelectedCompanyLabel(companyOption?.label || "");

    // Set company account label
    const accountOption = companyAccountOptions.find(opt => opt.value === payment.companyAccountId);
    setSelectedCompanyAccountLabel(accountOption?.label || "");

    // Set transport performa label
    const transportOption = transportPerformaOptions.find(opt => opt.value === payment.transportPerformaId);
    setSelectedTransportPerformaLabel(transportOption?.label || "");

    // Set car sale label
    const carSaleOption = carSaleOptions.find(opt => opt.value === payment.carSaleId);
    setSelectedCarSaleLabel(carSaleOption?.label || "");

    // Set car performa label
    const carPerformaOption = carPerformaOptions.find(opt => opt.value === payment.carPerformaId);
    setSelectedCarPerformaLabel(carPerformaOption?.label || "");
  };

  const handleFetchError = (entity: string, error: any) => {
    console.error(`Error fetching ${entity}:`, error);
    api.error({
      message: "Error",
      description: `Failed to fetch ${entity}`,
      placement: "topRight",
      duration: 4.5,
    });
  };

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

  const handleSuccess = () => {
    api.success({
      message: "Success",
      description: `Payment Collection ${viewMode === "new" ? "created" : "updated"} successfully!`,
      placement: "topRight",
      duration: 4.5,
    });
  };

  const onFinish = async (values: PaymentCollectionFormValues) => {
    try {
      const paymentData: PAYMENT_COLLECTION = {
        id: viewMode === "edit" && selectedPaymentCollection?.id ? selectedPaymentCollection.id : "",
        transportPerformaId: values.transportPerformaId,
        companyId: values.companyId,
        companyAccountId: values.companyAccountId,
        amount: values.amount,
        settledDate: values.settledDate,
        carSaleId: values.carSaleId,
        carPerformaId: values.carPerformaId,
        note: values.note,
        status: values.status,
        slipAttachment: values.slipAttachment,
        daysUntilHardDelete: values.daysUntilHardDelete,
      };

      if (viewMode === "new") {
        await createPaymentCollection(
          paymentData,
          () => {
            handleSuccess();
            if (onSuccess) onSuccess();
            closeedit();
            form.resetFields();
            resetSelectedLabels();
          },
          handleError
        );
      } else if (selectedPaymentCollection?.id) {
        await updatePaymentCollection(
          selectedPaymentCollection.id,
          paymentData,
          () => {
            handleSuccess();
            if (onSuccess) onSuccess();
            closeedit();
            resetSelectedLabels();
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    }
  };

  const resetSelectedLabels = () => {
    setSelectedCompanyLabel("");
    setSelectedCompanyAccountLabel("");
    setSelectedTransportPerformaLabel("");
    setSelectedCarSaleLabel("");
    setSelectedCarPerformaLabel("");
    setFileList([]);
  };

  const handleReset = () => {
    if (viewMode === "edit" && selectedPaymentCollection) {
      form.setFieldsValue({
        ...initialFieldValues,
        id: selectedPaymentCollection.id,
      });
      setSelectedLabels(selectedPaymentCollection);
    } else {
      form.setFieldsValue({
        ...initialFieldValues,
        id: generateTempId(),
      });
      resetSelectedLabels();
    }
  };

  const handleAutoCompleteChange = (
    value: string,
    option: any,
    setField: (value: string) => void,
    setLabel: (label: string) => void
  ) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    setField(value);
    setLabel(selectedOption?.label || value);
  };

  const uploadProps: UploadProps = {
    onRemove: (file) => {
      const index = fileList.indexOf(file);
      const newFileList = fileList.slice();
      newFileList.splice(index, 1);
      setFileList(newFileList);
    },
    beforeUpload: (file) => {
      setFileList([...fileList, file]);
      return false;
    },
    fileList,
  };

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card
        title={viewMode === "new" ? "Create Payment Collection" : "Update Payment Collection"}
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
              {/* Company Selection */}
              <Form.Item
                name="companyId"
                label="Company"
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={companyOptions}
                    onSelect={(value, option) => 
                      handleAutoCompleteChange(value, option, 
                        (val) => form.setFieldsValue({ companyId: val }), 
                        setSelectedCompanyLabel
                      )
                    }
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
                  />
                </Spin>
              </Form.Item>

              {/* Company Account Selection */}
              <Form.Item
                name="companyAccountId"
                label="Company Account"
                rules={[{ required: true, message: "Please select a company account!" }]}
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={companyAccountOptions}
                    onSelect={(value, option) => 
                      handleAutoCompleteChange(value, option, 
                        (val) => form.setFieldsValue({ companyAccountId: val }), 
                        setSelectedCompanyAccountLabel
                      )
                    }
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ companyAccountId: "" });
                        setSelectedCompanyAccountLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ companyAccountId: option.value });
                        setSelectedCompanyAccountLabel(option.label);
                      } else {
                        setSelectedCompanyAccountLabel(value);
                      }
                    }}
                    value={selectedCompanyAccountLabel}
                    placeholder="Select Company Account"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                  />
                </Spin>
              </Form.Item>

              {/* Amount */}
              <Form.Item
                name="amount"
                label="Amount"
                rules={[{ required: true, message: "Please input amount!" }]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  formatter={value => ` ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={value => value?.replace(/\$\s?|(,*)/g, '') as any}
                  placeholder="Enter amount"
                />
               </Form.Item>
                  <Form.Item
                    name="status"
                    label="Status"
                  >
                    <Select allowClear placeholder="Select status">
                      <Select.Option value={true}>Confirm</Select.Option>
                      <Select.Option value={false}>Not Confirm</Select.Option>
                    </Select>
                </Form.Item>

            {/* Note - Full Width */}
    
            <Form.Item
                name="note"
                label="Note"
                 labelCol={{ span: 6 }}   // label width
                 wrapperCol={{ span: 25 }} // input width
              >
                <TextArea rows={2} placeholder="Enter any additional notes" />
              </Form.Item>
            </Col>

            <Col span={12}>
              {/* Transport Performa */}
              <Form.Item
                name="transportPerformaId"
                label="Transport Performa"
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={transportPerformaOptions}
                    onSelect={(value, option) => 
                      handleAutoCompleteChange(value, option, 
                        (val) => form.setFieldsValue({ transportPerformaId: val }), 
                        setSelectedTransportPerformaLabel
                      )
                    }
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ transportPerformaId: "" });
                        setSelectedTransportPerformaLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ transportPerformaId: option.value });
                        setSelectedTransportPerformaLabel(option.label);
                      } else {
                        setSelectedTransportPerformaLabel(value);
                      }
                    }}
                    value={selectedTransportPerformaLabel}
                    placeholder="Select Transport Performa"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                  />
                </Spin>
              </Form.Item>

              {/* Car Sale */}
              <Form.Item
                name="carSaleId"
                label="Car Sale"
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={carSaleOptions}
                    onSelect={(value, option) => 
                      handleAutoCompleteChange(value, option, 
                        (val) => form.setFieldsValue({ carSaleId: val }), 
                        setSelectedCarSaleLabel
                      )
                    }
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ carSaleId: "" });
                        setSelectedCarSaleLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ carSaleId: option.value });
                        setSelectedCarSaleLabel(option.label);
                      } else {
                        setSelectedCarSaleLabel(value);
                      }
                    }}
                    value={selectedCarSaleLabel}
                    placeholder="Select Car Sale"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                  />
                </Spin>
              </Form.Item>

              {/* Car Performa */}
              <Form.Item
                name="carPerformaId"
                label="Car Performa"
              >
                <Spin spinning={isLoading}>
                  <AutoComplete
                    options={carPerformaOptions}
                    onSelect={(value, option) => 
                      handleAutoCompleteChange(value, option, 
                        (val) => form.setFieldsValue({ carPerformaId: val }), 
                        setSelectedCarPerformaLabel
                      )
                    }
                    onChange={(value, option) => {
                      if (!value) {
                        form.setFieldsValue({ carPerformaId: "" });
                        setSelectedCarPerformaLabel("");
                      } else if (!Array.isArray(option) && option) {
                        form.setFieldsValue({ carPerformaId: option.value });
                        setSelectedCarPerformaLabel(option.label);
                      } else {
                        setSelectedCarPerformaLabel(value);
                      }
                    }}
                    value={selectedCarPerformaLabel}
                    placeholder="Select Car Performa"
                    filterOption={(inputValue, option) =>
                      option?.label
                        ? String(option.label)
                            .toUpperCase()
                            .includes(String(inputValue).toUpperCase())
                        : false
                    }
                    disabled={isLoading}
                  />
                </Spin>
              </Form.Item>

              {/* Settled Date */}
              <Form.Item
                name="settledDate"
                label="Settled Date"
                rules={[{ required: true, message: "Please select settled date!" }]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>

              {/* Slip Attachment */}
              <Form.Item
                name="slipAttachment"
                label="Slip Attachment"
              >
                <Upload {...uploadProps}>
                  <Button icon={<UploadOutlined />}>Select File</Button>
                </Upload>
              </Form.Item>
            </Col>
          </Row>

          
          {/* Buttons */}
          <Row gutter={16}>
            <Col span={24} style={{ textAlign: 'right' }}>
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
  createPaymentCollection: actionCreators.createPaymentCollection,
  updatePaymentCollection: actionCreators.updatePaymentCollection,
  fetchCompany: actionCompanyCreators.fetchCompany,
  fetchCompanyAccount: actionCompanyAccountCreators.fetchCompanyAccount,
  fetchTransportPerforma: actionTransportPerformaCreators.fetchTransportPerforma,
  fetchCarSale: actionCarSaleCreators.fetchCarSale,
  fetchCarPerforma: actionCarPerformaCreators.fetchCarPerforma,
};

export default connect(mapStateToProps, mapActionsToProps)(CreatePaymentCollection);