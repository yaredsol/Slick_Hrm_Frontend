import React, { useEffect, useState, useCallback, useRef } from "react";
import {
  Card,
  Divider,
  Form,
  Button,
  Spin,
  Alert,
  Input,
  Col,
  Row,
  notification,
} from "antd";
import { fileUrl } from "../../../AppURI";
import { connect } from "react-redux";
import * as actionCarCreators from "../../../state/actionCreators/carActions";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";
import * as actionCompanyAccountCreators from "../../../state/actionCreators/companyaccountActions";
import * as actionCustomerCreators from "../../../state/actionCreators/customerAction";
import * as actionCancilationPolucyCreators from "../../../state/actionCreators/cancellationpolicyAction";
import * as actionPaymentMethodCreators from "../../../state/actionCreators/paymentmethodAction";
import * as actionSpecialInstructionsCreators from "../../../state/actionCreators/specialinstractionAction";
import * as actionTermandConditionsCreators from "../../../state/actionCreators/term&conditionAction";
import * as actionCarPerformaCreators from "../../../state/actionCreators/carperformaAction";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Select } from "antd";
import { useNavigate } from "react-router-dom";
const { Option } = Select;
// Interfaces
interface CarItem {
  carId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  carName?: string;
}

interface CarPerformaDetail {
  id: string;
  invoiceNumber: string;
  customerId?: string;
  toCompanyId?: string;
  onBehalfCompanyId: string;
  companyAccountIds?: string[];
  cancellationPolicyIds?: string[];
  paymentMethodIds?: string[];
  specialInstructionIds?: string[];
  termAndConditionIds?: string[];
  carItems: CarItem[];
  checked?: string;
  authorized?: string;
  approved?: string;
  rejectionReason?: string;
  authorizedStatus?: boolean;
  approvedStatus?: boolean;
  checkedStatus?: boolean;
}

interface CompanyDetail {
  id: string;
  name: string;
  address?: string;
  officePhone?: string;
  mobileNo?: string;
  logo?: string;
  website?: string;
  tinNo?: string;
}

interface CustomerDetail {
  id: string;
  customerName: string;
  customerAddress: string;
  website: string;
  email: string;
  mobileNo: string;
  officePhone: string;
  tinNo: string;
}

