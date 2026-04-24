import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"; // ✅ Added Navigate
import Layout from "./Components/Layout/Layout";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import Notfound from "./Components/Notfound/Notfound";
import WhyChooseUs from "./Components/WhyChooseUs/WhyChooseUs";
import VisitUs from "./Components/VisitUs/VisitUs";
import Parent from "./Components/Parent/Parent";

const App = () => {
  return (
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
  );
};

export default App;
