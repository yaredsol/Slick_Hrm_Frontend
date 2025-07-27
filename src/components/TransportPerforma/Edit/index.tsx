import React, { useState, useEffect } from "react";
import { Grid, Button, FormControl, MenuItem, IconButton, Tooltip } from "@mui/material";
import { Form } from "../../../uicontrols/commonFormControls/Form";
import { makeStyles } from "tss-react/mui";
import { connect } from "react-redux";
import Controls from "../../../uicontrols/commonFormControls/Controls";
import { Card, Col, DatePicker, Row, Space, Table, Upload } from "antd";
import { CloseCircleOutlined, UploadOutlined } from "@ant-design/icons";
import { useFormik } from "formik";
import * as Yup from "yup";
import Notification from "../../../uicontrols/Notification";
import * as actionCreators from "../../../state/actionCreators/performaAction";
import * as actionBincard from "../../../state/actionCreators/binCardAction";
import * as actionClient from "../../../state/actionCreators/clientAction";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArchive, faEdit, faInfo, faL } from "@fortawesome/free-solid-svg-icons";
import { userStorageService } from "../../../shared/service/user-storage-services";
import { CollectionQuery } from "../../../shared/collection-query/collection.model";
import AddItemsList from "../AddItemsList";
import AddTermsList from "../AddTermsList";
import AddNotesList from "../AddItemNote";
import dayjs from 'dayjs';
import { Button as ButtonAnt } from "antd";

interface CONTROL_STATE {
    clientId: any
    clientName: string
    accountNumber: string
    address: string
    vatPercentage: any,
    date: any,
    status: any,
    isChoosed: any
}

