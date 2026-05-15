import { useState } from "react";  //import use state method

export default function MultiForm(){     //declaration of form function
    const [data,setData] = useState({}); // use the usestate method and declares the cs and us

    const handleChange = e =>            // store all the 3 data in 1 common name called data
        setData ({...data,[e.target.name]:e.target.value});  ///instead of store 3 different  varible we gave commom

    const handleSubmit = e => {      //once the data is submitted we want to print  that in console page
        e.preventDefault ();         //to prevent the page reload or refresh automatically
        console .log(data);          // to recive all the data at a time
    };
    return(
        <form onSubmit={handleSubmit}>
            <input name="name" onChange={handleChange}/>
            <input name="email"  onChange={handleChange}/>
                        <input name="password"  onChange={handleChange}/>
                        <button>submit</button>

        </form>
    );


}