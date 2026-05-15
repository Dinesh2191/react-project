import { useState } from "react";

function  Validation(){
    const [data,setData] = useState({ // initial value is an empty object
        name :"",
        email :"",
        password:""
    });

    const [error,setError] = useState("");  // use the usestate method to recive the erroe 

    const handleChange = (e) =>{
        setData ({
            ...data,                   //copies existing value without it,old values would not get eressed
            [e.target.name]: e.target.value 

        });
    };
    const handleSubmit = (e)=> {
        e.preventDefault();

        if (!data.name || !data.email|| !data.password){
            return setError("all fields are required");

        }

        if (!data.email.includes("@")){
            return setError("invalid email");
        }

        if (data.password.length <6){
            return setError("passowrd is short");
        }
        setError ("");
        console.log(data);
        alert ("Form submitted successfully");
    };

    return (
        <>
        <h2>form validation</h2>

        <form onSubmit={handleSubmit}>
            <input
            type="text"
            name="name"
            placeholder="enter name"
            value={data.name}
            onChange={handleChange}/>
            <br></br><br></br>
                <input
            type="email"
            name="email"
            placeholder="enter email"
            value={data.email}
            onChange={handleChange}/>

            <br></br><br></br>
                  <input
            type="password"
            name="password"
            placeholder="enter password"
            value={data.password}
            onChange={handleChange}/>
            <br></br><br></br>
            <button type="submit">submit</button>

        </form>
        {error && <p style={{color:"red"}}>{error}</p>}

        </>
    );


    
}
export default Validation;