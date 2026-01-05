import React, { useState } from "react";
import { Button } from 'primereact/button';
import Axios from 'axios'
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';              
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import { InputText } from 'primereact/inputtext';
const User = () => {
    const navigate = useNavigate(); 
    const [count, setCount] = useState(1)
    const [name, setName] = useState()
    const dispatch = useDispatch();
    const sendForm = async (e) => {
        e.preventDefault();
        const user = await Axios.post("http://localhost:1005/api/auth/", { name })
        console.log(user.data.name + " " + user.data._id);
        dispatch({ type: `setName${count}`, payload: user.data.name })
        dispatch({ type: `setId${count}`, payload: user.data._id })
        // setName('')
        console.log(user);
        if (count === 2)
            navigate('/play')
        setCount(count + 1)
    }
    return (
        <>
        <form onSubmit={sendForm}>
         <div className="card flex justify-content-center" style={{paddingTop:"10%"}}>
                    <div className="flex flex-column px-4 py-5 gap-4" style={{paddingTop:"30%", borderRadius: '12px',alignItems:"center", backgroundImage: 'radial-gradient(circle at left top, var(--primary-400), var(--primary-700))' }}>
                        <div className="inline-flex flex-column gap-2">
                            <label htmlFor="username" className="flex align-items-center gap-2" style={{paddingLeft:"30%"}}>
                               Add user {count}
                            </label>
                            <InputText required id="name" label="name" onChange={(e) => setName(e.target.value)} className="bg-white-alpha-20 border-none p-3 text-primary-50"></InputText>
                        </div>
                        <div className="flex align-items-center gap-2" style={{width:"100%"}}>
                        <Button label="שלח" type="submit" style={{width:"100%"}}/> 
                        </div>
                    </div>
        </div>
        </form>
        </>
   

    )
}
export default User