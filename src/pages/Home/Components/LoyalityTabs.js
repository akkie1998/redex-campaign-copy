import React, { useState, useEffect } from "react";
import HomeTab from "./HomeTab";
import profile_pic from "../../../assest/images/profile_pic.svg";
import dummyimage from "../../../assest/images/dummyimage.svg";
import { useHistory } from "react-router-dom";
import Loyality from "../Tabs/Loyality/Loyality";
import Rewards from "../Tabs/Reward/Rewards";
import OrderHistory from "../Tabs/OrderHistory/OrderHistory";
import Offer from "../Tabs/Offer/Offer";
import { useDispatch, useSelector } from "react-redux";
import { API } from "../../utils/constants/APIConstants";
import { loyalityActions } from "../../../store/Loyality-slice";

const LoyalityTabs = () => {
  const dispatch = useDispatch();
  const { orderHistoryData } = useSelector((state) => state.loyality);
  const [loyalityTabs] = useState([
    "Join Loyality",
    "Reward",
    "Order History",
    "Offer",
  ]);
  const [tabValue, setTabValue] = useState(0);
  const history = useHistory();

  useEffect(() => {
    // console.log("orderHistoryData----->>>", orderHistoryData);
    return () => {};
  }, [orderHistoryData]);

  const indexHandler = (index) => {
    console.log("index---", index);
    setTabValue(index);
    loadDataByTabIndex(index);
  };

  const loadDataByTabIndex = (index) => {
    switch (index) {
      case 0:
        callAPI(API.ORDER_HISTORY);
        break;
      default:
        break;
    }
  };

  const callAPI = (method) => {
    console.log("method--", method);
    console.log("loyalityActions--", loyalityActions);
    // dispatch(fetchData({method,}))
    dispatch(loyalityActions.fetchData({ method }));
  };

  const getJSX = () => {
    switch (tabValue) {
      case 0:
        return <Loyality comingScreenJSX = {getComingScreenJSX} />;
      case 1:
        return <Rewards comingScreenJSX = {getComingScreenJSX} />;
      case 2:
        // return <Rewards />;
        return <OrderHistory />;
      case 3:
        return <Offer comingScreenJSX = {getComingScreenJSX} />;
    }
  };

  const getComingScreenJSX = () => {
    return (
      <div className="comming-soon-wrapper mt-5">
        <div>
          <img src={dummyimage} />
        </div>
        <div className="heading pt-5">Loyalty is Coming Soon…</div>
        <div className="description pt-3">
          Loyalty is Coming Soon having many more perks and benefits with it. So
          Stay tuned for the Loyalty Feature.
        </div>
      </div>
    );
  };

  return (
    <React.Fragment>
      <div className="container loyality-container h-100">
        <div className="loyality-header d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center">
            <div>
              <img src={profile_pic} />
            </div>
            <div className="profile-name ps-3">Welcome Ely</div>
          </div>

          <div
            className="edit-profile pointer"
            onClick={() => history.push("/my-account")}
          >
            Edit Profile
          </div>
        </div>
        <div className="loyality-tab">
          <HomeTab
            tabValue={tabValue}
            tabNames={loyalityTabs}
            setTabValue={indexHandler}
            showMenuIcon={false}
          />
        </div>
        <div className="loyality-container-height">{getJSX()}</div>
      </div>
    </React.Fragment>
  );
};

export default LoyalityTabs;
