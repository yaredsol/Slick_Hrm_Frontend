import React from "react";
import { Card, Col, Row, Input, AutoComplete, Typography } from "antd";
import { connect } from "react-redux";
import { EMPLOYEE } from "../../../state/actions/actionEmployee";
import dayjs from "dayjs";

const { Text } = Typography;

interface DetailEmployeeProps {
  selectedEmployee: EMPLOYEE;
  companyName: string;
  roleName: string;
  companyOptions: { value: string; label: string }[];
  roleOptions: { value: string; label: string }[];
}

const DetailEmployee: React.FC<DetailEmployeeProps> = ({
  selectedEmployee,
  companyName,
  roleName,
  companyOptions,
  roleOptions,
}) => {
  const formatDate = (dateString: string) => {
    return dateString ? dayjs(dateString).format("YYYY-MM-DD") : "N/A";
  };

  return (
    <div className="insidefrontcontainer">
      <Card title="Employee Details">
        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                First Name
              </label>
              <Input
                value={selectedEmployee.firstName}
                readOnly
                bordered={false}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Last Name
              </label>
              <Input
                value={selectedEmployee.lastName}
                readOnly
                bordered={false}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>Email</label>
              <Input
                value={selectedEmployee.email}
                readOnly
                bordered={false}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Phone Number
              </label>
              <Input
                value={selectedEmployee.phoneNumber}
                readOnly
                bordered={false}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Username
              </label>
              <Input
                value={selectedEmployee.username}
                readOnly
                bordered={false}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>

          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Date of Birth
              </label>
              <Input
                value={formatDate(selectedEmployee.dateOfBirth)}
                readOnly
                bordered={false}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Position
              </label>
              <Input
                value={selectedEmployee.position}
                readOnly
                bordered={false}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Company
              </label>
              <AutoComplete
                options={companyOptions}
                value={companyName}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Role
              </label>
              <AutoComplete
                options={roleOptions}
                value={roleName}
                disabled
                style={{ width: "100%", background: "#f5f5f5" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                Employment ID
              </label>
              <Input
                value={selectedEmployee.employmentIdNumber}
                readOnly
                bordered={false}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", marginBottom: 4 }}>
                TIN Number
              </label>
              <Input
                value={selectedEmployee.tinNumber}
                readOnly
                bordered={false}
                style={{ background: "#f5f5f5", color: "rgba(0, 0, 0, 0.85)" }}
              />
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any, ownProps: any) => {
  const selectedEmployee: EMPLOYEE = ownProps.selectedEmployee;

  // Get company name
  const companyEntities = state.company?.entities || {};
  const company = companyEntities[selectedEmployee.companyid];
  const companyName = company ? company.name : "Unknown Company";

  // Get role name
  const roleEntities = state.role?.entities || {};
  const role = roleEntities[selectedEmployee.roleid];
  const roleName = role ? role.name : "Unknown Role";

  // Prepare options for dropdowns
  const companyOptions = Object.values(companyEntities).map((company: any) => ({
    value: company.id,
    label: company.name,
  }));

  const roleOptions = Object.values(roleEntities).map((role: any) => ({
    value: role.id,
    label: role.name,
  }));

  return {
    selectedEmployee,
    companyName,
    roleName,
    companyOptions,
    roleOptions,
  };
};

export default connect(mapStateToProps)(DetailEmployee);