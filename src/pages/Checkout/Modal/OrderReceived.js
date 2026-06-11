import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Fade from "@material-ui/core/Fade";
import Modal from "@material-ui/core/Modal";
import Backdrop from "@material-ui/core/Backdrop";
import Grid from "@material-ui/core/Grid";
import green_tick from "../../../assest/images/green_tick.svg";
import { ToastContainer, toast } from "react-toastify";
import { REACT_APP_API_URL } from "../../../config";
import { useHistory } from "react-router-dom";
import axios from "axios";


const useStyles = makeStyles((theme) => ({
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: "#fff",
  },
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: "#fff",
  },
  modal: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "scroll",
  },
  paper: {
    background: "#fff",
    borderRadius: "12px",
    boxShadow: theme.shadows[5],
    paddingTop: theme.spacing(2),
    overflowY: "auto",
    padding: "20px !important",
    width: "400px",
  },
}));

const OrderReceived = (props) => {
  const history = useHistory();
  const classes = useStyles();
  const handleModifierSetModal = (data) => props.sendData(data);
  const [sumbitError, submitErrorRequest] = React.useState(false);
  const shopId = localStorage.getItem("shopId");

  return (
    <React.Fragment>
      <ToastContainer />
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        className={classes.modal}
        open={props?.open}
        onClose={handleModifierSetModal}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <div>
          <Fade in={props?.open}>
            <Grid container className={classes.paper}>
              <div style={{ height: "100%", width: "100%" }}>
                <div style={{ height: "calc(100% - 90px)" }} className="p-1 order-received-wrapper">
                  <div className="d-flex align-items-center  justify-content-between ">
                    <div className="text-center">
                      <div>
                        <img src={green_tick} />
                      </div>

                      {/* <div className='d-flex align-items-center  justify-content-between mt-1 p-3 pt-0'> */}
                      <div className="mt-3">
                        <span className="modifier-group border-0">
                          Order Received
                        </span>
                      </div>
                      <div className="delete-description mt-3">
                        We have received your order Successfully. See your Order
                        Status
                      </div>
                    </div>
                    {/* </div> */}
                  </div>

                  <div className="d-flex mt-3">
                    <div className="menu-delete w-100 me-3" onClick={() => history.push("/home")}>
                      <span onClick={() => handleModifierSetModal(false)} >
                        <span className="ps-2 add-discount">Back to Home</span>
                      </span>
                    </div>
                    <div
                      className="create-product w-100 me-3"
                      onClick={() => handleModifierSetModal(true)}
                    >
                      <span onClick={() => history.push("/order-summary")}>
                        <span className="ps-2 add-discount">Check Status</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
          </Fade>
        </div>
      </Modal>
    </React.Fragment>
  );
};

export default OrderReceived;
