import React, { useState } from "react";
import { Card, Col, Row, Input, Table } from "antd";
import { connect } from "react-redux";
import { ROLE } from "../../../state/actions/actionRole";
import { SearchOutlined } from "@ant-design/icons";

interface DetailRoleProps {
  selectedRole: ROLE;
}

const DetailRole: React.FC<DetailRoleProps> = ({ selectedRole }) => {
  const [searchText, setSearchText] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const columns = [
    {
      title: "Permission",
      dataIndex: "permissionTitle",
      key: "permissionTitle",
    },
    // {
    //   title: "Permission ID",
    //   dataIndex: "permissionId",
    //   key: "permissionId",
    // },
  ];

  // Filter permissions based on search text
  const filteredPermissions = (selectedRole.permissions || []).filter(
    (permission) =>
      permission.permissionTitle
        ?.toLowerCase()
        .includes(searchText.toLowerCase())
  );

  return (
    <div className="insidefrontcontainer">
      <Card title="Role Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Role Name
              </label>
              <Input
                value={selectedRole.name}
                readOnly
                bordered
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
          <Col span={12}>
            <label style={{ display: "block", marginBottom: 4 }}>
              Role Description
            </label>
            <Input.TextArea
              rows={4}
              value={selectedRole.description}
              readOnly
              style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
            />
          </Col>
        </Row>
        <Row style={{ marginTop: 24 }}>
          <Col span={24}>
            <Card
              title="Permissions"
              style={{ marginTop: 16 }}
              extra={
                <Input
                  placeholder="Search permissions..."
                  prefix={<SearchOutlined />}
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  style={{ width: 250 }}
                  allowClear
                />
              }
            >
              <Table
                columns={columns}
                dataSource={filteredPermissions}
                rowKey="id"
                pagination={{
                  current: currentPage,
                  pageSize: pageSize,
                  total: filteredPermissions.length,
                  showTotal: (total, range) =>
                    `${range[0]}-${range[1]} of ${total} permissions`,
                  onChange: (page, size) => {
                    setCurrentPage(page);
                    setPageSize(size || 10);
                  },
                  showSizeChanger: true,
                  pageSizeOptions: ["10", "20", "50", "100"],
                }}
                bordered
              />
            </Card>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => ({
  selectedRole: ownProps.selectedRole,
});

export default connect(mapStateToProps)(DetailRole);
