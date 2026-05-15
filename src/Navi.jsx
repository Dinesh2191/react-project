import { useNavigate } from "react-router-dom";

function Navi(){
    const navigate = useNavigate();
    const handleLogin = () => {
        navigate ("/dashboard");
        navigate("/login",{replace: true});                                
    };
    return <button onClick={handleLogin}>login</button>
}
export default Navi;