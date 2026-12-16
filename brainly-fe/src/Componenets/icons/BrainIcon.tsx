
import type { SVGProps } from "react";

export function BrainIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="size-10"
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#9CA3AF"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 4.5a3.5 3.5 0 0 0-6.8 1.1A3.5 3.5 0 0 0 3 11.5a3.5 3.5 0 0 0 2.2 5.9A3.5 3.5 0 0 0 12 19.5Z" />
      <path d="M12 4.5a3.5 3.5 0 0 1 6.8 1.1A3.5 3.5 0 0 1 21 11.5a3.5 3.5 0 0 1-2.2 5.9A3.5 3.5 0 0 1 12 19.5Z" />
      <path d="M12 4.5v15" />
      <path d="M7 8.5a2 2 0 0 0 2 2" />
      <path d="M5.5 14a2 2 0 0 1 2 2" />
      <path d="M17 8.5a2 2 0 0 1-2 2" />
      <path d="M18.5 14a2 2 0 0 0-2 2" />
      <path d="M9 4.5a2 2 0 0 0 1 2" />
      <path d="M15 4.5a2 2 0 0 1-1 2" />
    </svg>
  );
}
