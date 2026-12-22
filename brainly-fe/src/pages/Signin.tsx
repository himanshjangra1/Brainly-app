import { useRef, useState } from "react";
import { Button } from "../Componenets/ui/Button"
import { Input } from "../Componenets/ui/Input"
import { BACKEND_URL } from "../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function Signin() {
    const [error, setError] = useState("");
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    async function Signin() {
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        setError("");

        try {
            const response = await axios.post(BACKEND_URL + "/api/v1/signin", {
            username,
            password
            })
            const jwt = response.data.token;
            localStorage.setItem("token", jwt);

            // redirect the user to the dashboard
            navigate("/dashboard");
        } catch (err) {
                if (axios.isAxiosError(err)) {
                    if (
                        err.response?.status === 403 ||
                        err.response?.status === 401
                    ) {
                        setError("Invalid username or password.");
                    } else {
                        setError("Something went wrong. Please try again.");
                    }
                } else {
                    setError("An unexpected error occurred.");
                }
            }
        
    }
    
    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center ">
        <div className="borded bg-white rounded min-w-48 flex flex-col gap-4 p-4">
            <Input reference={usernameRef} type="text" placeholder="Username" className="p-2"/>
            <Input reference={passwordRef} type="password" placeholder="Password" className="p-2"/>

            {error && (
                <p className="text-red-500 text-sm text-center">
                {error}
                </p>
            )}

            <div className="flex justify-center m-4 cursor-pointer">
                <Button onClick={Signin} loading={false} variant="secondary" text="Signin" fullWidth />
            </div>
        </div>
    </div>
}