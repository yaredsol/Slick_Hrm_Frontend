import React, { useState, useEffect } from "react";
import { Grid, Button, FormControl, MenuItem, IconButton, Tooltip } from "@mui/material";
import { Form } from "../../../uicontrols/commonFormControls/Form";
import { makeStyles } from "tss-react/mui";
import { connect } from "react-redux";
import Controls from "../../../uicontrols/commonFormControls/Controls";
import { Card, Col, DatePicker, Row, Space, Table } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { useFormik } from "formik";
import * as Yup from "yup";
import Notification from "../../../uicontrols/Notification";
import * as actionCreators from "../../../state/actionCreators/performaAction";
import * as actionPurchase from "../../../state/actionCreators/purchaseOrderAction";
import * as actionUser from "../../../state/actionCreators/roleManagementActions";
import * as actionWarehouse from "../../../state/actionCreators/warehouseReqAction";
import { CollectionQuery } from "../../../shared/collection-query/collection.model";
import AddItemsList from "../AddItemsList";
import dayjs from 'dayjs';

interface CONTROL_STATE {
    warehouseRequisitionFormLists: any,
    requestedById: any,
    performaInvoiceId:any;
    checkedById: any,
    purpose: any,
    date: any,
    status: any,
    from: any,
    isClientRequest: boolean
}

const initialFieldValues: CONTROL_STATE = {
    warehouseRequisitionFormLists: "",
    requestedById: "",
    performaInvoiceId:"",
    checkedById: "",
    purpose: "",
    date: "",
    status: "",
    from: "",
    isClientRequest: true
};

// *********** Code For:- The CSS code using useStyle***********
const useStyles = makeStyles<any>()((theme) => ({
    root: {
        "& .MuiTextField-root ": {
            margin: theme.spacing(1),
            Width: "40%",
        },
    },
    smMargin: {
        margin: theme.spacing(1),
    },
    divcontiner: {},
}));

