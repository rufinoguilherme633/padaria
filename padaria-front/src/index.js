import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Venda from "./pages/Venda";
import Relatorio from "./pages/Relatorio"
import Cliente from "./pages/Cliente"
import Funcionario from "./pages/Funcionario"
//rotas

const router = createBrowserRouter([
  {
    path: "/dashboard",
    element: <App />,
    children: [
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "venda",
        element: <Venda />,
      },
      {
        path: "relatorio",
        element: <Relatorio />,
      },
      {
        path: "cliente",
        element: <Cliente />,
      },
       {
        path: "funcionario",
        element: <Funcionario />,
      }
    ],
  },


  {
    path: "/",
    element: <Login/>,
  },
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RouterProvider router={router}></RouterProvider>
    {/* <App /> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
