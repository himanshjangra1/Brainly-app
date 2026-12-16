
export function SidebarItem({text, icon}: {
    text: string;
    icon: ReactElement;
}) {
    
    return <div className="flex ml-4 mt-4 cursor-pointer hover:bg-gray-300 max-w-48 rounded pl-2 ">
        <div className="pr-1 pt-1.5">
            {icon}
        </div>
         <div className="pr-2 text-2xl">
            {text}
         </div>
    </div>
}