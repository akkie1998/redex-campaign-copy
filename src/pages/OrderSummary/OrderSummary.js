import React, { useState } from "react";
import "./OrderSummary.scss";
import order_status from "../../assest/images/order_status.svg";
import order_received from "../../assest/images/order_received.svg";
import at_your_table from "../../assest/images/at_your_table.svg";
import staging_food from "../../assest/images/staging_food.svg";
import coocking_food from "../../assest/images/coocking_food.svg";
import drop_up from "../../assest/images/drop_up.svg";
import { useHistory } from "react-router-dom";
import { makeStyles } from "@material-ui/core/styles";
import Backdrop from "@material-ui/core/Backdrop";
import CircularProgress from "@material-ui/core/CircularProgress";
import Headers from "../../components/layout/Header";

const useStyles = makeStyles((theme) => ({
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: "#fff",
  },
}));

const OrderSummary = () => {
  const classes = useStyles();
  let [loading, setLoading] = React.useState(false);
  const history = useHistory();
  return (
    <React.Fragment>
      <Backdrop className={classes.backdrop} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>
      <Headers title={"Your Order Status"} />
      <div id="middle">
        <div className="featured-section pt-0">
          <div className="container">
            <div className="banner-container-login">
              <img src={order_status} alt="" />
            </div>
            <div className="order-status-wrapper">
              <div className="order-status">Your Order is in Process</div>
              <div className="order-status-des">
                Hold Tight! We are preparing delicious food for you and will be
                on it way soon.
              </div>
            </div>
            <div className="mt-5 status-heading">Order Status:</div>

            <div className="timeline">
              <div className="outer">
                <div className="card">
                  <div className="info d-flex title">
                    <span>
                      <img src={order_received} />
                    </span>
                    <span className="order-status">Order Received</span>
                  </div>
                </div>
                <div className="card">
                  <div className="info d-flex title">
                    <span>
                      <img src={coocking_food} />
                    </span>
                    <span className="order-status">Cooking Food</span>
                  </div>
                </div>
                <div className="card">
                  <div className="info d-flex title">
                    <span>
                      <img src={staging_food} />
                    </span>
                    <span className="order-status">Staging Food</span>
                  </div>
                </div>
                <div className="card">
                  <div className="info d-flex title">
                    <span>
                      <img src={at_your_table} />
                    </span>
                    <span className="order-status">At your Table</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container view-cart-wrapper-home">
          <div className="btn-row btn-wrap-order-status  container">
            <div
              className="d-flex justify-content-center pointer"
              data-bs-toggle="offcanvas"
              data-bs-target="#selectMenu"
            >
              <img src={drop_up} />
            </div>
            <div className="order-summary mt-4">Order Summary</div>
          </div>
        </div>
      </div>

      <div
        className="offcanvas offcanvas-bottom container order-drawer-wrapper"
        tabIndex="-1"
        style={{ height: "auto", width: "100%" }}
        id="selectMenu"
        aria-labelledby="offcanvasBottomLabel"
      >
        <div className="container">
          <div className="header-wrapper d-flex ">
            <div className="w-100">
              <div
                className="d-flex justify-content-center pointer w-100"
                data-bs-toggle="offcanvas"
                data-bs-target="#selectMenu"
              >
                <img src={drop_up} />
              </div>
              <div className="order-summary mt-3">Order Summary</div>
            </div>
          </div>
          <div className="py-4 d-flex justify-content-between">
            <div className="fnt-16 menu-item-name">Total Items </div>
            <div className="number">4</div>
          </div>
          <div className="py-4 d-flex justify-content-between">
            <div className="fnt-16 menu-item-name">Items Price </div>
            <div className="number">$85.50</div>
          </div>
          <div className="py-4 d-flex justify-content-between">
            <div className="fnt-16 menu-item-name">Tax </div>
            <div className="number">$11.00</div>
          </div>
          <div className="py-4 d-flex justify-content-between">
            <div className="fnt-16 menu-item-name">VAT </div>
            <div className="number">$4.50</div>
          </div>
          <div className="py-4 d-flex justify-content-between">
            <div className="fnt-16 menu-item-name">Service Charges </div>
            <div className="number">Service Charges</div>
          </div>
          <div className="py-4 d-flex justify-content-between">
            <div className="fnt-16 menu-item-name">Subtotal </div>
            <div className="number">$115.75</div>
          </div>

          <div className="py-4 d-flex justify-content-between">
            <div className="fnt-16 menu-item-name">Total Order Amount: </div>
            <div className="total-amount">$250.75</div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default OrderSummary;