const SendWarehouseReq = ({ ...props }) => {
    const [viewMode, setViewMode] = useState("edit");
    const [viewModeList, setViewModeList] = useState("list");
    const [selectedProforma, setselectedProforma] = useState<any>(
        props.selectedProforma
    );
    const [resetKey, setResetKey] = React.useState(0);
    const [selectedProformaList, setselectedProformaList] = useState();
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { classes, cx } = useStyles({});
    const { className } = props;
    const [pageSize, setPageSize] = useState(10);
    const [pageNumber, setPageNumber] = useState(5);
    const [request, setRequest] = useState<CollectionQuery>({
        pageNumber: 1,
        pageSize: 5,
        filters: [],
    });

    useEffect(() => {
        setViewMode(props.viewMode);
        setselectedProforma(props.selectedProforma);
        if (props.viewMode === "new") {
            formik.resetForm({
                values: initialFieldValues,
            });
        }
    }, [props.viewMode, props.selectedProforma]);
    const userOptions = props.userState.map((item: any) => ({
        id: item.id,
        name: item.fullName
    }));

    const getSelectedUser = (value: string) =>
        userOptions.find((option: { name: string; }) => option.name === value);

    const onFetchAllSuccess = () => {
        setIsLoading(false);
    };

    const onFetchAllError = () => {
        setIsLoading(false);
    };
    useEffect(() => {
        setIsLoading(true);
        props.fetchPurchaseOrder(onFetchAllSuccess, onFetchAllError, selectedProforma.id);
    }, []);
    useEffect(() => {
        props.fetchAllUser();
    }, []);
    const [notify, setNotify] = useState({
        isOpen: false,
        message: "",
        type: "",
    });
    const [confirmDialog, setConfirmDialog] = useState({
        isOpen: false,
        title: "",
        subTitle: "",
    });


    const onCreateSuccess = () => {
        setNotify({
            isOpen: true,
            message: "Success Alert:- Warehouse Requisition is Created Successfully !",
            type: "primary",
        });
        setTimeout(() => {
            setIsLoading(false);
            props.closeedit();
            window.location.reload();
        }, 2000);
    };

    const onCreateError = (action: any) => {
        setNotify({
            isOpen: true,
            message: action,
            type: "error",
        });
    };


    const dataSource: any[] = props.purchaseorderstate;
    const columnsList: any = [
        {
            title: "Item Description",
            key: "itemName",
            dataIndex: "itemName",
            sortDirections: ["descend", "ascend"],
            sorter: (a: any, b: any) => a.itemName.localeCompare(b.itemName),
        },
        {
            title: "Unit",
            dataIndex: "unit",
            key: "unit",
            sortDirections: ["descend", "ascend"],
            sorter: (a: any, b: any) => a.unit.localeCompare(b.unit),
        },
        {
            title: "Quantity",
            dataIndex: "quantity",
            key: "quantity",

        },
        {
            title: "Unit Price",
            dataIndex: "unitPrice",
            key: "unitPrice",

        },
        {
            title: "Total Price",
            dataIndex: "totalPrice",
            key: "totalPrice",

        },
    ];

    const validationSchema = Yup.object().shape({
        requestedById: Yup.string()
            .required("Requested By  is required !"),
        date: Yup.string()
            .required("Date  is required !"),
    });

    const formik = useFormik({
        initialValues: selectedProforma,
        onSubmit: (values) => {
            setIsSubmitting(true);
            values.from = selectedProforma.clientName;
            values.isClientRequest = true;
            values.performaInvoiceId = selectedProforma.id;
            props.createWareHouse(values, onCreateSuccess, onCreateError);
        },
        validationSchema: validationSchema,
    });

    const onReset = () => {
        formik.resetForm({
            values: initialFieldValues,
        });
        setResetKey((prevKey) => prevKey + 1);
    }

    return (
        <div className="insidefrontcontainer">
            <Card
                title={"Send Warehouse Requisition"}
                extra={
                    <a onClick={props.closeedit}>
                        <CloseCircleOutlined translate={undefined} />
                    </a>
                }
            >
                <Grid alignItems="left">
                    <Form
                        autoComplete="off"
                        noValidate
                        className={cx(classes.root, className)}
                        onSubmit={formik.handleSubmit}
                    >
                        <Grid container>
                            <Grid item xs={12}>
                                <Row gutter={[16, 16]}>
                                    <Col xs={24} sm={12} md={12} lg={8}>
                                        <Controls.AutocompleteComponent
                                            key={resetKey}
                                            name="requestedById"
                                            label="Requested By"
                                            value={formik.values.requestedByName || ''}
                                            onChange={(value: string) => {
                                                const selectedOption = getSelectedUser(value);
                                                formik.setFieldValue("requestedById", selectedOption?.id || '');
                                                formik.setFieldValue("requestedByName", selectedOption?.name || '');
                                            }}
                                            error={formik.touched.requestedById && formik.errors.requestedById ? formik.errors.requestedById : null}
                                            options={userOptions}
                                            required
                                        />
                                    </Col>
                                    <Col xs={24} sm={12} md={12} lg={8}>
                                        <Controls.AutocompleteComponent
                                            key={resetKey}
                                            name="checkedById"
                                            label="Checked By"
                                            value={formik.values.checkedByIdName || ''}
                                            onChange={(value: string) => {
                                                const selectedOption = getSelectedUser(value);
                                                formik.setFieldValue("checkedById", selectedOption?.id || '');
                                            }}
                                            error={formik.touched.checkedById && formik.errors.checkedById ? formik.errors.checkedById : null}
                                            options={userOptions}
                                            required
                                        />
                                    </Col>
                                    <Controls.Input
                                        variant="outlined"
                                        label="Purpose"
                                        multiline
                                        {...formik.getFieldProps("purpose")}
                                        error={
                                            formik.touched.purpose &&
                                                formik.errors.purpose
                                                ? formik.errors.purpose
                                                : ""
                                        }
                                    ></Controls.Input>
                                </Row>
                                <Row>  <Col xs={24} sm={12} md={12} lg={8}>
                                    <DatePicker
                                        format="YYYY-MM-DD"
                                        required
                                        placeholder="Date of Warehouse Req"
                                        value={formik.values.date ? dayjs(formik.values.date, 'YYYY-MM-DD') : null}
                                        onChange={(date) => formik.setFieldValue('date', date ? date.format('YYYY-MM-DD') : '')}
                                        onBlur={formik.handleBlur}
                                        style={{
                                            width: '100%',
                                            maxWidth: '357.31px',
                                            height: '52px',
                                            margin: '7px 0px', // top-right-bottom-left
                                        }}
                                        renderExtraFooter={() => null} // Ensures no default footer values
                                    />

                                    {formik.touched.date && formik.errors.date && (
                                        <div style={{ color: 'red' }}>
                                            {typeof formik.errors.date === 'string'
                                                ? formik.errors.date
                                                : 'Invalid input'}
                                        </div>
                                    )}
                                </Col></Row>
                                <Grid item xs={6} className="buttonholderform">
                                    <>
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            type="submit"
                                            className={classes.smMargin}
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting ? "Submitting..." : "Submit"}
                                        </Button>

                                        <Button
                                            variant="contained"
                                            color="error"
                                            className={classes.smMargin}
                                            onClick={() => onReset()}
                                        >
                                            Reset
                                        </Button>
                                    </>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Form>
                </Grid>
                {viewModeList === "list" && (
                    <Grid item xs={12} className="dcholder">
                        <Card
                            title="Purchase Order Item Lists"
                        >
                            <div>

                                <Table
                                    rowKey={(obj) => obj.id}
                                    size="small"
                                    dataSource={dataSource}
                                    columns={columnsList}
                                    pagination={{
                                        pageSize: pageSize,
                                        total: props.total,
                                        onChange: (pageNumber: any, pageSize: any) => {
                                            setPageNumber(pageNumber);
                                            setPageSize(pageSize);
                                        },
                                        defaultPageSize: 5,
                                    }}
                                />
                            </div>
                        </Card>

                    </Grid>
                )}
                {viewModeList === "new" && (
                    <div style={{ width: "100%" }}>
                        <AddItemsList
                            //@ts-ignore
                            closeedit={() => setViewModeList("list")}
                            viewModeList={viewModeList}
                            selectedProformaList={selectedProformaList}
                            selectedProforma={selectedProforma}
                        />
                    </div>
                )}
                {viewModeList === "edit" && (
                    <div style={{ width: "100%" }}>
                        <AddItemsList
                            //@ts-ignore
                            closeedit={() => setViewModeList("list")}
                            viewModeList={viewModeList}
                            selectedProformaList={selectedProformaList}
                            selectedProforma={selectedProforma}
                        />
                    </div>
                )}

            </Card>

            <Notification notify={notify} setNotify={setNotify} />

            <Controls.ConfirmationDialog
                confirmDialog={confirmDialog}
                setConfirmDialog={setConfirmDialog}
            />
        </div>
    );
};

const mapStateToProps = (state: any) => ({
    performastate: state.PERFORMA_REDUCER.performastate,
    purchaseorderstate: state.PURCHASEORDER_REDUCER.purchaseorderstate,
    userState: state.ROLE_MANAGEMENT_REDUCER.userState,
    total: state.PERFORMA_REDUCER.total,
});

const mapActionsToProps = {
    createWareHouse: actionWarehouse.create,
    fetchPurchaseOrder: actionPurchase.fetchPurchaseOrder,
    fetchAllUser: actionUser.GetAll,
};

export default connect(mapStateToProps, mapActionsToProps)(SendWarehouseReq as any);

