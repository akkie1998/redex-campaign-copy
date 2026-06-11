import React from "react";
import "./OrderReceipt.scss";
import od1 from "../../../../assest/images/od1.svg";
import od2 from "../../../../assest/images/od2.svg";
import od3 from "../../../../assest/images/od3.svg";
import od4 from "../../../../assest/images/od4.svg";
import od5 from "../../../../assest/images/od5.svg";
import Grid from "@material-ui/core/Grid";

const OrderHistory = () => {
  return (
    <React.Fragment>
      <div id="middle">
        <div className="home-middle pt-3">
          <div className="container">
            <div className="order-wrapper">
              <div className="d-flex justify-content-between">
                <div className="calender d-flex">
                  <div>
                    <div className="calender-date">24</div>
                    <div className="calender-day">October</div>
                  </div>
                  <div className="ps-4">
                    <div className="store-dine-in">In-Store Dine In</div>
                    <div className="price">$240.00</div>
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
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od1} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od2} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od3} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od4} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od5} alt="" />
                      </div>
                    </Grid>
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
            <div className="order-wrapper mt-3">
              <div className="d-flex justify-content-between">
                <div className="calender d-flex">
                  <div>
                    <div className="calender-date">24</div>
                    <div className="calender-day">October</div>
                  </div>
                  <div className="ps-4">
                    <div className="store-dine-in">In-Store Dine In</div>
                    <div className="price">$240.00</div>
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
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od1} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od2} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od3} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od4} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od5} alt="" />
                      </div>
                    </Grid>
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
            <div className="order-wrapper mt-3">
              <div className="d-flex justify-content-between">
                <div className="calender d-flex">
                  <div>
                    <div className="calender-date">24</div>
                    <div className="calender-day">October</div>
                  </div>
                  <div className="ps-4">
                    <div className="store-dine-in">In-Store Dine In</div>
                    <div className="price">$240.00</div>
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
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od1} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od2} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od3} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od4} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od5} alt="" />
                      </div>
                    </Grid>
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
            <div className="order-wrapper mt-3">
              <div className="d-flex justify-content-between">
                <div className="calender d-flex">
                  <div>
                    <div className="calender-date">24</div>
                    <div className="calender-day">October</div>
                  </div>
                  <div className="ps-4">
                    <div className="store-dine-in">In-Store Dine In</div>
                    <div className="price">$240.00</div>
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
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od1} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od2} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od3} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od4} alt="" />
                      </div>
                    </Grid>
                    <Grid item lg={2} xs={6}>
                      <div>
                        <img src={od5} alt="" />
                      </div>
                    </Grid>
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
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default OrderHistory;
