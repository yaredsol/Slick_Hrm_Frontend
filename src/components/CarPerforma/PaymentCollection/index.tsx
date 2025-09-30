import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Card,
  Modal,
  Form,
  Select,
  InputNumber,
  Input,
  notification,
} from "antd";
import { connect } from "react-redux";
import * as actionPaymentCollectionCreators from "../../../state/actionCreators/paymentCollectionAction";
import * as actionCompanyAccountCreators from "../../../state/actionCreators/companyaccountActions";

interface PaymentCollection {
  id: string;
  companyAccountName: string;
  amount: number;
  remarks?: string;
  paymentDate: string;
}

interface PaymentCollectionProps {
  fetchPaymentCollections: (
    onSuccess: (data: PaymentCollection[]) => void,
    onError: (error: any) => void
  ) => Promise<void>;
  createPaymentCollection: (
    data: any,
    onSuccess: () => void,
    onError: (error: any) => void
  ) => Promise<void>;
  fetchAllCompanyAccounts: (onSuccess: any, onError: any) => Promise<void>;
}

const PaymentCollection: React.FC<PaymentCollectionProps> = ({
  fetchPaymentCollections,
  createPaymentCollection,
  fetchAllCompanyAccounts,
}) => {
  const [collections, setCollections] = useState<PaymentCollection[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [companyAccounts, setCompanyAccounts] = useState<
    { id: string; name: string }[]
  >([]);
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();

  useEffect(() => {
    loadCollections();
    fetchAllCompanyAccounts(
      (data) =>
        setCompanyAccounts(
          data.map((c: any) => ({ id: c.id, name: c.accountName }))
        ),
      (error) =>
        api.error({
          message: "Error",
          description: "Failed to fetch company accounts",
        })
    );
  }, []);

  const loadCollections = () => {
    fetchPaymentCollections(
      (data) => setCollections(data),
      (error) =>
        api.error({
          message: "Error",
          description: "Failed to fetch payment collections",
        })
    );
  };

  const handleAdd = async (values: any) => {
    try {
      await createPaymentCollection(
        values,
        () => {
          api.success({
            message: "Success",
            description: "Payment collection added",
          });
          form.resetFields();
          setModalVisible(false);
          loadCollections();
        },
        (error) =>
          api.error({
            message: "Error",
            description: error?.message || "Failed to add collection",
          })
      );
    } catch (error) {
      api.error({
        message: "Error",
        description: error?.message || "An error occurred",
      });
    }
  };

  const columns = [
    {
      title: "Company Account",
      dataIndex: "companyAccountName",
      key: "companyAccountName",
    },
    { title: "Amount", dataIndex: "amount", key: "amount" },
    { title: "Remarks", dataIndex: "remarks", key: "remarks" },
    { title: "Payment Date", dataIndex: "paymentDate", key: "paymentDate" },
  ];

  return (
    <Card
      title="Payment Collections"
      extra={<Button onClick={() => setModalVisible(true)}>Add Payment</Button>}
    >
      {contextHolder}
      <Table columns={columns} dataSource={collections} rowKey="id" />

      <Modal
        title="Add Payment Collection"
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleAdd}>
          <Form.Item
            name="companyAccountId"
            label="Company Account"
            rules={[{ required: true, message: "Select company account" }]}
          >
            <Select placeholder="Select Company Account">
              {companyAccounts.map((acc) => (
                <Select.Option key={acc.id} value={acc.id}>
                  {acc.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="amount"
            label="Amount"
            rules={[{ required: true, message: "Enter amount" }]}
          >
            <InputNumber
              min={0}
              style={{ width: "100%" }}
              placeholder="Enter amount"
            />
          </Form.Item>

          <Form.Item name="remarks" label="Remarks">
            <Input.TextArea rows={2} placeholder="Optional remarks" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
            <Button
              style={{ marginLeft: 8 }}
              onClick={() => form.resetFields()}
            >
              Reset
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

const mapActionsToProps = {
  fetchPaymentCollections:
    actionPaymentCollectionCreators.fetchPaymentCollection,
  createPaymentCollection:
    actionPaymentCollectionCreators.createPaymentCollection,
  fetchAllCompanyAccounts: actionCompanyAccountCreators.fetchCompanyAccount,
};

export default connect(null, mapActionsToProps)(PaymentCollection);
