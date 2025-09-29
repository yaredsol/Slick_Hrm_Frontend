import React, { useEffect, useState } from "react";
import { Card, Form, Button, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as actionTransportPerformaCreators from "../../../state/actionCreators/transportperformaAction";
import { fileUrl } from "../../../AppURI";

interface TRANSPORTPERFORMA {
  id: string;
  invoiceNo: string;
  pickupAddress: string;
  deliveryAddress: string;
  deliveryOrderDocument?: File | string; // single file like in loading
}

interface DeliveryOrderProps {
  selectedTransportperforma: TRANSPORTPERFORMA;
  closeApproval: () => void;
  updateTransportPerforma: (
    id: string,
    data: Partial<TRANSPORTPERFORMA>,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
}

const DeliveryOrderTransport: React.FC<DeliveryOrderProps> = ({
  selectedTransportperforma,
  updateTransportPerforma,
  closeApproval,
}) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<any[]>([]);
  const navigate = useNavigate();

  const isReadOnly = !!selectedTransportperforma.deliveryOrderDocument;

  useEffect(() => {
    form.resetFields();
    setFileList([]);
  }, [selectedTransportperforma]);

  const onFinish = async () => {
    if (!selectedTransportperforma.id) return;

    const updateData: Partial<TRANSPORTPERFORMA> = {
      ...selectedTransportperforma,
    };

    if (fileList.length > 0 && fileList[0].originFileObj) {
      updateData.deliveryOrderDocument = fileList[0].originFileObj as File;
    }

    await updateTransportPerforma(
      selectedTransportperforma.id,
      updateData,
      () => {
        form.resetFields();
        setFileList([]);
        closeApproval();
        navigate("/transportPerforma");
      },
      (error) => console.error(error)
    );
  };

  return (
    <div className="insidefrontcontainer">
      <Card title="Delivery Order">
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Delivery Order Document"
            name="deliveryOrderDocuments"
          >
            {isReadOnly && selectedTransportperforma.deliveryOrderDocument ? (
              <div>
                <a
                  href={`${fileUrl}${selectedTransportperforma.deliveryOrderDocument}`}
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
                onChange={({ fileList }) => setFileList(fileList.slice(-1))} // keep only 1 file
                maxCount={1}
              >
                <Button icon={<UploadOutlined />}>Upload PDF</Button>
              </Upload>
            )}
          </Form.Item>

          {!isReadOnly && (
            <Form.Item>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
              <Button style={{ marginLeft: 10 }} onClick={closeApproval}>
                Cancel
              </Button>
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
})(DeliveryOrderTransport);
