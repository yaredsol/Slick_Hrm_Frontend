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
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";
import * as actionCarCreators from "../../../state/actionCreators/carActions";
import * as actionTransportPerformaCreators from "../../../state/actionCreators/transportperformaAction";
import * as actionBranchCreators from "../../../state/actionCreators/branchActions";
import { fileUrl } from "../../../AppURI";

interface GRNCarItem {
  carId?: string;
  qunatity?: number;
  motorNo?: string;
  modelNo?: string;
  chassisNo?: string;
  totalCost?: number;
  sallingPrice?: number;
  transferredBranchId?: string;
}

interface GRNFormValues {
  id: string;
  companyId?: string;
  transportPerformaId?: string;
  branchId?: string;
  signedDocument?: File | string;
  grnItems?: GRNCarItem[];
  grnNumber?: string;
  daysUntilHardDelete?: number;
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

const CreateGRN: React.FC<CreateGRNProps> = ({
  viewMode = "new",
  selectedGRN,
  closeedit,
  onSuccess,
  createGRN,
  updateGRN,
  fetchCompany,
  fetchAllCars,
  fetchTransportPerforma,
  fetchBranchesByCompanyId,
}) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const initialValues = useRef<GRNFormValues>({
    id: "",
    grnItems: [{ qunatity: 1 }],
    daysUntilHardDelete: 45,
  });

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
  const [selectedTransportPerformaLabel, setSelectedTransportPerformaLabel] =
    useState<string>("");
  const [branchOptions, setBranchOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [isLoadingTransportPerforma, setIsLoadingTransportPerforma] =
    useState(false);
  const [isLoadingBranches, setIsLoadingBranches] = useState(false);
  const [fileList, setFileList] = useState<any[]>([]);
  const [selectedBranchLabels, setSelectedBranchLabels] = useState<{
    [key: string]: string;
  }>({});

  useEffect(() => {
    if (viewMode === "edit" && selectedGRN) {
      const initValues: GRNFormValues = {
        id: selectedGRN.id,
        branchId: selectedGRN.branchId,
        grnNumber: selectedGRN.grnNumber,
        companyId: selectedGRN.companyId,
        transportPerformaId: selectedGRN.transportPerformaId,
        grnItems: selectedGRN.grnItems?.map((item: GRNCarItem) => ({
          carId: item.carId,
          qunatity: item.qunatity || 1,
          motorNo: item.motorNo,
          modelNo: item.modelNo,
          chassisNo: item.chassisNo,
          totalCost: item.totalCost,
          sallingPrice: item.sallingPrice,
          transferredBranchId: item.transferredBranchId,
        })) || [{ qunatity: 1 }],
        signedDocument: selectedGRN.signedDocument,
        daysUntilHardDelete: selectedGRN.daysUntilHardDelete || 45,
      };
      form.setFieldsValue(initValues);

      // Set the selected transport performa label if it exists
      if (selectedGRN.transportPerformaId) {
        // Find the label for the selected transport performa
        const selectedPerforma = transportPerformaOptions.find(
          (option) => option.value === selectedGRN.transportPerformaId
        );
        if (selectedPerforma) {
          setSelectedTransportPerformaLabel(selectedPerforma.label);
        }
      }

      // Set the selected branch labels for each GRN item
      if (selectedGRN.grnItems) {
        const branchLabels: { [key: string]: string } = {};
        selectedGRN.grnItems.forEach((item, index) => {
          if (item.transferredBranchId) {
            const selectedBranch = branchOptions.find(
              (option) => option.value === item.transferredBranchId
            );
            if (selectedBranch) {
              branchLabels[`branch-${index}`] = selectedBranch.label;
            }
          }
        });
        setSelectedBranchLabels(branchLabels);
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

      if (selectedGRN.companyId) {
        setIsLoadingBranches(true);
        fetchBranchesByCompanyId(
          selectedGRN.companyId,
          (data) => {
            const branchOpts = Array.isArray(data)
              ? data.map((b: any) => ({
                  value: b.id,
                  label: b.name || b.branchName,
                }))
              : [];
            setBranchOptions(branchOpts);
            setIsLoadingBranches(false);

            // After branches are loaded, set the branch labels for each GRN item
            if (selectedGRN.grnItems) {
              const branchLabels: { [key: string]: string } = {};
              selectedGRN.grnItems.forEach((item, index) => {
                if (item.transferredBranchId) {
                  const selectedBranch = branchOpts.find(
                    (option) => option.value === item.transferredBranchId
                  );
                  if (selectedBranch) {
                    branchLabels[`branch-${index}`] = selectedBranch.label;
                  }
                }
              });
              setSelectedBranchLabels(branchLabels);
            }
          },
          (error) => {
            api.error({
              message: "Error",
              description: error?.message || "Failed to fetch branches",
            });
            setIsLoadingBranches(false);
          }
        );
      }
    } else {
      form.setFieldsValue(initialValues.current);
    }
  }, [
    viewMode,
    selectedGRN,
    form,
    fetchBranchesByCompanyId,
    api,
    transportPerformaOptions,
  ]);

  useEffect(() => {
    setIsLoadingCompany(true);
    fetchCompany(
      (data) => {
        const options = Array.isArray(data)
          ? data.map((c: any) => ({ value: c.id, label: c.name }))
          : [];
        setCompanyOptions(options);
        setIsLoadingCompany(false);

        if (viewMode === "edit" && selectedGRN?.companyId) {
          const selectedOption = options.find(
            (opt) => opt.value === selectedGRN.companyId
          );
          if (selectedOption) setSelectedCompanyLabel(selectedOption.label);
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
  }, [fetchCompany, viewMode, selectedGRN, api]);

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

  const handleCompanyChange = (value: string, option: any) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    form.setFieldsValue({ companyId: value, branchId: undefined });
    setSelectedCompanyLabel(selectedOption?.label || "");
    setBranchOptions([]);
    form.setFieldsValue({
      grnItems:
        form.getFieldValue("grnItems")?.map((item: GRNCarItem) => ({
          ...item,
          transferredBranchId: undefined,
        })) || [],
    });

    if (value) {
      setIsLoadingBranches(true);
      fetchBranchesByCompanyId(
        value,
        (data) => {
          setBranchOptions(
            Array.isArray(data)
              ? data.map((b: any) => ({
                  value: b.id,
                  label: b.name || b.branchName,
                }))
              : []
          );
          setIsLoadingBranches(false);
        },
        (error) => {
          api.error({
            message: "Error",
            description: error?.message || "Failed to fetch branches",
          });
          setIsLoadingBranches(false);
        }
      );
    }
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

  const handleBranchChange = (value: string, option: any, index: number) => {
    const selectedOption = Array.isArray(option) ? option[0] : option;
    setSelectedBranchLabels({
      ...selectedBranchLabels,
      [`branch-${index}`]: selectedOption?.label || "",
    });
  };

  // const onFinish = async (values: GRNFormValues) => {
  //   try {
  //     if (viewMode === "new" && !values.branchId) {
  //       api.error({
  //         message: "Error",
  //         description: "Please select a branch before submitting.",
  //         placement: "topRight",
  //         duration: 4.5,
  //       });
  //       return;
  //     }

  //     const formData = new FormData();
  //     if (viewMode !== "new" && selectedGRN?.id) {
  //       formData.append("Id", selectedGRN.id);
  //     }
  //     if (values.companyId) formData.append("CompanyId", values.companyId);
  //     if (values.transportPerformaId)
  //       formData.append("TransportPerformaId", values.transportPerformaId);
  //     if (values.branchId) formData.append("BranchId", values.branchId);
  //     formData.append("RemoveSignedDocument", "false");

  //     if (values.grnItems) {
  //       const totalQuantity = values.grnItems.reduce(
  //         (sum, item) => sum + (item.qunatity || 0),
  //         0
  //       );
  //       formData.append("TotalQuantity", totalQuantity.toString());
  //     }

  //     if (fileList.length > 0 && fileList[0].originFileObj) {
  //       formData.append("SignedDocument", fileList[0].originFileObj);
  //     }

  //     const isValidGuid = (value: string | undefined) =>
  //       value &&
  //       /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
  //         value
  //       )
  //         ? value
  //         : "";

  //     if (values.grnItems) {
  //       values.grnItems.forEach((item, index) => {
  //         formData.append(
  //           `GRNItems[${index}].CarId`,
  //           isValidGuid(item.carId) || ""
  //         );
  //         formData.append(
  //           `GRNItems[${index}].Qunatity`,
  //           (item.qunatity || 1).toString()
  //         );
  //         formData.append(`GRNItems[${index}].MotorNo`, item.motorNo || "");
  //         formData.append(`GRNItems[${index}].ModelNo`, item.modelNo || "");
  //         formData.append(`GRNItems[${index}].ChassisNo`, item.chassisNo || "");
  //         formData.append(
  //           `GRNItems[${index}].TotalCost`,
  //           item.totalCost !== undefined ? item.totalCost.toString() : ""
  //         );
  //         formData.append(
  //           `GRNItems[${index}].SallingPrice`,
  //           item.sallingPrice !== undefined ? item.sallingPrice.toString() : ""
  //         );
  //         formData.append(
  //           `GRNItems[${index}].TransferedBranchId`,
  //           viewMode === "new"
  //             ? isValidGuid(values.branchId) || ""
  //             : isValidGuid(item.transferredBranchId) || ""
  //         );
  //         formData.append(`GRNItems[${index}].GrnId`, "");
  //         formData.append(`GRNItems[${index}].ItemDescription`, "");
  //         formData.append(`GRNItems[${index}].SoldStatus`, "");
  //         formData.append(`GRNItems[${index}].GRNApprovalStaatus`, "");
  //       });
  //     }

  //     if (viewMode === "new") {
  //       await createGRN(
  //         formData,
  //         () => {
  //           onSuccess?.();
  //           closeedit();
  //           form.resetFields();
  //           setFileList([]);
  //           setSelectedCompanyLabel("");
  //           setSelectedTransportPerformaLabel("");
  //           setBranchOptions([]);
  //           setSelectedBranchLabels({});
  //         },
  //         handleError
  //       );
  //     } else if (selectedGRN?.id) {
  //       await updateGRN(
  //         selectedGRN.id,
  //         formData,
  //         () => {
  //           onSuccess?.();
  //           closeedit();
  //           form.resetFields();
  //           setFileList([]);
  //           setSelectedCompanyLabel("");
  //           setSelectedTransportPerformaLabel("");
  //           setBranchOptions([]);
  //           setSelectedBranchLabels({});
  //         },
  //         handleError
  //       );
  //     }
  //   } catch (error) {
  //     handleError(error);
  //   }
  // };
  const onFinish = async (values: GRNFormValues) => {
    try {
      if (viewMode === "new" && !values.branchId) {
        api.error({
          message: "Error",
          description: "Please select a branch before submitting.",
          placement: "topRight",
          duration: 4.5,
        });
        return;
      }

      const formData = new FormData();
      if (viewMode !== "new" && selectedGRN?.id) {
        formData.append("Id", selectedGRN.id);
      }
      if (values.companyId) formData.append("CompanyId", values.companyId);
      if (values.transportPerformaId)
        formData.append("TransportPerformaId", values.transportPerformaId);

      // FIX: Always include BranchId for both new and edit modes
      if (values.branchId) {
        formData.append("BranchId", values.branchId);
      } else if (viewMode === "edit" && selectedGRN?.branchId) {
        // For edit mode, use the branchId from selectedGRN if not in values
        formData.append("BranchId", selectedGRN.branchId);
      }

      // FIX: Add grnNumber to formData
      if (values.grnNumber) {
        formData.append("GRNNumber", values.grnNumber);
      } else if (viewMode === "edit" && selectedGRN?.grnNumber) {
        // For edit mode, use the grnNumber from selectedGRN if not in values
        formData.append("GRNNumber", selectedGRN.grnNumber);
      }

      formData.append("RemoveSignedDocument", "false");

      if (values.grnItems) {
        const totalQuantity = values.grnItems.reduce(
          (sum, item) => sum + (item.qunatity || 0),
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
            `GRNItems[${index}].Qunatity`,
            (item.qunatity || 1).toString()
          );
          if (
            `GRNItems[${index}].SallingPrice` < `GRNItems[${index}].TotalCost`
          ) {
            api.error({
              message: "Error",
              description:
                "Please select SallingPrice must be greater than TotalCost.",
              placement: "topRight",
              duration: 4.5,
            });
          }
          formData.append(`GRNItems[${index}].MotorNo`, item.motorNo || "");
          formData.append(`GRNItems[${index}].ModelNo`, item.modelNo || "");
          formData.append(`GRNItems[${index}].ChassisNo`, item.chassisNo || "");
          formData.append(
            `GRNItems[${index}].TotalCost`,
            item.totalCost !== undefined ? item.totalCost.toString() : ""
          );
          formData.append(
            `GRNItems[${index}].SallingPrice`,
            item.sallingPrice !== undefined ? item.sallingPrice.toString() : ""
          );
          formData.append(
            `GRNItems[${index}].TransferedBranchId`,
            viewMode === "new"
              ? isValidGuid(values.branchId) || ""
              : // FIX: For edit mode, try multiple sources for branchId
                isValidGuid(item.transferredBranchId) ||
                  isValidGuid(values.branchId) ||
                  isValidGuid(selectedGRN?.branchId) ||
                  ""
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
            setSelectedCompanyLabel("");
            setSelectedTransportPerformaLabel("");
            setBranchOptions([]);
            setSelectedBranchLabels({});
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
            setSelectedCompanyLabel("");
            setSelectedTransportPerformaLabel("");
            setBranchOptions([]);
            setSelectedBranchLabels({});
          },
          handleError
        );
      }
    } catch (error) {
      handleError(error);
    }
  };
  const handleReset = () => {
    form.resetFields();
    setSelectedCompanyLabel("");
    setSelectedTransportPerformaLabel("");
    setFileList([]);
    setBranchOptions([]);
    setSelectedBranchLabels({});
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
                        form.setFieldsValue({
                          grnItems:
                            form
                              .getFieldValue("grnItems")
                              ?.map((item: GRNCarItem) => ({
                                ...item,
                                transferredBranchId: undefined,
                              })) || [],
                        });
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

          {viewMode === "new" && (
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="branchId"
                  label="Branch"
                  rules={[
                    { required: true, message: "Please select a branch!" },
                  ]}
                >
                  <Spin spinning={isLoadingBranches}>
                    <Select
                      placeholder="Select Branch"
                      options={branchOptions}
                      style={{ width: "100%" }}
                      disabled={
                        !form.getFieldValue("companyId") || isLoadingBranches
                      }
                      onChange={(value) =>
                        form.setFieldsValue({ branchId: value })
                      }
                    />
                  </Spin>
                </Form.Item>
              </Col>
            </Row>
          )}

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
                        name={[name, "qunatity"]}
                        initialValue={1}
                        rules={[{ required: true, message: "Enter qunatity" }]}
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
                        name={[name, "sallingPrice"]}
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
                    {viewMode === "edit" && (
                      <Col xs={24} sm={12} md={4}>
                        <Form.Item
                          {...restField}
                          name={[name, "transferredBranchId"]}
                          // rules={[
                          //   { required: true, message: "Select a branch" },
                          // ]}
                        >
                          <Spin spinning={isLoadingBranches}>
                            <AutoComplete
                              options={branchOptions}
                              value={
                                selectedBranchLabels[`branch-${name}`] || ""
                              }
                              placeholder="Select Branch"
                              onSelect={(value, option) =>
                                handleBranchChange(value, option, name)
                              }
                              onChange={(value, option) => {
                                if (!value) {
                                  form.setFieldsValue({
                                    [`grnItems[${name}].transferredBranchId`]:
                                      "",
                                  });
                                  setSelectedBranchLabels({
                                    ...selectedBranchLabels,
                                    [`branch-${name}`]: "",
                                  });
                                } else if (!Array.isArray(option) && option) {
                                  form.setFieldsValue({
                                    [`grnItems[${name}].transferredBranchId`]:
                                      option.value,
                                  });
                                  setSelectedBranchLabels({
                                    ...selectedBranchLabels,
                                    [`branch-${name}`]: option.label,
                                  });
                                } else {
                                  setSelectedBranchLabels({
                                    ...selectedBranchLabels,
                                    [`branch-${name}`]: value,
                                  });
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
                              disabled={
                                !form.getFieldValue("companyId") ||
                                isLoadingBranches
                              }
                            />
                          </Spin>
                        </Form.Item>
                      </Col>
                    )}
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
                      {name === fields.length - 1 && (
                        <PlusOutlined
                          onClick={() => add()}
                          style={{ fontSize: 20, color: "green" }}
                        />
                      )}
                    </Col>
                  </Row>
                ))}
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
  fetchCompany: actionCompanyCreators.fetchCompany,
  fetchAllCars: actionCarCreators.fetchCar,
  fetchTransportPerforma:
    actionTransportPerformaCreators.fetchTransportPerforma,
  fetchBranchesByCompanyId: actionBranchCreators.fetchBranchesByCompanyId,
};

export default connect(mapStateToProps, mapActionsToProps)(CreateGRN);
