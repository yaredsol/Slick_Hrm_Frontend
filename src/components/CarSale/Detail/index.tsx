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
  notification, // Added notification import
} from "antd";
import { fileUrl } from "../../../AppURI";
import { connect } from "react-redux";
import * as actionCarCreators from "../../../state/actionCreators/carActions";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";
import * as actionCustomerCreators from "../../../state/actionCreators/customerAction";
import * as actionCarSalesCreators from "../../../state/actionCreators/carSaleActions";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Select } from "antd";
import { useNavigate } from "react-router-dom";

const { Option } = Select;

// Interfaces
interface CarSales {
  id: string;
  carId: string;
  carName?: string;
  unitPrice: number;
  customerId: string;
  companyId: string;
  totalPrice: number;
  motorNo: string;
  modelNo: string;
  chassisNo: string;
  checkedStatus: boolean;
  isCashSales?: boolean;
  approvedStatus: boolean;
  authorizedStatus: boolean;
  daysUntilHardDelete: number;
  carSalesNumber?: string;
  rejectionReason?: string;
}

interface CompanyDetail {
  id: string;
  name: string;
  address?: string;
  officePhone?: string;
  mobileNo?: string;
  logo?: string;
  website?: string;
  tin?: string;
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

interface DetailCarSalesProps {
  selectedCarSales: CarSales;
  closeedit: () => void;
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
  updateCarSales: (
    id: string,
    data: Partial<{
      id: string;
      carId: string;
      carName?: string;
      unitprice: number;
      customerId: string;
      companyId: string;
      totalprice: number;
      motorNo: string;
      modelNo: string;
      chassisNo: string;
      checkedStatus: boolean;
      approvedStatus: boolean;
      authorizedStatus: boolean;
      daysUntilHardDelete: number;
      carSalesNumber?: string;
      rejectionReason?: string;
    }>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const DetailCarSales: React.FC<DetailCarSalesProps> = ({
  selectedCarSales,
  closeedit,
  onSuccess,
  fetchAllCars,
  fetchAllCompanies,
  fetchAllCustomers,
  updateCarSales,
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [company, setCompany] = useState<CompanyDetail | null>(null);
  const [customer, setCustomer] = useState<CustomerDetail | null>(null);
  const [car, setCar] = useState<any | null>(null);
  const navigate = useNavigate();

  // Authorization and approval state
  const [form] = Form.useForm();
  const [showRejectionReason, setShowRejectionReason] = useState(false);
  useEffect(() => {
    form.resetFields();
    setShowRejectionReason(false);
  }, []);
  console.log("seletedcarsales", selectedCarSales);
  const handleSelectChange = (value: boolean) => {
    setShowRejectionReason(value === false);
  };

  const onFinish = async (values: any) => {
    const id = selectedCarSales.id;

    if (!id) return;

    try {
      await updateCarSales(
        id,
        {
          ...selectedCarSales, // Spread all selectedCarSales properties
          id,
          checkedStatus:
            values.checkedStatus !== undefined
              ? values.checkedStatus
              : selectedCarSales.checkedStatus,
          authorizedStatus:
            values.authorizedStatus !== undefined
              ? values.authorizedStatus
              : selectedCarSales.authorizedStatus,
          approvedStatus:
            values.approvedStatus !== undefined
              ? values.approvedStatus
              : selectedCarSales.approvedStatus,
          rejectionReason: values.rejectionReason || "",
        },
        () => {
          // Show success notification
          notification.success({
            message: "Success",
            description: "Car sale status updated successfully!",
          });
          form.resetFields();
          setShowRejectionReason(false);
          onSuccess?.();
          closeedit();
        },
        (error: any) => {
          // Show error notification
          notification.error({
            message: "Error",
            description: "Failed to update car sale status. Please try again.",
          });
        }
      );
    } catch (error: any) {
      // Show error notification
      notification.error({
        message: "Error",
        description: "An unexpected error occurred. Please try again.",
      });
    }
  };
  const pdfRef = useRef<HTMLDivElement>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      await Promise.all([
        new Promise<void>((resolve, reject) => {
          fetchAllCars((data) => {
            const foundCar = Array.isArray(data)
              ? data.find((c: any) => c.id === selectedCarSales.carId)
              : null;
            if (foundCar) setCar(foundCar);
            resolve();
          }, reject);
        }),
        new Promise<void>((resolve, reject) => {
          fetchAllCompanies((data) => {
            const foundCompany = Array.isArray(data)
              ? data.find((x: any) => x.id === selectedCarSales.companyId)
              : null;
            if (foundCompany) setCompany(foundCompany);
            resolve();
          }, reject);
        }),
        new Promise<void>((resolve, reject) => {
          fetchAllCustomers((data) => {
            const foundCustomer = Array.isArray(data)
              ? data.find((x: any) => x.id === selectedCarSales.customerId)
              : null;
            if (foundCustomer) setCustomer(foundCustomer);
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
  }, [selectedCarSales]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const generatePdf = async () => {
    if (!pdfRef.current) return;

    // Preload images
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

    // Render content to canvas
    const canvas = await html2canvas(pdfRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");

    // Calculate custom PDF size
    const pdfWidth = 210; // mm, A4 width
    const margin = 5; // left & right
    const usableWidth = pdfWidth - margin * 2;
    const pdfHeight = (canvas.height * usableWidth) / canvas.width;

    // Create PDF with custom height
    const pdf = new jsPDF({
      orientation: "p",
      unit: "mm",
      format: [pdfWidth, pdfHeight + 10],
    });

    // Add image with top/left margin
    pdf.addImage(imgData, "PNG", margin, 0, usableWidth, pdfHeight);

    // Save PDF
    pdf.save(
      `CarSale-${selectedCarSales.carSalesNumber || selectedCarSales.id}.pdf`
    );
  };

  if (loading)
    return (
      <div
        className="insidefrontcontainer"
        style={{ textAlign: "center", padding: "50px" }}
      >
        <Spin size="large" />
        <div>Loading car sale details...</div>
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
          <Button type="primary" onClick={closeedit}>
            {" "}
            {/* Using closeedit */}
            Back
          </Button>
        </div>
      </div>
    );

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
            Car Sale Invoice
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
                  <strong>Sale Number:</strong>{" "}
                  {selectedCarSales.carSalesNumber || selectedCarSales.id}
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
                  {customer?.customerName || "N/A"}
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
                  <strong>Customer Address:</strong>
                </td>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  {customer?.customerAddress || "N/A"}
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
                  <strong>Mobile No/Office Phone:</strong>
                </td>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  {`${customer?.mobileNo || "N/A"} / ${
                    customer?.officePhone || "N/A"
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
                  <strong>Customer TIN:</strong>
                </td>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  {customer?.tinNo || "N/A"}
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
                  <strong>Customer Email:</strong>
                </td>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  {customer?.email || "N/A"}
                </td>
              </tr>
            </tbody>
          </table>
          <br />
          {/* Car Details */}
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
                  Model Number
                </th>
                <th style={{ border: "2px solid #000", padding: "8px" }}>
                  Chassis Number
                </th>
                <th style={{ border: "2px solid #000", padding: "8px" }}>
                  Motor Number
                </th>
                <th style={{ border: "2px solid #000", padding: "8px" }}>
                  Qty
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
              <tr>
                <td
                  style={{
                    border: "2px solid #000",
                    padding: "8px",
                    textAlign: "center",
                  }}
                >
                  1
                </td>
                <td
                  style={{
                    border: "2px solid #000",
                    padding: "8px",
                    textAlign: "center",
                  }}
                >
                  {selectedCarSales.carName || car?.carName || "N/A"}
                </td>
                <td
                  style={{
                    border: "2px solid #000",
                    padding: "8px",
                    textAlign: "center",
                  }}
                >
                  {selectedCarSales.modelNo || "N/A"}
                </td>
                <td
                  style={{
                    border: "2px solid #000",
                    padding: "8px",
                    textAlign: "center",
                  }}
                >
                  {selectedCarSales.chassisNo || "N/A"}
                </td>
                <td
                  style={{
                    border: "2px solid #000",
                    padding: "8px",
                    textAlign: "center",
                  }}
                >
                  {selectedCarSales.motorNo || "N/A"}
                </td>
                <td
                  style={{
                    border: "2px solid #000",
                    padding: "8px",
                    textAlign: "center",
                  }}
                >
                  1
                </td>
                <td
                  style={{
                    border: "2px solid #000",
                    padding: "8px",
                    textAlign: "center",
                  }}
                >
                  {selectedCarSales.unitPrice?.toLocaleString() || "0"}
                </td>
                <td
                  style={{
                    border: "2px solid #000",
                    padding: "8px",
                    textAlign: "center",
                  }}
                >
                  {selectedCarSales.totalPrice?.toLocaleString() || "0"}
                </td>
              </tr>
              <tr>
                <td
                  colSpan={7}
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
                  {selectedCarSales.totalPrice?.toLocaleString() || "0"}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Policies */}

          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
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
            {selectedCarSales.checkedStatus === null &&
              selectedCarSales.authorizedStatus === null &&
              selectedCarSales.approvedStatus === null && (
                <Col span={8}>
                  <Form.Item name="checkedStatus" label="Checked Status">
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
            {/* Sold Status - Show when all statuses are null or false */}
            {selectedCarSales.checkedStatus === true &&
              selectedCarSales.authorizedStatus === null &&
              selectedCarSales.approvedStatus === null && (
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

            {/* Authorized Status - Show when sold is true but authorized and approved are null/false */}
            {selectedCarSales.checkedStatus === true &&
              selectedCarSales.approvedStatus === null &&
              selectedCarSales.authorizedStatus === true && (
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

            {/* Approved Status - Show when sold and authorized are true but approved is null/false */}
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
          {selectedCarSales.checkedStatus != false &&
            selectedCarSales.authorizedStatus != false &&
            selectedCarSales.approvedStatus != false &&
            !(
              selectedCarSales.checkedStatus == true &&
              selectedCarSales.authorizedStatus == true &&
              selectedCarSales.approvedStatus == true
            ) && (
              <Form.Item>
                <Button type="primary" htmlType="submit">
                  Submit
                </Button>
              </Form.Item>
            )}
        </Form>
        {selectedCarSales.approvedStatus === true &&
          selectedCarSales.authorizedStatus === true &&
          selectedCarSales.checkedStatus === true && (
            <Button
              type="primary"
              onClick={generatePdf}
              style={{ marginRight: 10 }}
            >
              Download PDF
            </Button>
          )}
        <Button onClick={closeedit}>Back</Button> {/* Using closeedit */}
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps, {
  fetchAllCars: actionCarCreators.fetchCar,
  fetchAllCompanies: actionCompanyCreators.fetchCompany,
  fetchAllCustomers: actionCustomerCreators.fetchCustomer,
  updateCarSales: actionCarSalesCreators.updateCarSale,
})(DetailCarSales);
