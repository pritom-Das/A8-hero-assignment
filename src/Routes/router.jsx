import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Errorpage from "../Pages/Errorpage";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import Installation from "../Pages/Installation";
import AppDetails from "../Pages/AppDetails";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Errorpage></Errorpage>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/apps",
        Component: Apps,
      },
      {
        path: "/app/:id",
        Component: AppDetails,
      },
      {
        path: "/installation",
        Component: Installation,
      },
    ],
  },
]);

export default router;
