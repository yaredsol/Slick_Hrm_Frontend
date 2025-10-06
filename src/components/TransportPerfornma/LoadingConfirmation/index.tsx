import React, { useEffect, useState } from "react";
import {
  Card,
  Form,
  Button,
  Row,
  Col,
  Select,
  DatePicker,
  Upload,
  Spin,
  Input,
  notification,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as actionTransportPerformaCreators from "../../../state/actionCreators/transportperformaAction";
import * as actionCarrierCreators from "../../../state/actionCreators/carrierActions";
import dayjs from "dayjs";
import { fileUrl } from "../../../AppURI";

const { Option } = Select;

interface TransportCarItem {
  carId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface TRANSPORTPERFORMA {
  id: string;
  shipmentLoadingDate?: string;
  shipmentDocument?: File | string;
  carriersIds?: string[];
  transportCarItems: TransportCarItem[];
}

interface LoadingTransportProps {
  selectedTransportperforma: TRANSPORTPERFORMA;
  closeLoading: () => void;
  updateTransportPerforma: (
    id: string,
    data: Partial<TRANSPORTPERFORMA>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchCarCarriers: (
    onSuccess: (data: { id: string; plateNumber: string }[]) => void,
    onError: (err: any) => void
  ) => void;
}

const LoadingTransport: React.FC<LoadingTransportProps> = ({
  selectedTransportperforma,
  updateTransportPerforma,
  closeLoading,
  fetchCarCarriers,
}) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<any[]>([]);
  const [carriers, setCarriers] = useState<
    { id: string; plateNumber: string }[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [currentData, setCurrentData] = useState<TRANSPORTPERFORMA>(
    selectedTransportperforma
  );
  const [isReadOnly, setIsReadOnly] = useState<boolean>(
    !!selectedTransportperforma.carriersIds?.length ||
      !!selectedTransportperforma.shipmentLoadingDate ||
      !!selectedTransportperforma.shipmentDocument
  );
  const navigate = useNavigate();

  // Notification setup
  const [api, contextHolder] = notification.useNotification();

  const showSuccessNotification = () => {
    api.success({
      message: "Successfully Updated",
      description: "Transport performa has been updated successfully.",
      placement: "topRight",
      duration: 3,
    });
  };

  // Reset state when selectedTransportperforma changes (when component re-opens)
  useEffect(() => {
    setCurrentData(selectedTransportperforma);
    setIsReadOnly(
      !!selectedTransportperforma.carriersIds?.length ||
        !!selectedTransportperforma.shipmentLoadingDate ||
        !!selectedTransportperforma.shipmentDocument
    );
    setFileList([]);
    form.resetFields();
  }, [selectedTransportperforma, form]);

  // Fetch carriers on mount and when selectedTransportperforma changes
  useEffect(() => {
    fetchCarCarriers(
      (data) => {
        setCarriers(data || []);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setCarriers([]);
        setLoading(false);
      }
    );
  }, [fetchCarCarriers, selectedTransportperforma]);

  // Map IDs to names after carriers are fetched
  const getSelectedCarrierNames = () => {
    console.log("Selected Carrier IDs:", currentData.carriersIds);
    console.log("Available carriers:", carriers);

    if (!currentData.carriersIds?.length || !carriers.length) {
      console.log("No carriers or IDs available");
      return "-";
    }

    const names = currentData.carriersIds.map((id) => {
      const carrier = carriers.find((c) => {
        console.log(`Checking carrier id ${c.id} against selected id ${id}`);
        return c.id === id;
      });

      if (carrier) {
        console.log(`Found match for id ${id}:`, carrier.plateNumber);
        return carrier.plateNumber;
      } else {
        console.warn(`No match found for id ${id}`);
        return `Unknown (${id})`;
      }
    });

    const result = names.join(", ");
    console.log("Final carrier names:", result);
    return result;
  };

  const onFinish = async (values: any) => {
    if (!currentData.id) return;

    const updateData: Partial<TRANSPORTPERFORMA> = {
      ...currentData,
      carriersIds: values.carriersIds || currentData.carriersIds,
      shipmentLoadingDate: values.shipmentLoadingDate
        ? values.shipmentLoadingDate.format("YYYY-MM-DD")
        : currentData.shipmentLoadingDate,
    };

    if (fileList.length > 0 && fileList[0].originFileObj) {
      updateData.shipmentDocument = fileList[0].originFileObj as File;
    }

    await updateTransportPerforma(
      currentData.id,
      updateData,
      () => {
        // Show success notification
        showSuccessNotification();

        // Close the form and reload the page after a short delay
        setTimeout(() => {
          closeLoading();
          // Reload the page to refresh all data
          window.location.reload();
        }, 1500); // 1.5 second delay to show the success message
      },
      (error) => {
        console.error(error);
        api.error({
          message: "Update Failed",
          description: "There was an error updating the transport performa.",
          placement: "topRight",
          duration: 3,
        });
      }
    );
  };

  if (loading) return <Spin size="large" />;

  return (
    <div className="insidefrontcontainer">
      {contextHolder}
      <Card title="Loading Transport">
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            carriersIds: currentData.carriersIds,
            shipmentLoadingDate: currentData.shipmentLoadingDate
              ? dayjs(currentData.shipmentLoadingDate)
              : null,
          }}
        >
          <Row gutter={16}>
            {/* Carriers */}
            <Col span={12}>
              <Form.Item label="Carriers" name="carriersIds">
                {isReadOnly ? (
                  <Form.Item>
                    <p>{getSelectedCarrierNames()}</p>
                  </Form.Item>
                ) : (
                  <Select
                    mode="multiple"
                    placeholder="Select carriers"
                    allowClear
                  >
                    {carriers.map((c) => (
                      <Option key={c.id} value={c.id}>
                        {c.plateNumber}
                      </Option>
                    ))}
                  </Select>
                )}
              </Form.Item>
            </Col>

            {/* Shipment Loading Date */}
            <Col span={12}>
              <Form.Item
                label="Shipment Loading Date"
                name="shipmentLoadingDate"
              >
                {isReadOnly ? (
                  <Input
                    value={currentData.shipmentLoadingDate || "-"}
                    readOnly
                  />
                ) : (
                  <DatePicker style={{ width: "100%" }} />
                )}
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            {/* Shipment Document */}
            <Col span={12}>
              <Form.Item label="Shipment Document" name="shipmentDocument">
                {isReadOnly && currentData.shipmentDocument ? (
                  <div>
                    <a
                      href={`${fileUrl}${currentData.shipmentDocument}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Document
                    </a>
                  </div>
                ) : (
                  <Upload
                    beforeUpload={() => false}
                    fileList={fileList}
                    onChange={({ fileList }) => setFileList(fileList)}
                  >
                    <Button icon={<UploadOutlined />}>Upload PDF(s)</Button>
                  </Upload>
                )}
              </Form.Item>
            </Col>
          </Row>

          {/* Buttons */}
          {!isReadOnly && (
            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                style={{ marginRight: 8 }}
              >
                Submit
              </Button>
              <Button onClick={closeLoading}>Cancel</Button>
            </Form.Item>
          )}
        </Form>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

export default connect(mapStateToProps, {
  updateTransportPerforma:
    actionTransportPerformaCreators.updateTransportPerforma,
  fetchCarCarriers: actionCarrierCreators.fetchCarrier,
})(LoadingTransport);
