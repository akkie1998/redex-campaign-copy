import React, { useState } from "react";
import "./EarnPoints.scss";
import listImg from "../../assest/images/point-list-img.svg";
import menReward from "../../assest/images/men-reward-img.svg";
import Headers from "../../components/layout/Header";
import ListItem from "./ListItem";

const EarnPoints = () => {
  const listItemData = [
    {
      heading: "Make a purchase",
      subHeading: "Spends money in store",
      icon: listImg,
    },
    {
      heading: "Create an Account",
      subHeading: "100 Points for Creating Account",
      icon: listImg,
    },
    {
      heading: "Completing Profile",
      subHeading: "20 points for completing profile",
      icon: listImg,
    },
    {
      heading: "Member Birthday",
      subHeading: "10 points on your birthday.",
      icon: listImg,
    },
    {
      heading: "Review an Item",
      subHeading: "10 points for reviewing a product.",
      icon: listImg,
    },
    {
      heading: "Member Birthday",
      subHeading: "10 points on your birthday.",
      icon: listImg,
    },
    {
      heading: "Review a Location",
      subHeading: "10 points for reviewing a location.",
      icon: listImg,
    },
    {
      heading: "Liking on Facebook",
      subHeading: "10 points for like us on facebook.",
      icon: listImg,
    },
    {
      heading: "Follow on Instagram",
      subHeading: "10 points for follow us on Instagram.",
      icon: listImg,
    },
    {
      heading: "Follow on Twitter",
      subHeading: "10 points for follow us on twitter.",
      icon: listImg,
    },
    {
      heading: "Sharing on Facebook",
      subHeading: "10 points for sharing store.",
      icon: listImg,
    },
    {
      heading: "Sharing on Instagram",
      subHeading: "10 points for sharing store.",
      icon: listImg,
    },
    {
      heading: "Referring Friends",
      subHeading: "20 points for referring to friends.",
      icon: listImg,
    },
    {
      heading: "Join SMS Rewards",
      subHeading: "20 point for joining SMS Rewards.",
      icon: listImg,
    },
  ];

  return (
    <React.Fragment>
      <Headers title={"Earn Points"} />
      <div id="middle" className="main-earn-wrapper">
        <div className="earn-points-wrapper container h-100">
          <div className="d-flex">
            <div className="earn-point">
              Earning Points & <br /> Referrals Point
            </div>
            <div>
              <img src={menReward} />
            </div>
          </div>
          <div className="earn-point-list-wrapper h-100">
            <div className="how-to-earn">How to earn More?</div>
            <div className="list-item-wrapper">
              {listItemData.length > 0 &&
                listItemData.map((item, i) => (
                  <ListItem itemData={item} key={i} />
                ))}
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default EarnPoints;
