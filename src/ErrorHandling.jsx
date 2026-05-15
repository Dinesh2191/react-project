import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Users from "./Users";
import ErrorPage from "./ErrorPage";

const router = createBrowserRouter([
    {
        path :"/users",
        element : <Users/>,
        loader : async() => {
            throw new Error("Failed to load users");
        },
        errorElement : <ErrorPage/>,

    },
]);

function ErrorHandling(){
    return <RouterProvider router={router}/>;
}
export default ErrorHandling;