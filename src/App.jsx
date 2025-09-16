import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";
import Dashboard from "./components/layout/Dashboard";
import Product from "./components/Pages/Product/Product";
import AddProduct from "./components/Pages/Product/AddProduct";
import Billing from "./components/Pages/Billing/Billing";
import Invoice from "./components/Pages/Invoice/Invoice";
import SingleInvoice from "./components/Pages/Invoice/SingleInvoice";
import CreateInvoice from "./components/Pages/Invoice/CreateInvoice";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Dashboard />,
      },
      {
        path: "/products",
        element: <Product />,
      },
      {
        path: "/add-product",
        element: <AddProduct />,
      },
      {
        path: "/billing",
        element: <Billing />
      },
      {
        path: "/invoice",
        element: <Invoice />
      },
      {
        path: "/single-invoice",
        element: <SingleInvoice />
      },
      {
        path: "/create-invoice",
        element: <CreateInvoice />
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
