import React, { useEffect, useState, useCallback, useRef } from "react";
import { Card, Divider, Spin, Alert, Button } from "antd";
import { fileUrl } from "../../../AppURI";
import { connect } from "react-redux";
import * as actionCarCreators from "../../../state/actionCreators/carActions";
import * as actionCompanyCreators from "../../../state/actionCreators/companyActions";
import * as actionCustomerCreators from "../../../state/actionCreators/customerAction";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// Helper to convert numbers to words (basic version) - SAME AS CAR PERFORM
const numberToWords = (num: number): string => {
  const a = [
    "",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
    "Thirteen",
    "Fourteen",
    "Fifteen",
    "Sixteen",
    "Seventeen",
    "Eighteen",
    "Nineteen",
  ];
  const b = [
    "",
    "",
    "Twenty",
    "Thirty",
    "Forty",
    "Fifty",
    "Sixty",
    "Seventy",
    "Eighty",
    "Ninety",
  ];
  const g = ["", "Thousand", "Million", "Billion"];

  if (num === 0) return "Zero";

  let words = "";
  let groupIndex = 0;

  while (num > 0) {
    let groupNum = num % 1000;
    if (groupNum !== 0) {
      let groupWords = "";
      if (groupNum >= 100) {
        groupWords += a[Math.floor(groupNum / 100)] + " Hundred ";
        groupNum %= 100;
      }
      if (groupNum >= 20) {
        groupWords += b[Math.floor(groupNum / 10)] + " ";
        groupNum %= 10;
      }
      if (groupNum > 0) {
        groupWords += a[groupNum] + " ";
      }
      words = groupWords + g[groupIndex] + " " + words;
    }
    num = Math.floor(num / 1000);
    groupIndex++;
  }

  return words.trim();
};

// TRANSPORT SPECIFIC INTERFACES
interface TransportCarItem {
  carId: string;
  quantity: number;
  unitPrice: number; // stored including VAT
  totalPrice: number; // stored including VAT
  carName?: string;
}

