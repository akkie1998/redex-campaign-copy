import React, { useState } from "react";
import "./OrderDetail.scss";
import { useHistory, useLocation } from "react-router-dom";
import MenuIcon from "@material-ui/icons/Menu";
import Headers from "../../components/layout/Header";
import order_item_img from "../../assest/images/order_item_img.svg";
import axios from "axios";
import { REACT_APP_API_URL } from "../../config";
import Loader from "../../Common/Components/Loader";
import moment from "moment";

const OrderDetail = () => {
  const history = useHistory();
  let [loading, setLoading] = React.useState(false);
  const [orderDetailsData, setOrderDetailData] = React.useState([]);
  const location = useLocation();
  const { pathname } = location;
  const splitLocation = pathname.split("order-detail/");
  const [totalPrice, setTotalPrice] = React.useState(0);

  React.useEffect(() => {
    const [params, id] = splitLocation;
    console.log("id--------", id);
    console.log("params--------", params);
    getOrderDetail(id);
  }, []);

  const getOrderDetail = async (id) => {
    setLoading(true);
    axios
      .get(`${REACT_APP_API_URL}/api/v1/frontend/order/${id}`)
      .then((res) => {
        console.log("--resposne-------", res);
        setOrderDetailData(res.data);
        if (res.data) totalItemPrice(res.data);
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

  const totalItemPrice = (data) => {
    console.log("data-----", data);
    let totalPrice;
    totalPrice = data.items.reduce(function (result, item) {
      console.log("item----", item);
      return result + parseFloat(item.item.sub_total);
    }, 0);

    console.log("total----", totalPrice);
    setTotalPrice(totalPrice);
  };

  return (
    <React.Fragment>
      <Loader loading={loading} />
      <Headers title={"Order Details"} />
      <div className="account-container container order-receipt-container">
        <div>
          <MenuIcon />
        </div>
        <div className="logo ps-4">Order Details</div>
      </div>

      <div id="middle" className="h-100">
        <div className="home-middle pt-3 h-100">
          <div className="container h-100">
            <div className="order-wrapper border-0 h-100 px-4">
              <div className="d-flex justify-content-between">
                <div className="calender px-0 d-flex">
                  <div>
                    <div className="calender-date">{moment(orderDetailsData?.created_at).format("DD")}</div>
                    <div className="calender-day">{moment(orderDetailsData?.created_at).format("MMM")}</div>
                  </div>
                  <div className="ps-5">
                    <div className="in-progress">In Progress</div>
                    <div className="store-dine-in mt-3">
                      {orderDetailsData?.type}
                    </div>
                    <div className="price">${totalPrice}</div>
                  </div>
                </div>
              </div>
              <div className="more-details h-100">
                <div className="head">More Details:</div>
                <div className="d-flex my-3">
                  <div className="heading">Date Ordered:</div>
                  <div className="description ">
                    {moment(orderDetailsData?.created_at).format("hh:mm:ss A")}
                  </div>
                </div>
                <div className="d-flex my-3">
                  <div className="heading">Time Ordered:</div>
                  <div className="description ">
                    {moment(orderDetailsData?.created_at).format(
                      "Do MMMM, YYYY"
                    )}
                  </div>
                </div>
                <div className="d-flex my-3">
                  <div className="heading">Order Type:</div>{" "}
                  <div className="store-dine-in ">{orderDetailsData?.type}</div>
                </div>

                <div className="mt-5 head mb-3">Items included in order:</div>
                <div className="order-detail-height">
                  {orderDetailsData?.items &&
                    orderDetailsData?.items.length > 0 &&
                    orderDetailsData?.items.map((item) => (
                      <div className="mt-3 d-flex align-items-center item-wrapper">
                        <div className="d-flex">
                          <div>
                            <img
                              alt="item image"
                              style={{ width: "40px" }}
                              src={item?.item?.images[0]}
                            />
                          </div>
                          <div className="ps-3">
                            <div className="head">{item?.item_name}</div>
                            <div className="des">
                              {item?.item?.description || "--"}
                            </div>
                          </div>
                        </div>
                        <div className="price ms-auto">
                          ${item?.item?.price}
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              <div className="d-flex mt-5 order-btn btn-padding justify-content-end">
                <div className="menu-delete w-100 border-0 me-3">
                  <span>
                    <span className="ps-2 add-discount">Print Invoice</span>
                  </span>
                </div>
                <div className="create-product w-100 me-3">
                  <span>
                    <span className="ps-2 add-discount">Reorder</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default OrderDetail;
