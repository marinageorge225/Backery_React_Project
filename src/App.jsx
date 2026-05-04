import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  // createBrowserRouter,
} from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Register from "./Components/Register/Register";
import Notfound from "./Components/Notfound/Notfound";
import WhyChooseUs from "./Components/WhyChooseUs/WhyChooseUs";
import VisitUs from "./Components/VisitUs/VisitUs";
import Parent from "./Components/Parent/Parent";
import { RouterProvider } from "react-router";
import Login from "./Components/Login/Login";
import { ToastContainer } from "react-toastify";

const App = () => {
  // let routes = createBrowserRouter([
  //   {
  //     path: "/",
  //     element: <Layout />,
  //     children: [
  //       { index: true, element: <Navigate to="/home" replace /> }, // ✅ Only one index route
  //       { index: true, element: <Home /> },
  //       { path: "about", element: <About /> },
  //       { path: "login", element: <Login /> },
  //       { path: "register", element: <Register /> },
  //       { path: "whychooseus", element: <WhyChooseUs /> },
  //       { path: "visitus", element: <VisitUs /> },
  //       { path: "parent", element: <Parent /> },
  //       { path: "*", element: <Notfound /> },
  //     ],
  //   },
  // ]);
  return (
    <>
      {/* <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
      /> */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/home" replace />} />{" "}
            {/* ✅ Only one index route */}
            <Route path="home" element={<Home />} />{" "}
            {/* ✅ Removed duplicate index */}
            <Route path="about" element={<About />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="whychooseus" element={<WhyChooseUs />} />
            <Route path="visitus" element={<VisitUs />} />
            <Route path="parent" element={<Parent />} />
            <Route path="*" element={<Notfound />} />
          </Route>
        </Routes>
      </BrowserRouter>
      {/* //{" "}
      <>
        // <RouterProvider router={routes} />
        //{" "}
      </> */}
    </>
  );
};

export default App;
