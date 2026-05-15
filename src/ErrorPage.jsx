import { useRouteError } from "react-router-dom";
function ErrorPage (){
    const error = useRouteError();

    return (
        <div>
            <p2> oops ! something went wrong</p2>
            <p3>{error.message}</p3>
        </div>
    );
}
export default ErrorPage;