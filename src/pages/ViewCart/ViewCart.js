import React, { useState, useEffect } from "react";
import "./ViewCart.scss";
import checkout_product_1 from "../../assest/images/checkout-product-1.jpg";

import { makeStyles } from "@material-ui/core/styles";
import { useHistory } from "react-router-dom";
import AddIcon from "@material-ui/icons/Add";
import RemoveIcon from "@material-ui/icons/Remove";
import LocalOfferIcon from "@material-ui/icons/LocalOffer";
import ArrowForwardIosIcon from "@material-ui/icons/ArrowForwardIos";
import Grid from "@material-ui/core/Grid";
import Headers from "../../components/layout/Header";
import { useSelector, useDispatch } from "react-redux";
import { cartActions } from "../../store/cart-slice";
import Backdrop from "@material-ui/core/Backdrop";
import CircularProgress from "@material-ui/core/CircularProgress";
import axios from "axios";
import { REACT_APP_API_URL } from "../../config";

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

const ViewCart = (props) => {
  const classNamees = useStyles();
  const dispatch = useDispatch();
  const [totalPrice, setTotalPrice] = React.useState(0);
  let [loading, setLoading] = React.useState(false);
  const cartItems = useSelector((state) => state.cart.items);
  console.log("cartItems-----", cartItems);
  const history = useHistory();
  useEffect(() => {
    const totalPrice = cartItems.reduce(function (result, item) {
      return result + parseFloat(item.sub_total);
    }, 0);

    console.log("total----", totalPrice);
    setTotalPrice(totalPrice);
    console.log("cartItems-----", cartItems);
  }, [cartItems]);

  const removeItemHandler = (item) => {
    dispatch(cartActions.removeItemToCart(item.id));
  };

  const addItemHandler = (item) => {
    dispatch(
      cartActions.addItemToCart({
        id: item.id,
        price: item.price,
        title: item.title,
      })
    );
  };

  const validateCart = () => {
    setLoading(true);
    const payload = {
      items: cartItems,
    };
    axios
      .post(`${REACT_APP_API_URL}/api/v1/frontend/cart/validate`, payload)
      .then((res) => {
        console.log("--resposne-------", res);
        if (res) {
          const updatedData = {
            discounts: res.data.discounts,
            final_total: res.data.final_total,
            tax: res.data.tax,
          };

          dispatch(cartActions.updateTaxAndFinalPrice(updatedData));
        }
        // setProductDetailData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("err---", err);
        setLoading(false);

        // console.log("catch errror-----------");
        // if (err.response.status === 401 || err.response.status === 500) {
        //   localStorage.clear();
        // }
      });
  };

  return (
    <React.Fragment>
      <Backdrop className={classNamees.backdrop} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>
      <Headers title={"Dine-in"} />
      <div id="middle" className="view-cart-wrapper">
        <div className="container">
          <div className="d-flex justify-content-between table-top ">
            <div className="head">Table Number</div>
            <div className="table-number">
              <b>Table</b>&nbsp;12
            </div>
          </div>
        </div>
        <div className="checkout-product-section">
          <div className="container">
            <div className="checkout-product-row">
              <ul>
                {cartItems.length > 0 &&
                  cartItems.map((item) => (
                    <li key={item.id}>
                      <div className="product-image">
                        <img src={checkout_product_1} alt="" />
                      </div>
                      <div className="caption">{item?.title}</div>
                      <div className="qty">${item?.price.toFixed(2)}</div>
                      <div className="price">
                        <div className="d-flex">
                          <span
                            className="remove pointer"
                            onClick={() => removeItemHandler(item)}
                          >
                            <RemoveIcon />
                          </span>
                          <span className="px-4">{item?.quantity}</span>
                          <span
                            className="remove pointer"
                            onClick={() => addItemHandler(item)}
                          >
                            <AddIcon />
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="container">
              <div
                className="add-items float-end"
                onClick={() => history.push("/home")}
              >
                + Add items
              </div>
            </div>

            <div className="container">
              <div className="d-flex justify-content-between voucher">
                <div>
                  <LocalOfferIcon />
                  <span className="voucher-name ps-4">
                    Add voucher or discount code
                  </span>
                </div>
                <div>
                  <ArrowForwardIosIcon />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="payment-section">
          <div className="container">
            <div className="payment-container py-4 px-2">
              <div className="total d-flex justify-content-between">
                <strong>Subtotal </strong>${totalPrice.toFixed(2)}
              </div>
              <div className="total d-flex justify-content-between">
                <strong>Venue Service Fee </strong>$0.00
              </div>
              <div className="total d-flex justify-content-between">
                <strong>Total </strong>${totalPrice.toFixed(2)}
              </div>
            </div>
            <div className="btn-row">
              <button
                className="btn-red w-full"
                data-bs-toggle="offcanvas"
                data-bs-target="#selectMenu"
                aria-controls="offcanvasBottom"
                onClick={() => validateCart()}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        className="offcanvas offcanvas-bottom container menu-drawer-wrapper"
        tabIndex="-1"
        style={{ height: "auto", width: "100%" }}
        id="selectMenu"
        aria-labelledby="offcanvasBottomLabel"
      >
        <div className="container">
          <div className="header-wrapper text-center mb-3">
            <div className="name uppercase">Say thanks with a tip ❤️</div>
          </div>

          <div className="happy-hours-items">
            <Grid item lg={12}>
              <Grid
                item
                container
                lg={12}
                spacing={2}
                className="grid-container"
              >
                <Grid item lg={12} xs={6}>
                  <div className="tip-wrapper">
                    <div className="text-center">
                      <div className="tip-percentage">5%</div>
                      <div className="tip-price">$0.35</div>
                    </div>
                  </div>
                </Grid>
                <Grid item lg={12} xs={6}>
                  <div className="tip-wrapper">
                    <div className="text-center">
                      <div className="tip-percentage">5%</div>
                      <div className="tip-price">$0.35</div>
                    </div>
                  </div>
                </Grid>
                <Grid item lg={12} xs={6}>
                  <div className="tip-wrapper selected-tip">
                    <div className="text-center">
                      <div className="tip-percentage">15%</div>
                      <div className="tip-price">$1.35</div>
                    </div>
                  </div>
                </Grid>
                <Grid item lg={12} xs={6}>
                  <div className="tip-wrapper">
                    <div className="text-center">
                      <div className="tip-percentage">15%</div>
                      <div className="tip-price">$1.35</div>
                    </div>
                  </div>
                </Grid>
                <Grid item lg={12} xs={6}>
                  <div className="tip-wrapper">
                    <div className="text-center">
                      <div className="tip-percentage">5%</div>
                      <div className="tip-price">$0.35</div>
                    </div>
                  </div>
                </Grid>
              </Grid>
            </Grid>
          </div>

          <a
            className="btn-gray-border w-full my-4"
            onClick={() => history.push("checkout")}
          >
            Maybe next time
          </a>
          <div className="btn-row">
            <button
              onClick={() => history.push("checkout")}
              // onClick={() => validateCart()}
              className="btn-red w-full"
              data-bs-toggle="offcanvas"
              data-bs-target="#selectMenu"
              aria-controls="offcanvasBottom"
            >
              Add tip and pay
            </button>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default ViewCart;
