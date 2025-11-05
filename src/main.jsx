import React, { Children } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import 'swiper/css';
import Shop from './Shop/Shop.jsx';

// bootstrap css
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';


// fonts and icons
import '././assets/css/icofont.min.css';
import '././assets/css/animate.css';
import '././assets/css/style.min.css';

import {
  createBrowserRouter,
  RouterProvider,
}
 from "react-router-dom";
import Home from './home/Home.jsx';
import Blog from './blog/Blog.jsx';
import About from './About/About.jsx';
import Contact from './Contact/Contact.jsx';
import Account from './Account/Account.jsx';
import Login from './Login/Login.jsx';

const router = createBrowserRouter([
  {

path: "/",
element: <App/>,
children: [
  {path: "/",element: <Home/>},
  {
    path: "/blog", 
    element:<Blog/>
  },
  {
   path:"/Shop", 
element:<Shop/>
  },
{ 
  path:"/About", 
element:<About/>
  },
  { 
  path:"/Contact", 
element:<Contact/>
  },
  { 
  path:"/Account", 
element:<Account/>
  },
{ path: '/login', element: <Login /> }, 

],
  },
]);
ReactDOM.createRoot(document.getElementById('root')).render(
 
     <RouterProvider router={router} />
  
);