interface PolicyItem {
  id: string;
  name: string;
}
interface CarItem {
  carId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface DetailCarPerformaProps {
  selectedCarperforma: CarPerformaDetail;
  closeDetail: () => void;
  onSuccess?: () => void;
  fetchAllCars: (
    onSuccess: (data: any) => void,
    onError: (err: any) => void
  ) => void;
  fetchAllCompanies: (
    onSuccess: (data: any) => void,
    onError: (err: any) => void
  ) => void;
  fetchAllCustomers: (
    onSuccess: (data: any) => void,
    onError: (err: any) => void
  ) => void;
  fetchAllCancellationPolicies: (
    onSuccess: (data: any) => void,
    onError: (err: any) => void
  ) => void;
  fetchAllPaymentMethods: (
    onSuccess: (data: any) => void,
    onError: (err: any) => void
  ) => void;
  fetchAllSpecialInstructions: (
    onSuccess: (data: any) => void,
    onError: (err: any) => void
  ) => void;
  fetchAllCompanyAccounts: (
    onSuccess: (data: any) => void,
    onError: (err: any) => void
  ) => void;
  fetchAllTermAndConditions: (
    onSuccess: (data: any) => void,
    onError: (err: any) => void
  ) => void;
  updateCarPerforma: (
    id: string,
    data: Partial<{
      id: string;
      checkedStatus: boolean;
      authorizedStatus: boolean;
      approvedStatus: boolean;
      rejectionReason: string;
      customerId?: string;
      invoiceNumber?: string;
      toCompanyId?: string;
      onBehalfCompanyId: string;
      companyAccountIds?: string[];
      cancellationPolicyIds?: string[];
      paymentMethodIds?: string[];
      specialInstructionIds?: string[];
      termAndConditionIds?: string[];
      carItems: CarItem[];
    }>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const DetailCarPerforma: React.FC<DetailCarPerformaProps> = ({
  selectedCarperforma,
  closeDetail,
  onSuccess,
  fetchAllCars,
  fetchAllCompanies,
  fetchAllCustomers,
  fetchAllCancellationPolicies,
  fetchAllPaymentMethods,
  fetchAllCompanyAccounts,
  fetchAllSpecialInstructions,
  fetchAllTermAndConditions,
  updateCarPerforma,
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [company, setCompany] = useState<CompanyDetail | null>(null);
  const [customercompany, setCustomerCompany] = useState<CompanyDetail | null>(
    null
  );
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<CustomerDetail | null>(null);
  const [carIdMap, setCarIdMap] = useState<Record<string, string>>({});
  const [cancellationPolicies, setCancellationPolicies] = useState<
    PolicyItem[]
  >([]);
  const [companyAccounts, setCompanyAccounts] = useState<PolicyItem[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PolicyItem[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState<PolicyItem[]>(
    []
  );
  const [termsAndConditions, setTermsAndConditions] = useState<PolicyItem[]>(
    []
  );
  const EMPTY_GUID = "00000000-0000-0000-0000-000000000000";
  console.log("dettail passed value", selectedCarperforma);
  //start of authorization approval
  const [form] = Form.useForm();
  const [showRejectionReason, setShowRejectionReason] = useState(false);

  useEffect(() => {
    form.resetFields();
    setShowRejectionReason(false);
  }, []);

  const handleSelectChange = (value: boolean) => {
    setShowRejectionReason(value === false);
  };

  const onFinish = async (values: any) => {
    const id = selectedCarperforma.id; // <-- attach your id here when calling onFinish

    if (!id) return;

    try {
      await updateCarPerforma(
        id,
        {
          id,
          checkedStatus:
            values.checkedStatus !== undefined
              ? values.checkedStatus
              : selectedCarperforma.checkedStatus,
          authorizedStatus:
            values.authorizedStatus !== undefined
              ? values.authorizedStatus
              : selectedCarperforma.authorizedStatus,
          approvedStatus:
            values.approvedStatus !== undefined
              ? values.approvedStatus
              : selectedCarperforma.approvedStatus,
          rejectionReason: values.rejectionReason || "",
          customerId: selectedCarperforma.customerId,
          invoiceNumber: selectedCarperforma.invoiceNumber,
          toCompanyId: selectedCarperforma.toCompanyId,
          onBehalfCompanyId: selectedCarperforma.onBehalfCompanyId,
          companyAccountIds: selectedCarperforma.companyAccountIds,
          cancellationPolicyIds: selectedCarperforma.cancellationPolicyIds,
          paymentMethodIds: selectedCarperforma.paymentMethodIds,
          specialInstructionIds: selectedCarperforma.specialInstructionIds,
          termAndConditionIds: selectedCarperforma.termAndConditionIds,
          carItems: selectedCarperforma.carItems,
        },
        () => {
          let statusMessage = "";
          if (values.checkedStatus) statusMessage = "Checked ✅";
          if (values.authorizedStatus) statusMessage = "Authorized ✅";
          if (values.approvedStatus) statusMessage = "Approved ✅";
          notification.success({
            message: "Success",
            description: `Transport Performa ${statusMessage} successfully!`,
            placement: "topRight",
            duration: 3,
          });

          form.resetFields();
          setShowRejectionReason(false);
          onSuccess?.();
          closeDetail();
        },
        (error: any) => {
          notification.error({
            message: "Update Failed",
            description:
              error?.message || "Something went wrong while updating.",
            placement: "topRight",
          });
        }
      );
    } catch (error) {
      notification.error({
        message: "Unexpected Error",
        description: "An unexpected error occurred. Please try again.",
        placement: "topRight",
      });
    }
  };
  //end of authroization approval

  const pdfRef = useRef<HTMLDivElement>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      await Promise.all([
        new Promise<void>((resolve, reject) => {
          fetchAllCars((data) => {
            const map: Record<string, string> = {};
            data.forEach((c: any) => (map[c.id] = c.carName));
            setCarIdMap(map);
            resolve();
          }, reject);
        }),
        new Promise<void>((resolve, reject) => {
          fetchAllCompanies((data) => {
            const c = data.find(
              (x: any) => x.id === selectedCarperforma.onBehalfCompanyId
            );
            if (c) setCompany(c);
            resolve();
          }, reject);
        }),
        // if()
        ...(selectedCarperforma.toCompanyId !== EMPTY_GUID ||
        selectedCarperforma.toCompanyId !== null
          ? [
              new Promise<void>((resolve, reject) => {
                fetchAllCompanies((data) => {
                  const c = data.find(
                    (x: any) => x.id === selectedCarperforma.toCompanyId
                  );
                  if (c) setCustomerCompany(c);
                  resolve();
                }, reject);
              }),
            ]
          : []),
        ...(selectedCarperforma.customerId &&
        selectedCarperforma.customerId !== EMPTY_GUID
          ? [
              new Promise<void>((resolve, reject) => {
                console.log(
                  "Fetching customers for ID:",
                  selectedCarperforma.customerId
                );
                fetchAllCustomers(
                  (data) => {
                    console.log("All customers data:", data);
                    const c = data.find(
                      (x: any) => x.id === selectedCarperforma.customerId
                    );
                    console.log("Found customer:", c);
                    console.log(
                      "Looking for ID:",
                      selectedCarperforma.customerId
                    );
                    console.log(
                      "Available IDs:",
                      data.map((item: any) => item.id)
                    );
                    if (c) {
                      console.log("Customer found, setting state");
                      setCustomer(c);
                    } else {
                      console.log(
                        "Customer not found with ID:",
                        selectedCarperforma.customerId
                      );
                    }
                    resolve();
                  },
                  (error) => {
                    console.error("Error fetching customers:", error);
                    reject(error);
                  }
                );
              }),
            ]
          : []),
        new Promise<void>((resolve, reject) => {
          fetchAllCancellationPolicies((data) => {
            setCancellationPolicies(
              data.map((p: any) => ({
                id: p.id,
                name: p.cancilationPolicyDescription,
              }))
            );
            resolve();
          }, reject);
        }),
        new Promise<void>((resolve, reject) => {
          fetchAllCompanyAccounts((data) => {
            setCompanyAccounts(
              data.map((p: any) => ({
                id: p.id,
                name: p.accountName + " --- " + p.accountNo,
              }))
            );
            resolve();
          }, reject);
        }),
        new Promise<void>((resolve, reject) => {
          fetchAllPaymentMethods((data) => {
            setPaymentMethods(
              data.map((p: any) => ({
                id: p.id,
                name: p.paymentMethodDescription,
              }))
            );
            resolve();
          }, reject);
        }),
        new Promise<void>((resolve, reject) => {
          fetchAllSpecialInstructions((data) => {
            setSpecialInstructions(
              data.map((p: any) => ({
                id: p.id,
                name: p.specialInstructionDescription,
              }))
            );
            resolve();
          }, reject);
        }),
        new Promise<void>((resolve, reject) => {
          fetchAllTermAndConditions((data) => {
            setTermsAndConditions(
              data.map((p: any) => ({
                id: p.id,
                name: p.termandConditionDescription,
              }))
            );
            resolve();
          }, reject);
        }),
      ]);
    } catch (err) {
      setError("Failed to load data. Please try again.");
      console.error("Error loading data:", err);
    } finally {
      setLoading(false);
    }
  }, [selectedCarperforma]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const renderList = (
    title: string,
    items: PolicyItem[],
    selectedIds?: string[]
  ) => {
    if (!selectedIds || selectedIds.length === 0) return null;
    const filteredItems = items.filter((i) => selectedIds.includes(i.id));
    if (filteredItems.length === 0) return null;

    return (
      <div
        style={{
          display: "inline-block",
          verticalAlign: "top",
          marginRight: 20,
          marginBottom: 16,
        }}
      >
        <strong>{title}</strong>
        <ul style={{ marginBottom: 0 }}>
          {filteredItems.map((i) => (
            <li key={i.id}>{i.name}</li>
          ))}
        </ul>
      </div>
    );
  };
  const generatePdf = async () => {
    if (!pdfRef.current) return;

    // 1️⃣ Preload images
    const images = pdfRef.current.querySelectorAll("img");
    await Promise.all(
      Array.from(images).map(
        (img) =>
          new Promise<void>((resolve) => {
            img.setAttribute("crossOrigin", "anonymous");
            if (img.complete && img.naturalWidth !== 0) {
              resolve();
            } else {
              img.onload = () => resolve();
              img.onerror = () => resolve();
            }
          })
      )
    );

    // 2️⃣ Render content to canvas
    const canvas = await html2canvas(pdfRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");

    // 3️⃣ Calculate custom PDF size
    const imgProps = canvas; // use canvas dimensions
    const pdfWidth = 210; // mm, A4 width
    const margin = 5; // left & right
    const usableWidth = pdfWidth - margin * 2;

    const pdfHeight = (canvas.height * usableWidth) / canvas.width; // scale height proportionally

    // 4️⃣ Create PDF with custom height
    const pdf = new jsPDF({
      orientation: "p",
      unit: "mm",
      format: [pdfWidth, pdfHeight + 10], // width x height
    });

    // 5️⃣ Add image with top/left margin
    pdf.addImage(imgData, "PNG", margin, 0, usableWidth, pdfHeight);

    // 6️⃣ Save PDF
    pdf.save(`Performa-${selectedCarperforma.invoiceNumber}.pdf`);
  };

  if (loading)
    return (
      <div
        className="insidefrontcontainer"
        style={{ textAlign: "center", padding: "50px" }}
      >
        <Spin size="large" />
        <div>Loading performa details...</div>
      </div>
    );

  if (error)
    return (
      <div className="insidefrontcontainer">
        <Alert
          message="Error"
          description={error}
          type="error"
          showIcon
          action={
            <Button size="small" onClick={fetchData}>
              Retry
            </Button>
          }
        />
        <div style={{ marginTop: 20 }}>
          <Button type="primary" onClick={closeDetail}>
            Back
          </Button>
        </div>
      </div>
    );

  const carItemsWithNames = selectedCarperforma.carItems.map((item) => ({
    ...item,
    key: item.carId,
    carName: carIdMap[item.carId] || item.carId,
  }));
  const grandTotal = selectedCarperforma.carItems.reduce(
    (sum, item) => sum + item.totalPrice,
    0
  );
  console.log("data new", selectedCarperforma);
  return (
    <div className="insidefrontcontainer">
      <div ref={pdfRef}>
        <Card>
          {/* Company Header */}
          {company && (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                borderBottom: "5px solid #ff0000",
              }}
            >
              {company.logo && (
                <img
                  src={`${fileUrl}${company.logo}`}
                  crossOrigin="anonymous"
                  style={{ height: 160 }}
                  alt="Company Logo"
                />
              )}
              <div style={{ textAlign: "center", flex: 1, minWidth: 200 }}>
                <h3>{company.name}</h3>
                <h3>{company.address}</h3>
                <h3>
                  {company.officePhone && `Office: ${company.officePhone}`}
                  {company.officePhone && company.mobileNo && " | "}
                  {company.mobileNo && `Mobile: ${company.mobileNo}`}
                </h3>
              </div>
              {company.logo && (
                <img
                  src={`${fileUrl}${company.logo}`}
                  crossOrigin="anonymous"
                  style={{ height: 160 }}
                  alt="Company Logo"
                />
              )}
            </div>
          )}
          <Divider />
          <h2 style={{ textAlign: "center", marginBottom: 20 }}>
            Performa Invoice
          </h2>
          <br />
          {/* Invoice Info */}
          <table
            style={{
              width: "100%",
              fontSize: "15px",
              marginBottom: 20,
              borderCollapse: "collapse",
            }}
          >
            <tbody>
              <tr>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong>Date:</strong> {new Date().toLocaleDateString()}
                </td>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong>Invoice:</strong> {selectedCarperforma.invoiceNumber}
                </td>
              </tr>
            </tbody>
          </table>
          <br />
          {/* Customer Info */}
          <table
            style={{
              width: "100%",
              fontSize: "15px",
              marginBottom: 20,
              borderCollapse: "collapse",
            }}
          >
            <tbody>
              <tr>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong>Customer Name:</strong>
                </td>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  {selectedCarperforma.toCompanyId &&
                  selectedCarperforma.toCompanyId !== EMPTY_GUID
                    ? customercompany?.name
                    : customer?.customerName}
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong>
                    customerAddress:
                    {selectedCarperforma.toCompanyId &&
                    selectedCarperforma.toCompanyId !== EMPTY_GUID
                      ? " " + customercompany?.address
                      : " " + customer?.customerAddress}
                  </strong>
                </td>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong> Mobile No/office Phone:</strong>{" "}
                  {selectedCarperforma.toCompanyId &&
                  selectedCarperforma.toCompanyId !== EMPTY_GUID
                    ? `${customercompany?.officePhone ?? ""} / ${
                        customercompany?.mobileNo ?? ""
                      }`
                    : `${customer?.mobileNo ?? ""} / ${
                        customer?.officePhone ?? ""
                      }`}
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong>
                    Customer Tin:
                    {selectedCarperforma.toCompanyId &&
                    selectedCarperforma.toCompanyId !== EMPTY_GUID
                      ? customercompany?.tinNo
                      : customer?.tinNo}
                  </strong>
                </td>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong>Customer Email: </strong>{" "}
                  {selectedCarperforma.toCompanyId &&
                  selectedCarperforma.toCompanyId !== EMPTY_GUID
                    ? "-"
                    : customer?.email}
                </td>
              </tr>
            </tbody>
          </table>
          <br />
          {/* Car Items */}
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "15px",
              marginBottom: 20,
            }}
          >
            <thead style={{ backgroundColor: "#f0f0f0" }}>
              <tr>
                <th style={{ border: "2px solid #000", padding: "8px" }}>No</th>
                <th style={{ border: "2px solid #000", padding: "8px" }}>
                  Car Name
                </th>
                <th style={{ border: "2px solid #000", padding: "8px" }}>
                  Quantity
                </th>
                <th style={{ border: "2px solid #000", padding: "8px" }}>
                  Unit Price without 15% VAT
                </th>
                <th style={{ border: "2px solid #000", padding: "8px" }}>
                  Total Price without 15% VAT
                </th>
              </tr>
            </thead>
            <tbody>
              {carItemsWithNames.map((item, index) => (
                <tr key={item.key}>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "8px",
                      textAlign: "center",
                    }}
                  >
                    {index + 1}
                  </td>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "8px",
                      textAlign: "center",
                    }}
                  >
                    {item.carName}
                  </td>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "8px",
                      textAlign: "center",
                    }}
                  >
                    {item.quantity}
                  </td>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "8px",
                      textAlign: "center",
                    }}
                  >
                    {item.unitPrice.toLocaleString()}
                  </td>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "8px",
                      textAlign: "center",
                    }}
                  >
                    {item.totalPrice.toLocaleString()}
                  </td>
                </tr>
              ))}
              <tr>
                <td
                  colSpan={4}
                  style={{
                    border: "2px solid #000",
                    padding: "8px",
                    fontWeight: "bold",
                    textAlign: "right",
                  }}
                >
                  Grand Total
                </td>
                <td
                  style={{
                    border: "2px solid #000",
                    padding: "8px",
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  {grandTotal.toLocaleString()}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Policies */}
          <div
            style={{
              marginTop: 20,
              width: "100%",
              display: "inline-block",
              fontSize: "16px",
              flexWrap: "wrap",
            }}
          >
            <div style={{ width: "100%" }}>
              {renderList(
                "Cancellation Policies",
                cancellationPolicies,
                selectedCarperforma.cancellationPolicyIds
              )}
            </div>
            <div style={{ width: "100%" }}>
              {renderList(
                "Payment Methods",
                paymentMethods,
                selectedCarperforma.paymentMethodIds
              )}
            </div>
            <div style={{ width: "100%" }}>
              {renderList(
                "Special Instructions",
                specialInstructions,
                selectedCarperforma.specialInstructionIds
              )}
            </div>
            <div style={{ width: "100%" }}>
              {renderList(
                "Terms & Conditions",
                termsAndConditions,
                selectedCarperforma.termAndConditionIds
              )}
            </div>
            <div style={{ width: "100%" }}>
              {renderList(
                "Company Accounts",
                companyAccounts,
                selectedCarperforma.companyAccountIds
              )}
            </div>
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
          </div>

          {company?.website && (
            <div
              style={{
                marginTop: 20,
                borderTop: "5px solid #ff0000",
                paddingTop: "10px",
                fontSize: "16px",
                textAlign: "center",
              }}
            >
              Website: {company.website}
            </div>
          )}
        </Card>
      </div>

      <div style={{ marginTop: 20, textAlign: "center" }}>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            checkedStatus: undefined,
            authorizedStatus: undefined,
            approvedStatus: undefined,
          }}
        >
          <Row gutter={16}>
            {selectedCarperforma.checkedStatus === null &&
              selectedCarperforma.authorizedStatus === null &&
              selectedCarperforma.checkedStatus === null && (
                <Col span={8}>
                  <Form.Item name="checkedStatus" label="Checked">
                    <Select
                      placeholder="Select status"
                      onChange={handleSelectChange}
                    >
                      <Option value={true}>Checked</Option>
                      <Option value={false}>Rejected</Option>
                    </Select>
                  </Form.Item>
                </Col>
              )}
            {selectedCarperforma.checkedStatus === true &&
              selectedCarperforma.authorizedStatus === null &&
              selectedCarperforma.approvedStatus === null && (
                <Col span={8}>
                  <Form.Item name="authorizedStatus" label="Authorized">
                    <Select
                      placeholder="Select status"
                      onChange={handleSelectChange}
                    >
                      <Option value={true}>Authorized</Option>
                      <Option value={false}>Rejected</Option>
                    </Select>
                  </Form.Item>
                </Col>
              )}
            {selectedCarperforma.checkedStatus === true &&
              selectedCarperforma.approvedStatus === null &&
              selectedCarperforma.authorizedStatus === true && (
                <Col span={8}>
                  <Form.Item name="approvedStatus" label="Approved">
                    <Select
                      placeholder="Select status"
                      onChange={handleSelectChange}
                    >
                      <Option value={true}>Approved</Option>
                      <Option value={false}>Rejected</Option>
                    </Select>
                  </Form.Item>
                </Col>
              )}
          </Row>

          {showRejectionReason && (
            <Form.Item
              name="rejectionReason"
              label="Rejection Reason"
              rules={[
                {
                  required: true,
                  message: "Please provide a reason for rejection!",
                },
              ]}
            >
              <Input.TextArea rows={3} placeholder="Enter rejection reason" />
            </Form.Item>
          )}
          {selectedCarperforma.checkedStatus != false &&
            selectedCarperforma.authorizedStatus != false &&
            selectedCarperforma.approvedStatus != false &&
            !(
              selectedCarperforma.checkedStatus == true &&
              selectedCarperforma.authorizedStatus == true &&
              selectedCarperforma.approvedStatus == true
            ) && (
              <Form.Item>
                <Button type="primary" htmlType="submit">
                  Submit
                </Button>
              </Form.Item>
            )}
        </Form>
        {selectedCarperforma.approvedStatus === true &&
          selectedCarperforma.authorizedStatus === true &&
          selectedCarperforma.checkedStatus === true && (
            <Button
              type="primary"
              onClick={generatePdf}
              style={{ marginRight: 10 }}
            >
              Download PDF
            </Button>
          )}
        <Button onClick={closeDetail}>Back</Button>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps, {
  fetchAllCars: actionCarCreators.fetchCar,
  fetchAllCompanies: actionCompanyCreators.fetchCompany,
  fetchAllCustomers: actionCustomerCreators.fetchCustomer,
  fetchAllCancellationPolicies:
    actionCancilationPolucyCreators.fetchCancellationPolicy,
  fetchAllPaymentMethods: actionPaymentMethodCreators.fetchPaymentMethod,
  fetchAllSpecialInstructions:
    actionSpecialInstructionsCreators.fetchSpecialInstruction,
  fetchAllTermAndConditions:
    actionTermandConditionsCreators.fetchTermAndCondition,
  fetchAllCompanyAccounts: actionCompanyAccountCreators.fetchCompanyAccount,
  updateCarPerforma: actionCarPerformaCreators.updateCarPerforma,
})(DetailCarPerforma);
