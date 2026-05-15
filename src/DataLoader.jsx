import { createBrowserRouter,RouterProvider } from "react-router-dom";
import Users from "./Users";
const usersLoader = async () => {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"

    );
    return response.json();
};
const router = createBrowserRouter([
    {
        path:"/",
        element:<h1>Home page</h1>

    },
    {
        path:"/users",
        element:<Users/>,
        loader : usersLoader,
    },
]);
function DataLoader(){
    return <RouterProvider router={router}/>;
}
export default DataLoader;
