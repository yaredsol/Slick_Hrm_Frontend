import React, { useState, useEffect } from "react";
import { Grid, Button } from "@mui/material";
import { Form } from "../../../uicontrols/commonFormControls/Form";
import { makeStyles } from "tss-react/mui";
import { connect } from "react-redux";
import Controls from "../../../uicontrols/commonFormControls/Controls";
import { Card, Col, Row } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { useFormik } from "formik";
import * as Yup from "yup";
import Notification from "../../../uicontrols/Notification";
import * as actionCreators from "../../../state/actionCreators/performaAction";

interface CONTROL_STATE {
    note: any
}

const initialFieldValues: CONTROL_STATE = {
    note: "",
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

const AddNotesList = ({ ...props }) => {
    const [viewModeList, setViewModeList] = useState("newNote");
    const [selectedProformaList, setselectedProformaList] = useState<any>(
        props.selectedProformaList
    );
    const [selectedProforma, setselectedProforma] = useState<any>(
        props.selectedProforma
    );
    const { classes, cx } = useStyles({});
    const { className } = props;
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setViewModeList(props.viewModeList);
        setselectedProformaList(props.selectedProformaList);
        if (props.viewModeList === "newNote") {
            formik.resetForm({
                values: initialFieldValues,
            });
        }
    }, [props.viewModeList, props.selectedProformaList]);



    const [notify, setNotify] = useState({
        isOpen: false,
        message: "",
        type: "",
    });

    const onUpdateSuccess = () => {
        setNotify({
            isOpen: true,
            message: "Success Alert:- Proforma Note is Updated successfully !",
            type: "primary",
        });
        setTimeout(() => {
            props.closeedit();
        }, 2000);
    };

    const onUpdateError = (action: any) => {
        setNotify({
            isOpen: true,
            message: action,
            type: "error",
        });
    };
    const onCreateSuccess = () => {
        setNotify({
            isOpen: true,
            message: "Success Alert:- Proforma Note is Created Successfully !",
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
    const validationSchema = Yup.object().shape({
        note: Yup.string()
            .required("Note is required !"),

    });

    const formik = useFormik({
        initialValues: selectedProformaList,
        onSubmit: (values) => {
            values.performaInvoiceId = selectedProforma.id;
            if (props.viewModeList === "newNote") {
                props.addNotesList(values, onCreateSuccess, onCreateError);
            } else {
                props.updatePerformaNotes(
                    selectedProformaList.id,
                    values,
                    onUpdateSuccess,
                    onUpdateError
                );
            }
        },
        // validationSchema: validationSchema,
    });

    const onReset = () => {
        formik.resetForm({
            values: initialFieldValues,
        });
    }
    return (
        <div className="insidefrontcontainer">
            <Card
                title={viewModeList == "newNote" ? "Add Proforma Note List" : "Update Proforma Note List"}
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

                        <Row >
                            <Controls.Input
                                variant="outlined"
                                label="Note"
                                multiline
                                {...formik.getFieldProps("note")}
                                error={
                                    formik.touched.note &&
                                        formik.errors.note
                                        ? formik.errors.note
                                        : ""
                                }
                            ></Controls.Input>

                        </Row>


                        <Grid item xs={6} className="buttonholderform">

                            {viewModeList === "newNote" && (
                                <>
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        type="submit"
                                        className={classes.smMargin}
                                    >
                                        Submit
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
                            )}
                            {viewModeList === "editNote" && (
                                <>
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        type="submit"
                                        className={classes.smMargin}
                                    >
                                        Update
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
                            )}
                        </Grid>
                    </Form>
                </Grid>
            </Card>
            <Notification notify={notify} setNotify={setNotify} />
        </div>
    );
};

const mapStateToProps = (state: any) => ({
    performanotestate: state.PERFORMA_REDUCER.performanotestate,
});

const mapActionsToProps = {
    addNotesList: actionCreators.createPerformaNotes,
    updatePerformaNotes: actionCreators.updatePerformaNotes,
};

export default connect(mapStateToProps, mapActionsToProps)(AddNotesList as any);
