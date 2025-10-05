import {createBrowserRouter} from "react-router-dom";
import About from "./componenets/About";
import Footer from "./componenets/Footer";
import Hero from "./componenets/Hero";
import Menu from "./componenets/Menu";
import App from "./App";

const router = createBrowserRouter([
    {path: '/', element:<App/>},
    {path: '/about', element:<About/>},
    {path: '/hero', element:<Hero/>},
    {path: '/footer', element:<Footer/>},
    {path: '/menu', element:<Menu/>},
]);

export default router;