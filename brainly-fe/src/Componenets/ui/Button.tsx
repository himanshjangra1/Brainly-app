import type { ReactElement } from "react";
import { PlusIcon } from "../icons/PlusIcon";
import { ShareIcon } from "../icons/ShareIcon";

interface Buttonprops {
    variant: "primary" | "secondary" | "danger";
    text: string;
    startIcon?: ReactElement;
    className?: string;
    onClick?: () => void;
    fullWidth?: boolean;
    loading?: boolean;
}

const variantClasses = {
    primary: "bg-purple-600 text-white",
    secondary: "bg-purple-200 text-purple-700",
    danger: "bg-red-600 text-white",
}

export function Button({variant, text, startIcon, className, onClick, fullWidth, loading}: Buttonprops) {

    return <button onClick={onClick} className={`px-4 py-2 rounded-md flex cursor-pointer ${variantClasses[variant]}` + `${fullWidth ? " w-full" : ""}` + `${fullWidth ? " flex justify-center items-center" : ""}` + `${loading ? "    opacity-45 " : ""}` } disabled={loading} >
        {className}
        {startIcon}
        {text}
    </button>
}