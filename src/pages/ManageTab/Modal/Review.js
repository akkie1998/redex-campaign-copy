import React from "react";
import Fade from "@material-ui/core/Fade";
import Modal from "@material-ui/core/Modal";
import Backdrop from "@material-ui/core/Backdrop";
import Grid from "@material-ui/core/Grid";

import { makeStyles } from "@material-ui/core/styles";
import CancelIcon from "@material-ui/icons/Cancel";
import reveiw_img from "../../../assest/images/reveiw_img.svg";
import star_img from "../../../assest/images/star_img.svg";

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
  reviewPaper: {
    background: "#fff",
    borderRadius: "12px",
    boxShadow: theme.shadows[5],
    paddingTop: theme.spacing(2),
    overflowY: "auto",
    padding: "0px !important",
    maxWidth: "500px",
    height: "calc(100% - 40px)",
  },
}));

const Review = (props) => {
  console.log("props-----", props);
  const classes = useStyles();
  const closeModal = (data) => props.sendData(data);

  return (
    <React.Fragment>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        className={classes.modal}
        open={props.open}
        onClose={closeModal}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <div>
          <Fade in={props.open}>
            <Grid container className={classes.reviewPaper}>
              <div style={{ height: "100%", width: "100%", overflow: "auto" }}>
                <div className="">
                  <div className="modal-header light-blue-bg border-bottom py-4">
                    <h3 class="mb-0 font-15 text-dark-grey">
                      What’s your Review
                    </h3>
                    <span
                      className="pointer"
                      onClick={() => closeModal()}
                    >
                      <CancelIcon />
                    </span>
                  </div>

                  <div className="modal-body upsell-modal-body p-4">
                    <div className="d-flex justify-content-center  p-0">
                      <img src={reveiw_img} alt="" />
                    </div>
                    <div className="modal-product-detail">
                      <div className="title pt-4">Rate Item</div>
                      <div className="desciption my-3">
                        <img src={star_img} />
                      </div>
                      <div className="title pt-4">How was Food</div>
                      <div className="modal-feedback-section m-0">
                        <div
                          className="btn-group"
                          role="group"
                          aria-label="Basic checkbox toggle button group"
                        >
                          <input
                            type="checkbox"
                            className="btn-check"
                            id="Taste"
                            autocomplete="off"
                          />
                          <label
                            className="btn btn-outline-primary"
                            for="Taste"
                          >
                            Taste
                          </label>
                          <input
                            type="checkbox"
                            className="btn-check"
                            id="Seafood"
                            autocomplete="off"
                          />
                          <label
                            className="btn btn-outline-primary"
                            for="Seafood"
                          >
                            Seafood
                          </label>
                          <input
                            type="checkbox"
                            className="btn-check"
                            id="Time"
                            autocomplete="off"
                          />
                          <label className="btn btn-outline-primary" for="Time">
                            Time
                          </label>
                          <input
                            type="checkbox"
                            className="btn-check"
                            id="Instructions"
                            autocomplete="off"
                          />
                          <label
                            className="btn btn-outline-primary"
                            for="Instructions"
                          >
                            Followed Instructions
                          </label>
                          <input
                            type="checkbox"
                            className="btn-check"
                            id="Service"
                            autocomplete="off"
                          />
                          <label
                            className="btn btn-outline-primary"
                            for="Service"
                          >
                            Service
                          </label>
                          <input
                            type="checkbox"
                            className="btn-check"
                            id="Drinks"
                            autocomplete="off"
                          />
                          <label
                            className="btn btn-outline-primary"
                            for="Drinks"
                          >
                            Drinks
                          </label>
                          <input
                            type="checkbox"
                            className="btn-check"
                            id="Salad"
                            autocomplete="off"
                          />
                          <label
                            className="btn btn-outline-primary"
                            for="Salad"
                          >
                            Salad
                          </label>
                        </div>
                      </div>
                      <div className="title pt-4">Review Item</div>
                      <div className="desciption my-3">
                        <textarea
                          className="form-control"
                          placeholder="Type your Review"
                          rows="4"
                        ></textarea>
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer p-none border-0 p-4">
                    <div className="product-detail-bottom w-100 border-0">
                      <button
                        className="addcart w-100"
                        data-bs-toggle="modal"
                        data-bs-target="#offerModal"
                      >
                        Submit Review
                      </button>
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

export default Review;
