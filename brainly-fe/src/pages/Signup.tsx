import { useRef } from "react"
import { Button } from "../Componenets/ui/Button"
import { Input } from "../Componenets/ui/Input"
import { BACKEND_URL } from "../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Signin } from "./Signin";


export function Signup() {
    const usernameRef = useRef<HTMLInputElement>();
    const passwordRef = useRef<HTMLInputElement>();
    const navigate = useNavigate();

    async function Signup() {
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        await axios.post(BACKEND_URL + "/api/v1/signup", {
            username, 
            password
        })
        alert("You have Signed up!")
        navigate("/signin");
    }
    
    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center ">
        <div className="borded bg-white rounded min-w-48 flex flex-col gap-4 p-4">
            <Input type="text" placeholder="Username" className="p-2"/>
            <Input type="password" placeholder="Password" className="p-2"/>

            <div className="flex justify-center m-4 cursor-pointer">
                <Button onClick={Signup} loading={false} variant="secondary" text="Signup" fullWidth />
            </div>
        </div>
    </div>
}