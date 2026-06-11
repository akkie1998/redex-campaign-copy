import React, { useState } from "react";
import loyality_pizza_img from "../../../../assest/images/loyality_pizza_img.svg";
import { useHistory } from "react-router-dom";
import loyality_bonus from "../../../../assest/images/loyality_bonus.svg";
import gift_point from "../../../../assest/images/gift_point.svg";
import master from "../../../../assest/images/master.svg";
import newbie from "../../../../assest/images/newbie.svg";
import HorizontalLinearStepper from "../../Components/HorizontalLinearStepper";

const Rewards = ({ comingScreenJSX }) => {
  const history = useHistory();
  const listItemData = [
    {
      heading: "Cheese Poppers",
      subHeading: "$28.00",
      icon: loyality_pizza_img,
    },
    {
      heading: "Vegetable Gold Coins",
      subHeading: "$63.00",
      icon: loyality_pizza_img,
    },
    {
      heading: "Nacho Chips",
      subHeading: "$19.00",
      icon: loyality_pizza_img,
    },
  ];
  const recentActivity = [
    {
      heading: "You earned 56 points",
      subHeading: "You can Claim $45.00 at Clawdaddy’s NYC",
      icon: loyality_pizza_img,
    },
    {
      heading: "You earned 100 points",
      subHeading: "You can Claim $45.00 at Clawdaddy’s NYC",
      icon: loyality_pizza_img,
    },
    {
      heading: "You earned 22 points",
      subHeading: "You can Claim $45.00 at Clawdaddy’s NYC",
      icon: loyality_pizza_img,
    },
  ];
  const achievements = [
    {
      heading: "Newbie",
      subHeading: "",
      icon: master,
    },
    {
      heading: "Master",
      subHeading: "",
      icon: newbie,
    },
    {
      heading: "Master",
      subHeading: "",
      icon: newbie,
    },
  ];
  return (
    <React.Fragment>
      <div className="container loyality-container h-100">
        {comingScreenJSX()}
        {/* <div className="loyality-container-height">
          <div className="loyality-member-container">
            <div className="text-center">
              <img src={loyality_bonus} />
              <div className="non-loyality-member pt-4 text-uppercase">
                Loyalty Bonus
              </div>
              <div className="loyality-points mt-4">
                <span className="points">1240</span>
                <span className="text ps-3">Points</span>
              </div>
            </div>
          </div>
          <div className="loyality-benifits-container mt-4">
            <div className="d-flex align-items-center justify-content-between">
              <div className="profile-name ps-3">Elyakim Samuel</div>
              <div>XXXX 2345</div>
            </div>
            <HorizontalLinearStepper />
            {listItemData.length > 0 &&
              listItemData.map((itemData, i) => (
                <div className="loyality-list-item" key={i}>
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex">
                      <div>
                        <img src={itemData.icon} />
                      </div>
                      <div className="ps-4">
                        <div className="heading">{itemData.heading}</div>
                        <div className="value">{itemData.subHeading}</div>
                      </div>
                    </div>
                    <div className="redeem-btn">Redeem</div>
                  </div>
                </div>
              ))}
            <div className="py-5 text-center">
              <div className="earn-description">
                Earn <span className="points">3 points</span> for every
                <span className="spent">$1 spent</span>
              </div>
              <div>
                <div className="d-flex mt-4">
                  <div className="menu-delete w-100 me-3">
                    <span>
                      <span className="ps-2 add-discount">How It Works</span>
                    </span>
                  </div>
                  <div className="create-product w-100 me-3">
                    <span>
                      <span className="ps-2 add-discount">Earn Points</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="loyality-member-container mt-4">
              <div className="text-center">
                <img src={gift_point} />
                <div className="non-loyality-member pt-5">
                  Give & Get Points
                </div>
                <div className="description py-3">
                  When a friend uses your code you will get
                  <span className="points px-2">300</span> Points
                </div>
                <div className="menu-delete w-100 me-3">
                  <span>
                    <span className="ps-2 add-discount">Share Invite Code</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="loyality-benifits-container mt-4">
              <div className="profile-name ps-3 d-flex">
                Recent Activity
                <div className="edit-profile pointer ms-auto">View All</div>
              </div>
              {recentActivity.length > 0 &&
                recentActivity.map((itemData, i) => (
                  <div className="loyality-list-item" key={i}>
                    <div className="d-flex">
                      <div className="activity-point">
                        <div className="earned">56</div>
                        <div className="points">Points</div>
                      </div>
                      <div className="ps-4">
                        <div className="heading">{itemData.heading}</div>
                        <div className="value">{itemData.subHeading}</div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
            <div className="loyality-benifits-container mt-4">
              <div className="profile-name ps-3 d-flex">
                Achievements
                <div className="edit-profile pointer ms-auto">View All</div>
              </div>
              <div className="d-flex justify-content-between py-4">
                {achievements.length > 0 &&
                  achievements.map((itemData, i) => (
                    <div className="achievements-list-item" key={i}>
                      <div className="">
                        <div>
                          <img src={itemData.icon} />
                        </div>
                        <div className="pt-4">
                          <div className="master">{itemData.heading}</div>
                          <div className="value">{itemData.subHeading}</div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </React.Fragment>
  );
};

export default Rewards;
