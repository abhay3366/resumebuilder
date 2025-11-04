import { createBrowserRouter } from "react-router";
import Home from "../pages/Home"
import MainLayout from "../Layout/MainLayout";
import Dashboard from "../pages/Dashboard";
import ResumeBuilder from "../pages/ResumeBuilder";
import Preview from "../pages/Preview";
import Login from "../pages/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element:<Home/>
  },
  {
    path:"/app",
    element:<MainLayout/>,
    children:[
     {
      index: true,
       element: <Dashboard/>
     },
     {
      path:"builder/:resumeId",
      element: <ResumeBuilder/>
     }
    ]
  },
  {
    path:"view/:resumeId",
    element: <Preview />
  },
   {
    path:"login",
    element: <Login />
  },
]);
export default router;