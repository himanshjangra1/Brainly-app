import { ShareIcon } from "../icons/ShareIcon";

interface CardProps {
    title: string;
    link: string;
    type: "twitter" | "youtube";
}

export function Card({title, link, type}: CardProps) {

    return <>
        <div className="bg-white rounded-md shadow-md outline-slate-200 p-4 max-w-72 border">
            <div className="flex justify-between">
                <div className="flex">
                    <ShareIcon />
                    <div className="pl-2">
                        {title}
                    </div>
                </div>
                <div className="flex">
                    <div className="pr-2">
                        <a href={link} target="_blank">
                            <ShareIcon />
                        </a>
                    </div>
                    <ShareIcon />
                </div>
            </div>

            <div className="pt-5">
                {type === "youtube" && <iframe className="w-full" src={link.replace("watch", "embed").replace("watch?v=", "")} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>}


                {type === "twitter" &&<blockquote className="twitter-tweet">
                <a href={link.replace("x.com", "twitter.com")}></a> 
                </blockquote>}
                                
            </div>

        </div>
    </>
}