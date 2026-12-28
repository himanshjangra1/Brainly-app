import { useRef, useState } from "react";
import { CloseIcon } from "../icons/CloseIcon";
import { Button } from "./Button";
import { BACKEND_URL } from "../../config";
import axios from "axios";

enum ContentType {
    YouTube = "youtube",
    Twitter = "twitter"
}

export function CreateContentModel({open, onClose}) {
    const titleRef = useRef<HTMLInputElement>(null);
    const linkRef = useRef<HTMLInputElement>(null);
    const [type, setType] = useState(ContentType.YouTube);

    async function addContent() {
        const title = titleRef.current?.value;
        const link = linkRef.current?.value;

        await axios.post(`${BACKEND_URL}/api/v1/content`, {
            link,
            title,
            type
        }, {
            headers : {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        })
        console.log(localStorage.getItem("token"));
    }

    return <div>
        {open && <div className="bg-slate-400 opacity-90 h-screen w-screen fixed top-0 left-0 flex justify-center items-center">
            <div className="flex flex-col bg-white p-4 rounded">
                <div className="flex justify-end">
                    <div onClick={onClose} className="cursor-pointer mb-2" >
                        <CloseIcon />
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <input ref={titleRef} type="text" placeholder="title" className="border rounded p-2" />
                    <input ref={linkRef} type="text" placeholder="link" className="border rounded p-2" />
                </div>
                <div className="flex m-4 gap-2">
                    <Button text="Youtube" variant={type === ContentType.YouTube ? "primary" : "secondary" } onClick={() => {
                        setType(ContentType.YouTube)
                    }}/>
                    <Button text="Twitter" variant={type === ContentType.Twitter ? "primary" : "secondary" } onClick={() => {
                        setType(ContentType.Twitter)
                    }}/>
                </div>
                <div className="flex justify-center mt-4">
                    <Button onClick={addContent} variant="primary" text="Submit" />
                </div>
            </div>
        </div>}
    </div>
}