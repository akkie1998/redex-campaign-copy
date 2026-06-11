import React, { useState, useEffect } from "react";
import "./OrderReceipt.scss";
import Grid from "@material-ui/core/Grid";
import Headers from "../../components/layout/Header";
import MenuIcon from "@material-ui/icons/Menu";
import { useHistory } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loyalityActions } from "../../store/Loyality-slice";
import { API } from "../utils/constants/APIConstants";
import Loader from "../../Common/Components/Loader";
import moment from "moment";

const OrderReceipt = () => {
  const pageHistory = useHistory();
  const dispatch = useDispatch();
  let [loading, setLoading] = React.useState(true);
  let [historyData, setOrderHistoryData] = React.useState([]);
  const { orderHistoryData } = useSelector((state) => state.loyality);
  const [totalPrice, setTotalPrice] = React.useState(0);

  useEffect(() => {
    console.log("orderHistoryData----->>>");
    callAPI(API.ORDER_HISTORY);
    return () => {};
  }, []);

  const callAPI = (method) => {
    console.log("method--", method);
    console.log("loyalityActions--", loyalityActions);
    dispatch(loyalityActions.fetchData({ method }));
  };

  useEffect(() => {
    console.log("orderHistoryData----->>>", orderHistoryData);
    const { data, loading } = orderHistoryData;
    console.log("data----", data);
    setOrderHistoryData(data);
    if (data) totalItemPrice(data);
    setLoading(loading);
    return () => {};
  }, [orderHistoryData]);

  const totalItemPrice = (data) => {
    let totalPrice;
    data.map((itemData) => {
      totalPrice = itemData.items.reduce(function (result, item) {
        console.log("item----", item);
        return result + parseFloat(item.item.sub_total);
      }, 0);
    });

    console.log("total----", totalPrice);
    setTotalPrice(totalPrice);
  };

  return (
    <React.Fragment>
      <Loader loading={loading} />
      <Headers title={"Your orders & receipts"} />
      <div className="account-container container order-receipt-container">
        <div>
          <MenuIcon />
        </div>
        <div className="logo ps-4">Your orders & receipts</div>
      </div>
      <div id="middle" className="h-100">
        <div className="home-middle pt-3 h-100">
          <div className="container order-receipt-height">
            {historyData &&
              historyData.length > 0 &&
              historyData.map((history, i) => (
                <div className="order-wrapper" key={i}>
                  <div className="d-flex justify-content-between">
                    <div className="calender d-flex">
                      <div>
                        <div className="calender-date">
                          {moment(history?.created_at).format("DD")}
                        </div>
                        <div className="calender-day">
                          {moment(history?.created_at).format("MMM")}
                        </div>
                      </div>
                      <div className="ps-4">
                        <div
                          className="store-dine-in pointer"
                          onClick={() =>
                            pageHistory.push(
                              `/order-detail/${history.order_number}`
                            )
                          }
                        >
                          {history?.type}
                        </div>
                        <div className="price">${totalPrice}</div>
                        <div className="item-included">
                          Items included in order:
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 in-progress">In Progress</div>
                  </div>
                  <div className="calender d-flex">
                    <Grid item lg={12}>
                      <Grid
                        item
                        container
                        lg={12}
                        spacing={2}
                        className="grid-container d-flex flex-nowrap"
                      >
                        {history?.items.map((item, index) => (
                          <Grid item lg={2} xs={6} key={index}>
                            <div>
                              <img
                                style={{ width: "42px" }}
                                src={item.item.images[0]}
                                alt=""
                              />
                            </div>
                          </Grid>
                        ))}
                      </Grid>
                    </Grid>
                  </div>

                  <div className="d-flex mt-3 order-btn justify-content-end">
                    <div className="menu-delete border-0 me-3">
                      <span>
                        <span className="ps-2 add-discount">Print Invoice</span>
                      </span>
                    </div>
                    <div className="create-product me-3">
                      <span>
                        <span className="ps-2 add-discount">Repeat Order</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default OrderReceipt;
