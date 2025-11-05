import { Outlet } from "react-router-dom";
import "./App.css";
import NavItems from "./components/NavItems";
import Footer from "./components/Footer";

import { Routes, Route } from "react-router-dom";
import Blog from "./blog/Blog";
import About from "./About/About";
import Contact from "./Contact/Contact";
import Account from "./Account/Account";
import Login from "./Login/Login";

function App() {
return (
  <>
  <NavItems/>
  <div className="min-vh-100" >
    <Outlet />
  </div>
  <Footer />
</>
);
}
export default App;


