import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export default function AppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
        <rect width="100" height="100" rx="20" fill="currentColor" className="text-primary"/>
        <path d="M68 32C68 28.6863 65.3137 26 62 26H38C34.6863 26 32 28.6863 32 32V42C32 45.3137 34.6863 48 38 48H58L68 58V68C68 71.3137 65.3137 74 62 74H38C34.6863 74 32 71.3137 32 68V58C32 54.6863 34.6863 52 38 52H42" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground"/>
    </svg>
  );
}
