import { createBrowserRouter } from "react-router";
import DashboardLayout from "../layouts/DashboardLayout";
import MainLayout from "../layouts/MainLayout";
import About from "../pages/About/About";
import Login from "../pages/Auth/Login";
import Signup from "../pages/Auth/Signup";
import NotFound from "../pages/Error/NotFound";
import Home from "../pages/Home/Home";
import ServiceCoverage from "../pages/ServiceCoverage/ServiceCoverage";
import ServiceDetails from "../pages/ServiceDetails/ServiceDetails";
import Services from "../pages/Services/Services";
import RoleBasedRoute from "./RoleBasedRoute";

export const router = createBrowserRouter([
  // main layouts
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      { path: "services", Component: Services },
      { path: "service/:id", Component: ServiceDetails },
      { path: "about", Component: About },
      { path: "coverage", Component: ServiceCoverage },
    ],
  },

  // admin layouts
  //   {}

  //   auth
  { path: "sign-up", Component: Signup },
  { path: "login", Component: Login },
  { path: "*", Component: NotFound },

  //   DashboardLayouts
  {
    path: "/dashboard",
    element: (
      <RoleBasedRoute allowedRoles="admin">
        <DashboardLayout />
      </RoleBasedRoute>
    ),
  },
  // user routes
]);

{
  /* <RoleBasedRoute allowedRoles="user">
        <DashboardLayout />
      </RoleBasedRoute> */
}