interface TransportPerformaDetail {
  id: string;
  invoiceNo: string;
  customerId?: string;
  toCompanyIdId?: string;
  onBehalfcompanyId: string;
  transportCarItems: TransportCarItem[];
  pickupAddress: string;
  deliveryAddress: string;
  requestedPickupDate?: string;
  isCashSales?: boolean;
  deliveryDeadline?: string;
  paymentDue?: string;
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

interface DetailTransportPerformaAttachmentProps {
  selectedTransportperforma: TransportPerformaDetail;
  closeDetailAttachment: () => void;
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
}

const DetailTransportPerformaAttachment: React.FC<
  DetailTransportPerformaAttachmentProps
> = ({
  selectedTransportperforma,
  closeDetailAttachment,
  fetchAllCars,
  fetchAllCompanies,
  fetchAllCustomers,
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [company, setCompany] = useState<CompanyDetail | null>(null);
  const [customercompany, setCustomerCompany] = useState<CompanyDetail | null>(
    null
  );
  const [customer, setCustomer] = useState<CustomerDetail | null>(null);
  const [carIdMap, setCarIdMap] = useState<Record<string, string>>({});
  const EMPTY_GUID = "00000000-0000-0000-0000-000000000000";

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
              (x: any) => x.id === selectedTransportperforma.onBehalfcompanyId
            );
            if (c) setCompany(c);
            resolve();
          }, reject);
        }),
        ...(selectedTransportperforma.toCompanyIdId !== EMPTY_GUID &&
        selectedTransportperforma.toCompanyIdId !== null
          ? [
              new Promise<void>((resolve, reject) => {
                fetchAllCompanies((data) => {
                  const c = data.find(
                    (x: any) => x.id === selectedTransportperforma.toCompanyIdId
                  );
                  if (c) setCustomerCompany(c);
                  resolve();
                }, reject);
              }),
            ]
          : []),
        ...(selectedTransportperforma.customerId &&
        selectedTransportperforma.customerId !== EMPTY_GUID
          ? [
              new Promise<void>((resolve, reject) => {
                fetchAllCustomers((data) => {
                  const c = data.find(
                    (x: any) => x.id === selectedTransportperforma.customerId
                  );
                  if (c) setCustomer(c);
                  resolve();
                }, reject);
              }),
            ]
          : []),
      ]);
    } catch (err) {
      setError("Failed to load data. Please try again.");
      console.error("Error loading data:", err);
    } finally {
      setLoading(false);
    }
  }, [selectedTransportperforma]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const generatePdf = async () => {
    if (!pdfRef.current) return;

    const images = pdfRef.current.querySelectorAll("img");
    await Promise.all(
      Array.from(images).map(
        (img) =>
          new Promise<void>((resolve) => {
            img.setAttribute("crossOrigin", "anonymous");
            if (img.complete && img.naturalWidth !== 0) resolve();
            else {
              img.onload = () => resolve();
              img.onerror = () => resolve();
            }
          })
      )
    );

    const canvas = await html2canvas(pdfRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");
    const pdfWidth = 210;
    const margin = 5;
    const usableWidth = pdfWidth - margin * 2;
    const pdfHeight = (canvas.height * usableWidth) / canvas.width;

    const pdf = new jsPDF({
      orientation: "p",
      unit: "mm",
      format: [pdfWidth, pdfHeight + 10],
    });

    pdf.addImage(imgData, "PNG", margin, 0, usableWidth, pdfHeight);
    pdf.save(`Transport-Performa-${selectedTransportperforma.invoiceNo}.pdf`);
  };

  if (loading)
    return (
      <div
        className="insidefrontcontainer"
        style={{ textAlign: "center", padding: "50px" }}
      >
        <Spin size="large" />
        <div>Loading transport performa details...</div>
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
          <Button type="primary" onClick={closeDetailAttachment}>
            Back
          </Button>
        </div>
      </div>
    );

  // Calculate values BEFORE VAT - SAME PATTERN AS CAR PERFORM
  const transportCarItemsWithNames =
    selectedTransportperforma.transportCarItems.map((item) => {
      const unitPriceBeforeVAT = item.unitPrice / 1.15;
      const totalPriceBeforeVAT = unitPriceBeforeVAT * item.quantity;
      return {
        ...item,
        key: item.carId,
        carName: carIdMap[item.carId] || item.carId,
        unitPriceBeforeVAT,
        totalPriceBeforeVAT,
      };
    });

  const totalBeforeVAT = transportCarItemsWithNames.reduce(
    (sum, item) => sum + item.totalPriceBeforeVAT,
    0
  );
  const vatAmount = totalBeforeVAT * 0.15;
  const grandTotal = totalBeforeVAT + vatAmount;

  return (
    <div className="insidefrontcontainer">
      <div ref={pdfRef}>
        <Card>
          {/* Company Header - SAME AS CAR PERFORM */}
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
          <br /> <br /> <br />
          <h2 style={{ textAlign: "center", marginBottom: 20 }}>
            {selectedTransportperforma.isCashSales === true
              ? "Cash Sales Attachment"
              : "Credit Sales Attachment"}
          </h2>
          <br />
          {/* Invoice Info - SAME PATTERN */}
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
                  <strong>Invoice:</strong>{" "}
                  {selectedTransportperforma.invoiceNo}
                </td>
              </tr>
            </tbody>
          </table>
          <br />
          <br />
          {/* Customer Info - SAME PATTERN */}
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
                  <strong>
                    Customer Name:{" "}
                    {selectedTransportperforma.toCompanyIdId &&
                    selectedTransportperforma.toCompanyIdId !== EMPTY_GUID
                      ? customercompany?.name
                      : customer?.customerName}
                  </strong>
                </td>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong>TIN NO</strong>:{" "}
                  {selectedTransportperforma.toCompanyIdId &&
                  selectedTransportperforma.toCompanyIdId !== EMPTY_GUID
                    ? customercompany?.tin
                    : customer?.tinNo}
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
                    Customer Address:{" "}
                    {selectedTransportperforma.toCompanyIdId &&
                    selectedTransportperforma.toCompanyIdId !== EMPTY_GUID
                      ? " " + customercompany?.address
                      : " " + customer?.customerAddress}
                    {selectedTransportperforma.toCompanyIdId &&
                    selectedTransportperforma.toCompanyIdId !== EMPTY_GUID
                      ? "- " +
                        `${customercompany?.officePhone ?? ""} / ${
                          customercompany?.mobileNo ?? ""
                        }`
                      : " -" +
                        `${customer?.mobileNo ?? ""} / ${
                          customer?.officePhone ?? ""
                        }`}
                  </strong>
                </td>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong>Transport Reference:</strong>
                </td>
              </tr>
            </tbody>
          </table>
          {/* Transport Specific Info */}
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
                  <strong>Pickup Address:</strong>{" "}
                  {selectedTransportperforma.pickupAddress}
                </td>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong>Delivery Address:</strong>{" "}
                  {selectedTransportperforma.deliveryAddress}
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
                  <strong>Requested Pickup Date:</strong>{" "}
                  {selectedTransportperforma.requestedPickupDate || "-"}
                </td>
                <td
                  style={{
                    width: "50%",
                    padding: "8px",
                    border: "2px solid #000",
                  }}
                >
                  <strong>Delivery Deadline:</strong>{" "}
                  {selectedTransportperforma.deliveryDeadline || "-"}
                </td>
              </tr>
            </tbody>
          </table>
          <br />
          <br />
          {/* Transport Car Items - SAME TABLE PATTERN AS CAR PERFORM */}
          <table
            style={{ width: "100%", borderCollapse: "collapse", marginTop: 20 }}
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
                  Unit Price (Excl. VAT)
                </th>
                <th style={{ border: "2px solid #000", padding: "8px" }}>
                  Total Price (Excl. VAT)
                </th>
              </tr>
            </thead>
            <tbody>
              {transportCarItemsWithNames.map((item, index) => (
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
                      textAlign: "left",
                    }}
                  >
                    <div style={{ fontWeight: "bold" }}>{item.carName}</div>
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
                      textAlign: "right",
                    }}
                  >
                    {item.unitPriceBeforeVAT.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </td>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "8px",
                      textAlign: "right",
                    }}
                  >
                    {item.totalPriceBeforeVAT.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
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
                  Total (Excl. VAT)
                </td>
                <td
                  style={{
                    border: "2px solid #000",
                    padding: "8px",
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  {totalBeforeVAT.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>
              </tr>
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
                  VAT (15%)
                </td>
                <td
                  style={{
                    border: "2px solid #000",
                    padding: "8px",
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  {vatAmount.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>
              </tr>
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
                  Grand Total (Incl. VAT)
                </td>
                <td
                  style={{
                    border: "2px solid #000",
                    padding: "8px",
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  {grandTotal.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>
              </tr>
            </tbody>
          </table>
          <br />
          <br />
          {/* Amount in words - SAME AS CAR PERFORM */}
          <div style={{ marginTop: 20, fontSize: "16px" }}>
            <strong>Amount in words:</strong>{" "}
            {numberToWords(Math.round(grandTotal))} Only
          </div>
          {/* Prepared & Received Section - SAME AS CAR PERFORM */}
          <div
            style={{
              marginTop: 40,
              display: "flex",
              justifyContent: "space-between",
              fontSize: "16px",
            }}
          >
            <div style={{ width: "45%" }}>
              <div style={{ marginBottom: "30px" }}>
                Prepared By _____________________________
              </div>
              <div>Signature _____________________________</div>
            </div>
            <div style={{ width: "45%", textAlign: "right" }}>
              <div style={{ marginBottom: "30px" }}>
                Received By _____________________________
              </div>
              <div>Signature _____________________________</div>
            </div>
          </div>
          <div style={{ marginTop: 20, fontSize: "16px", textAlign: "center" }}>
            Thank you for using our transport service !!
          </div>
          <br /> <br /> <br /> <br /> <br /> <br /> <br /> <br /> <br /> <br />
          <br /> <br /> <br /> <br /> <br /> <br /> <br /> <br /> <br />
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
        <Button
          type="primary"
          onClick={generatePdf}
          style={{ marginRight: 10 }}
        >
          Download PDF
        </Button>
        <Button onClick={closeDetailAttachment}>Back</Button>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps, {
  fetchAllCars: actionCarCreators.fetchCar,
  fetchAllCompanies: actionCompanyCreators.fetchCompany,
  fetchAllCustomers: actionCustomerCreators.fetchCustomer,
})(DetailTransportPerformaAttachment);
