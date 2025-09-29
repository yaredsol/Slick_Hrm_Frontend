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
  const navigate = useNavigate();

  const isReadOnly =
    !!selectedTransportperforma.carriersIds?.length ||
    !!selectedTransportperforma.shipmentLoadingDate ||
    !!selectedTransportperforma.shipmentDocument;

  // Fetch carriers on mount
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
  }, [fetchCarCarriers]);

  // Map IDs to names after carriers are fetched
  const getSelectedCarrierNames = () => {
    console.log("Selected Carrier IDs:", selectedTransportperforma.carriersIds);
    console.log("Available carriers:", carriers);

    if (!selectedTransportperforma.carriersIds?.length || !carriers.length) {
      console.log("No carriers or IDs available");
      return "-";
    }

    const names = selectedTransportperforma.carriersIds.map((id) => {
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
    if (!selectedTransportperforma.id) return;

    const updateData: Partial<TRANSPORTPERFORMA> = {
      ...selectedTransportperforma,
      carriersIds: values.carriersIds || selectedTransportperforma.carriersIds,
      shipmentLoadingDate: values.shipmentLoadingDate
        ? values.shipmentLoadingDate.format("YYYY-MM-DD")
        : selectedTransportperforma.shipmentLoadingDate,
    };

    if (fileList.length > 0 && fileList[0].originFileObj) {
      updateData.shipmentDocument = fileList[0].originFileObj as File;
    }

    await updateTransportPerforma(
      selectedTransportperforma.id,
      updateData,
      () => {
        form.resetFields();
        setFileList([]);
        closeLoading();
        navigate("/transportPerforma");
      },
      (error) => console.error(error)
    );
  };

  if (loading) return <Spin size="large" />;

  return (
    <div className="insidefrontcontainer">
      <Card title="Loading Transport">
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            carriersIds: selectedTransportperforma.carriersIds,
            shipmentLoadingDate: selectedTransportperforma.shipmentLoadingDate
              ? dayjs(selectedTransportperforma.shipmentLoadingDate)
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
                    value={selectedTransportperforma.shipmentLoadingDate || "-"}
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
                {isReadOnly && selectedTransportperforma.shipmentDocument ? (
                  <div>
                    <a
                      href={`${fileUrl}${selectedTransportperforma.shipmentDocument}`}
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
