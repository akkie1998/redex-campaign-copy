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
import CancelIcon from "@material-ui/icons/Cancel";
import upsell_food_img from "../../../assest/images/upsell_food_img.svg";

const useStyles = makeStyles((theme) => ({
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
    height: "calc(100% - 40px)",
    overflowY: "hidden",
    paddingTop: "20px",
    width: "500px",
    padding: "0 !important",
  },
}));

const UpsellDetails = (props) => {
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
        <Fade in={props?.open}>
          <Grid container className={classes.paper}>
            <div style={{ height: "100%", width: "100%", overflow: "auto" }}>
              <div className="p-3">
                <div className="modal-header light-blue-bg border-bottom">
                  <h3 class="mb-0 font-15 text-dark-grey">Upsell Details</h3>
                  <span
                    className="pointer"
                    onClick={() => handleModifierSetModal()}
                  >
                    <CancelIcon />
                  </span>
                </div>

                <div className="modal-body upsell-modal-body">
                  <div className="modal-product p-0">
                    <img src={upsell_food_img} alt="" />
                  </div>
                  <div className="modal-product-detail">
                    <div className="title pt-4">
                      Large Moonlight Magic Adult Capri
                    </div>
                    <div className="desciption my-3">
                      Include a short, benefit-driven description of what your
                      product does and how it can improve your customer’s life.
                    </div>
                    <div className="upsell-details py-4">
                      <div className="d-flex justify-content-between">
                        <div>
                          <div className="choose-serving">
                            Choose Your Serving
                          </div>
                          <div className="select-one">Select One</div>
                        </div>
                        <div className="required">Required</div>
                      </div>
                      <div className="d-flex upsell-product justify-content-between">
                        <div className="d-flex align-items-center">
                          <input
                            type="radio"
                            name="option"
                            id="add-Lemon"
                            autoComplete="off"
                            readOnly
                          />
                          <span className="circle"></span>
                          <span className="name ps-3">Spicy </span>
                        </div>

                        <div className="product-price text-right">
                          <strong>Free</strong>
                        </div>
                      </div>
                      <div className="d-flex upsell-product justify-content-between">
                        <div className="d-flex align-items-center">
                          <input
                            type="radio"
                            name="option"
                            id="add-Lemon"
                            autoComplete="off"
                            readOnly
                          />

                          <span className="circle"></span>

                          <span className="name ps-3">Original </span>
                        </div>

                        <div className="product-price text-right">
                          <strong>Free</strong>
                        </div>
                      </div>
                    </div>
                    <div className="upsell-details py-4">
                      <div className="d-flex justify-content-between">
                        <div>
                          <div className="choose-serving">
                            Choose Your Serving
                          </div>
                          <div className="select-one">Select One</div>
                        </div>
                        <div className="required">Optional</div>
                      </div>
                      <div className="d-flex upsell-product justify-content-between">
                        <div className="d-flex align-items-center">
                          <input
                            type="radio"
                            name="option"
                            id="add-Lemon"
                            autoComplete="off"
                            readOnly
                          />
                          <span className="circle"></span>
                          <span className="name ps-3">Spicy </span>
                        </div>

                        <div className="product-price text-right">
                          <strong>Free</strong>
                        </div>
                      </div>
                      <div className="d-flex upsell-product justify-content-between">
                        <div className="d-flex align-items-center">
                          <input
                            type="radio"
                            name="option"
                            id="add-Lemon"
                            autoComplete="off"
                            readOnly
                          />

                          <span className="circle"></span>

                          <span className="name ps-3">Original </span>
                        </div>

                        <div className="product-price text-right">
                          <strong>Free</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer p-none">
                  <div className="product-detail-bottom">
                    <div className="product-detail-qty-box text-left">
                      <div className="t-price-head">Total Price:</div>
                      <div className="t-price">$12</div>
                    </div>
                    <button
                      className="addcart"
                      data-bs-toggle="modal"
                      data-bs-target="#offerModal"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Grid>
        </Fade>
      </Modal>
    </React.Fragment>
  );
};

export default UpsellDetails;
