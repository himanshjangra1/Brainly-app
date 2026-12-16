import { BrainIcon } from "../icons/BrainIcon";
import { TwitterIcon } from "../icons/TwitterIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon";
import { SidebarItem } from "./SidebarItem";

export function Sidebar() {

    return <div className="h-screen w-64 bg-white border-r fixed left-0 top-0">
        <div className="text-4xl pl-6 pt-3 flex gap-1">
            <BrainIcon />
            Brainly
        </div>
        <br />
        <hr />
      <div className="">
        <SidebarItem text="Twitter" icon={<TwitterIcon/>} />
        <SidebarItem text="Youtube" icon={<YoutubeIcon/>} />
      </div>
    </div>
}