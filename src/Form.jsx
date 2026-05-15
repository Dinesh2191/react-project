import { useState } from "react";       

export default function Form(){
    const [name,setName] = useState("");

    const submit = e => {
        e.preventDefault();
        console.log(name);
    };
    return (
        <>
        <form onSubmit={submit}>
            <input value={name} onChange={e => setName(e.target.value)}/>
            <button>submit</button>
             <h1>this is your input{name} </h1>
        </form>
        </>
    );
}