const initialFieldValues: CONTROL_STATE = {
    clientId: "",
    clientName: "",
    address: "",
    accountNumber: "",
    vatPercentage: "",
    date: "",
    status: "",
    isChoosed: true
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

const EditPerforma = ({ ...props }) => {
    const [viewMode, setViewMode] = useState("edit");
    const [viewModeList, setViewModeList] = useState("list");
    const [selectedProforma, setselectedProforma] = useState<any>(
        props.selectedProforma
    );
    const [resetKey, setResetKey] = React.useState(0);
    const [selectedProformaList, setselectedProformaList] = useState();
    const [isLoading, setIsLoading] = useState(false);
    const [isUpdateLoading, setIsUpdateLoading] = useState(false);

    const { classes, cx } = useStyles({});
    const { className } = props;
    const [validFileFormat, setValidFileFormat] = useState(false);
    // const [fileRequired, setFileRequired] = useState(false);
    const [fileList, setFileList] = useState<any[]>([]);
    const [pageSize, setPageSize] = useState(10);
    const [pageNumber, setPageNumber] = useState(5);
    const [request, setRequest] = useState<CollectionQuery>({
        pageNumber: 1,
        pageSize: 5,
        filters: [],
    });
    const clientOptions = props.clientnamestate.map((item: any) => ({
        id: item.id,
        name: item.name
    }));

    const getSelectedClient = (value: string) =>
        clientOptions.find((option: { name: string; }) => option.name === value);
    const beforeUpload = (file: any): boolean => {
        setFileList([]);
        if (
            file.type ==
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
            file.type == "application/msword" ||
            file.type == "application/pdf" ||
            file.type === "image/jpeg" || file.type === "image/png" || file.type === "image/svg+xml"


        ) {
            setFileList((prev) => {
                return [...prev, file];
            });
            setValidFileFormat(false)
            return false;
        } else {
            setValidFileFormat(true)
            return true;
        }
    };
    // const onValid = () => {
    //     if (fileList.length > 0) {
    //         setFileRequired(false);
    //     } else {
    //         setFileRequired(true);
    //     }
    // }
    useEffect(() => {
        setViewMode(props.viewMode);
        setselectedProforma(props.selectedProforma);
        if (props.viewMode === "new") {
            formik.resetForm({
                values: initialFieldValues,
            });
        }
    }, [props.viewMode, props.selectedProforma]);

    const onFetchAllSuccess = () => {
        setIsLoading(false);
    };

    const onFetchAllError = () => {
        setIsLoading(false);
    };
    useEffect(() => {
        setIsLoading(true);
        props.fetchAllPerformaItems(onFetchAllSuccess, onFetchAllError, selectedProforma.id);
    }, []);
    useEffect(() => {
        setIsLoading(true);
        props.fetchAllPerformaTerms(onFetchAllSuccess, onFetchAllError, selectedProforma.id);
    }, []);
    useEffect(() => {
        setIsLoading(true);
        props.fetchPerformaNotes(onFetchAllSuccess, onFetchAllError, selectedProforma.id);
    }, []);
    useEffect(() => {
        props.fetchAllBincard();
    }, []);
    useEffect(() => {
        props.fetchClient();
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
    const DeleteSuccess = () => {
        setIsLoading(false);

        setNotify({
            isOpen: true,
            message: "Success Alert:- Proforma Invoice Item is successfully Deleted.",
            type: "primary",
        });
    };
    const DeleteError = (action: any) => {
        setIsLoading(false);
        setNotify({
            isOpen: true,
            message: action,
            type: "error",
        });
    };
    // ***********Code Started For:- Delete Popup called by edit icon button clicked***********
    //@ts-ignore
    const onDelete = (id) => {
        setConfirmDialog({
            ...confirmDialog,
            isOpen: false,
        });
        try {
            props.deletePerformaItem(id, DeleteSuccess, DeleteError);
        } catch {
            //@ts-ignore
            DeleteError();
        }
    };

    const DeleteSuccess2 = () => {
        setIsLoading(false);

        setNotify({
            isOpen: true,
            message: "Success Alert:- Proforma Invoice Term is successfully Deleted.",
            type: "primary",
        });
    };
    const DeleteError2 = (action: any) => {
        setIsLoading(false);
        setNotify({
            isOpen: true,
            message: action,
            type: "error",
        });
    };
    //@ts-ignore

    const onDelete2 = (id) => {
        setConfirmDialog({
            ...confirmDialog,
            isOpen: false,
        });
        try {
            props.deletePerformaTerms(id, DeleteSuccess2, DeleteError2);
        } catch {
            //@ts-ignore
            DeleteError2();
        }
    };
    const DeleteSuccess3 = () => {
        setIsLoading(false);

        setNotify({
            isOpen: true,
            message: "Success Alert:- Proforma Invoice Note is successfully Deleted.",
            type: "primary",
        });
    };
    const DeleteError3 = (action: any) => {
        setIsLoading(false);
        setNotify({
            isOpen: true,
            message: action,
            type: "error",
        });
    };
    //@ts-ignore

    const onDelete3 = (id) => {
        setConfirmDialog({
            ...confirmDialog,
            isOpen: false,
        });
        try {
            props.deletePerformaNotes(id, DeleteSuccess3, DeleteError3);
        } catch {
            //@ts-ignore
            DeleteError3();
        }
    };
    // ***********Code Started For:- Delete Popup called by edit icon button clicked***********

    const onCreateSuccess = () => {
        setNotify({
            isOpen: true,
            message: "Success Alert:- Proforma Item is Created Successfully !",
            type: "primary",
        });
        setTimeout(() => {
            setIsLoading(false);
            props.closeedit();

        }, 2000);
    };

    const onCreateError = (action: any) => {
        setNotify({
            isOpen: true,
            message: action,
            type: "error",
        });
    };


    const onElectiveItem = (id: any) => {
        // Find the selected item to update
        const selectedItem = dataSource.find((item) => item.id === id);

        if (selectedItem) {
            // Prepare the updated values
            const updatedValues = {
                ...selectedItem,
                isChoosed: true, // Update the price property to true
            };

            // Call the updatePerformaItem function with the required parameters
            props.updatePerformaItem(
                id,
                updatedValues,
                onUpdateChooseSuccess,
                onUpdateError
            );
        }
    };
    const dataSource: any[] = props.performaitemsstate;

    const columnsList: any = [
        {
            title: "Item Description",
            key: "itemName",
            dataIndex: "itemName",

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
            title: "Action",
            key: "action",
            render: (record: any) => {
                return (
                    <Space size="large">
                        {userStorageService.currentUserPermission("Update Proforma Invoice") && (
                            <Tooltip title="Edit">
                                <IconButton
                                    onClick={() => {
                                        setselectedProformaList(record);
                                        setViewModeList("edit");
                                    }}
                                    aria-label="edit"
                                    color="primary"
                                >
                                    <FontAwesomeIcon icon={faEdit} fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}
                        {record.isChoosed == false && userStorageService.currentUserPermission("Delete Proforma Invoice") && (
                            <Tooltip title="Delete">
                                <IconButton
                                    onClick={() => {
                                        setConfirmDialog({
                                            isOpen: true,
                                            title: "Are you sure to delete",

                                            //@ts-ignore
                                            onConfirm: () => {
                                                onDelete(record.id);
                                            },
                                        });
                                    }}
                                    aria-label="delete"
                                    color="error"
                                >
                                    <FontAwesomeIcon icon={faArchive} fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}
                        {record.isChoosed == false && userStorageService.currentUserPermission("View Proforma Invoice") && (
                            <Tooltip title="Choose">
                                <Button
                                    color="primary"
                                    variant="outlined"
                                    onClick={() => {
                                        setselectedProformaList(record.performaInvoiceId);
                                        onElectiveItem(record.id);
                                    }}
                                >
                                    Choose
                                </Button>
                            </Tooltip>
                        )}
                    </Space>
                );
            },
        },
    ];
    const dataSourceTerm: any[] = props.performatermsstate;

    const columnsListTerm: any = [
        {
            title: "Term",
            key: "term",
            dataIndex: "term",
            sortDirections: ["descend", "ascend"],
            sorter: (a: any, b: any) => a.term.localeCompare(b.term),
        },
        {
            title: "Condition",
            dataIndex: "condition",
            key: "condition",
            sortDirections: ["descend", "ascend"],
            sorter: (a: any, b: any) => a.condition.localeCompare(b.condition),
        },

        {
            title: "Action",
            key: "action",
            render: (record: any) => {

                return (
                    <Space size="large">
                        {userStorageService.currentUserPermission("Update Proforma Invoice") && (
                            <Tooltip title="Edit">
                                <IconButton
                                    onClick={() => {
                                        setselectedProformaList(record);
                                        setViewModeList("editTerm");
                                    }}
                                    aria-label="edit"
                                    color="primary"
                                >
                                    <FontAwesomeIcon icon={faEdit} fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}
                        {userStorageService.currentUserPermission("Delete Proforma Invoice") && (
                            <Tooltip title="Delete">
                                <IconButton
                                    onClick={() => {
                                        setConfirmDialog({
                                            isOpen: true,
                                            title: "Are you sure to delete",

                                            //@ts-ignore
                                            onConfirm: () => {
                                                onDelete2(record.id);
                                            },
                                        });
                                    }}
                                    aria-label="delete"
                                    color="error"
                                >
                                    <FontAwesomeIcon icon={faArchive} fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}

                    </Space>
                );
            },
        },
    ];
    const dataSourceNote: any[] = props.performanotesstate;

    const columnsListNote: any = [
        {
            title: "Notes",
            key: "note",
            dataIndex: "note",
        },

        {
            title: "Action",
            key: "action",
            render: (record: any) => {
                return (
                    <Space size="large">
                        {userStorageService.currentUserPermission("Update Proforma Invoice") && (
                            <Tooltip title="Edit">
                                <IconButton
                                    onClick={() => {
                                        setselectedProformaList(record);
                                        setViewModeList("editNote");
                                    }}
                                    aria-label="edit"
                                    color="primary"
                                >
                                    <FontAwesomeIcon icon={faEdit} fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}
                        {userStorageService.currentUserPermission("Delete Proforma Invoice") && (
                            <Tooltip title="Delete">
                                <IconButton
                                    onClick={() => {
                                        setConfirmDialog({
                                            isOpen: true,
                                            title: "Are you sure to delete",

                                            //@ts-ignore
                                            onConfirm: () => {
                                                onDelete3(record.id);
                                            },
                                        });
                                    }}
                                    aria-label="delete"
                                    color="error"
                                >
                                    <FontAwesomeIcon icon={faArchive} fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}

                    </Space>
                );
            },
        },
    ];
    const onUpdateSuccess = () => {
        setNotify({
            isOpen: true,
            message: "Success Alert:- Proforma is Updated successfully !",
            type: "primary",
        });
        setTimeout(() => {
            props.closeedit();
        }, 2000);
        setIsUpdateLoading(false);
    };
    const onUpdateChooseSuccess = () => {
        setNotify({
            isOpen: true,
            message: "Success Alert:- Proforma item is choose Updated successfully !",
            type: "primary",
        });
        setTimeout(() => {
        }, 2000);
    };
    const onUpdateError = (action: any) => {
        setNotify({
            isOpen: true,
            message: action,
            type: "error",
        });
        setIsUpdateLoading(false);

    };
    const numberRegExp = /^\d+(\.\d{0,2})?$/;

    const validationSchema = Yup.object().shape({
        clientId: Yup.string()
            .required("Proforma Invoice To is required !"),
        address: Yup.string()
            .required("Address  is required !"),
        vatPercentage: Yup.string()
            .required("VAT Percentage  is required !")
            .matches(numberRegExp, "Please Insert The Correct Input "),
        date: Yup.string()
            .required("Date  is required !"),
    });


    const formik = useFormik({
        initialValues: selectedProforma,
        onSubmit: (values) => {
            setIsUpdateLoading(true);
            // if ((fileList.length === 0)) {
            //     // Set error states if any file is missing or required
            //     if (fileList.length === 0) {
            //         setFileRequired(true); // Main file required
            //     } else {
            //         setFileRequired(false);
            //     }
            // } else {
            //     setFileRequired(false);
            const formData = new FormData();
            fileList.forEach((file: any) => {
                formData.append("approvedFileAttachement", file);
            });
            formData.append("clientId", values.clientId);
            formData.append("clientName", values.clientName);
            formData.append("accountNumber", values.accountNumber);
            formData.append("address", values.address);
            formData.append("vatPercentage", values.vatPercentage);
            formData.append("date", values.date);
            formData.append("status", values.status);
            formData.append("isChoosed", values.isChoosed);
            props.updatePerforma(
                selectedProforma.id,
                formData,
                onUpdateSuccess,
                onUpdateError
            );
            // }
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
                title={"Update Proforma Invoice"}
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
                                            name="clientId"
                                            label="Client"
                                            value={formik.values.clientName || null}
                                            onChange={(value: string) => {
                                                const selectedOption = getSelectedClient(value);
                                                formik.setFieldValue("clientId", selectedOption?.id || '');
                                                formik.setFieldValue("clientName", selectedOption?.name || '');
                                            }}
                                            error={
                                                formik.touched.clientId && formik.errors.clientId
                                                    ? formik.errors.clientId
                                                    : null
                                            }
                                            options={clientOptions}
                                        />
                                    </Col>
                                    <Controls.Input
                                        variant="outlined"
                                        label="Account Number"
                                        {...formik.getFieldProps("accountNumber")}
                                        error={
                                            formik.touched.accountNumber &&
                                                formik.errors.accountNumber
                                                ? formik.errors.accountNumber
                                                : ""
                                        }
                                    ></Controls.Input>
                                    <Controls.Input
                                        variant="outlined"
                                        label="VAT Percentage"
                                        {...formik.getFieldProps("vatPercentage")}
                                        error={
                                            formik.touched.vatPercentage &&
                                                formik.errors.vatPercentage
                                                ? formik.errors.vatPercentage
                                                : ""
                                        }
                                    ></Controls.Input>
                                    <Controls.Input
                                        variant="outlined"
                                        label="Address"
                                        {...formik.getFieldProps("address")}
                                        error={
                                            formik.touched.address &&
                                                formik.errors.address
                                                ? formik.errors.address
                                                : ""
                                        }
                                    ></Controls.Input>
                                    <Col xs={24} sm={12} md={12} lg={8}>
                                        <DatePicker
                                            format="YYYY-MM-DD"
                                            required
                                            placeholder="Date of Proforma Invoice"
                                            value={formik.values.date ? dayjs(formik.values.date, 'YYYY-MM-DD') : null}
                                            onChange={(date) => formik.setFieldValue('date', date ? date.format('YYYY-MM-DD') : '')}
                                            onBlur={formik.handleBlur}
                                            style={{
                                                width: '100%',
                                                maxWidth: '357.31px',
                                                height: '52px',
                                                margin: '7px 0px', // top-right-bottom-left
                                            }}
                                        />
                                        {formik.touched.date && formik.errors.date && (
                                            <div style={{ color: 'red' }}>
                                                {typeof formik.errors.date === 'string'
                                                    ? formik.errors.date
                                                    : 'Invalid input'}
                                            </div>
                                        )}
                                    </Col>
                                    {(userStorageService.currentRole("Performa Approver") &&

                                        <FormControl
                                            style={{ width: 200, marginTop: 5, marginLeft: 13 }}
                                            variant="outlined"
                                            className="selectbox"
                                        >
                                            <Controls.Input
                                                id="status"
                                                label="Status"
                                                select
                                                {...formik.getFieldProps("status")}
                                                error={
                                                    formik.touched.status && formik.errors.status
                                                        ? formik.errors.status
                                                        : ""
                                                }
                                            >
                                                <MenuItem value="Accepted">Accept</MenuItem>
                                                <MenuItem value="Rejected">Reject</MenuItem>
                                            </Controls.Input>
                                        </FormControl>
                                    )}
                                </Row>
                                <Grid> <Upload
                                    defaultFileList={[...fileList]}
                                    beforeUpload={beforeUpload}
                                    className="upload-list-inline"
                                    maxCount={1}
                                >
                                    <ButtonAnt icon={<UploadOutlined translate={undefined} />}>
                                        Purchase Order File
                                    </ButtonAnt>
                                    <br />
                                    {/* {fileRequired ? (
                                    <span className="text-danger">Purchase Order  is Required</span>
                                ) : null} */}

                                    {validFileFormat ? (
                                        <span className="text-danger">
                                            Invalid file format, Please upload a valid document in PDF, DOC, DOCX format only!
                                        </span>
                                    ) : null}
                                </Upload></Grid>
                                <Grid item xs={6} className="buttonholderform">
                                    <>
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            type="submit"
                                            className={classes.smMargin}
                                            disabled={isUpdateLoading}
                                        >
                                            {isUpdateLoading ? "Updating..." : "Update"}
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
                            title="Proforma Invoice Item Lists"
                        >
                            <div>
                                <Button
                                    variant="contained"
                                    onClick={() => {
                                        setViewModeList("new");
                                    }}
                                >
                                    Add Items
                                </Button>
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
                        <Card
                            title="Proforma Invoice Term Lists"
                        >
                            <div>
                                <Button
                                    variant="contained"
                                    onClick={() => {
                                        setViewModeList("newTerm");
                                    }}
                                >
                                    Add Terms
                                </Button>
                                <Table
                                    rowKey={(obj) => obj.id}
                                    size="small"
                                    dataSource={dataSourceTerm}
                                    columns={columnsListTerm}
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
                        <Card
                            title="Proforma Invoice Note Lists"
                        >
                            <div>
                                <Button
                                    variant="contained"
                                    onClick={() => {
                                        setViewModeList("newNote");
                                    }}
                                >
                                    Add Notes
                                </Button>
                                <Table
                                    rowKey={(obj) => obj.id}
                                    size="small"
                                    dataSource={dataSourceNote}
                                    columns={columnsListNote}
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
                            selectedProformaList={initialFieldValues}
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
                {viewModeList === "newTerm" && (
                    <div style={{ width: "100%" }}>
                        <AddTermsList
                            //@ts-ignore
                            closeedit={() => setViewModeList("list")}
                            viewModeList={viewModeList}
                            selectedProformaList={selectedProformaList}
                            selectedProforma={selectedProforma}
                        />
                    </div>
                )}
                {viewModeList === "editTerm" && (
                    <div style={{ width: "100%" }}>
                        <AddTermsList
                            //@ts-ignore
                            closeedit={() => setViewModeList("list")}
                            viewModeList={viewModeList}
                            selectedProformaList={selectedProformaList}
                            selectedProforma={selectedProforma}
                        />
                    </div>
                )}
                {viewModeList === "newNote" && (
                    <div style={{ width: "100%" }}>
                        <AddNotesList
                            //@ts-ignore
                            closeedit={() => setViewModeList("list")}
                            viewModeList={viewModeList}
                            selectedProformaList={selectedProformaList}
                            selectedProforma={selectedProforma}
                        />
                    </div>
                )}
                {viewModeList === "editNote" && (
                    <div style={{ width: "100%" }}>
                        <AddNotesList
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
    performaitemsstate: state.PERFORMA_REDUCER.performaitemsstate,
    performatermsstate: state.PERFORMA_REDUCER.performatermsstate,
    performanotesstate: state.PERFORMA_REDUCER.performanotesstate,
    clientnamestate: state.CLIENT_REDUCER.clientnamestate,
    total: state.PERFORMA_REDUCER.total,
});

const mapActionsToProps = {
    createPerforma: actionCreators.create,
    updatePerforma: actionCreators.update,
    fetchAllPerformaItems: actionCreators.fetchAllPerformaItems,
    fetchAllPerformaTerms: actionCreators.fetchAllPerformaTerms,
    fetchPerformaNotes: actionCreators.fetchAllPerformaNotes,
    deletePerformaItem: actionCreators.deletePerformaItem,
    deletePerformaTerms: actionCreators.deletePerformaTerms,
    deletePerformaNotes: actionCreators.deletePerformaNotes,
    fetchAllBincard: actionBincard.fetchBINCARDList,
    fetchClient: actionClient.fetchClient,
    updatePerformaItem: actionCreators.updatePerformaItem,
    updatePerformaTerms: actionCreators.updatePerformaTerms,
};

export default connect(mapStateToProps, mapActionsToProps)(EditPerforma as any);

