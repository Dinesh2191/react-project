import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Params from './Params.jsx'

import DataLoader from './DataLoader.jsx'
import Navi from './Navi.jsx'
import ErrorHandling from './ErrorHandling.jsx'
import Controlled from './Controlled.jsx'
import Form from './Form.jsx'
import MultiForm from './MultiForm.jsx'
import Validation from './Validation.jsx'



// // import App from './App.jsx'
// import Root from './pages/Root.jsx'
// import Home from './pages/Home.jsx'
// import About from './pages/About.jsx'
// import Contact from './pages/Contact.jsx'
// import NoPage from './pages/NoPage.jsx'

// const router = createBrowserRouter([
//   {
//   path:"/",
//   element:<Root />,
//   children:[
//     {index: true, element: <Home/>},
//     {path: "about", element: <About/>},
//     {path: "contact", element: <Contact/>},
//     {path: "*", element: <NoPage/>}
//   ]
// }
// ]);
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* <BrowserRouter>
    <Navi/>
    <Params/>
    </BrowserRouter> */}
    {/* <ErrorHandling/> */}
    <DataLoader/>
    {/* <Controlled/> */}
    {/* <Form/>
    <MultiForm/> */}
    <Validation/>
  </React.StrictMode>,  
);
