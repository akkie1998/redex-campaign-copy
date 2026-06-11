import React from "react";
import { Redirect } from "react-router-dom";
import Home from "../pages/Home/index";
import Login from "../pages/Login/index";
let userRoutes = [
	{ path: "/home", component: Home },
	{ path: "/login", component: Login },
	{ path: "/", exact: true, component: () => <Redirect to="/home" /> }
];

const authRoutes = [
	{ path: "/home", component: Home },
	{ path: "/login", component: Login },

];

export { userRoutes, authRoutes };
