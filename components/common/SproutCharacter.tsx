import { cn } from "@/lib/utils";

// 새싹 캐릭터
export default function SproutCharacter({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={cn("size-12 rounded-full bg-[#f6eee3]", className)}>
            <path d="M24 15C23 10 19 8 15 9c1 5 5 7 9 6Zm0 0c1-5 5-7 9-6-1 5-5 7-9 6Z" fill="#7fbf6a" />
            <ellipse cx="24" cy="29" rx="13" ry="12" fill="#f2d3b3" />
            <path d="M11 28c0-8 6-13 13-13s13 5 13 13c-4 0-8-3-9-6-3 4-10 6-17 6Z" fill="#8a5a3b" />
            <circle cx="19" cy="31" r="1.6" fill="#3d2a1e" />
            <circle cx="29" cy="31" r="1.6" fill="#3d2a1e" />
            <path d="M21.5 35q2.5 2 5 0" fill="none" stroke="#3d2a1e" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="15.5" cy="34" r="2" fill="#eda58f" opacity=".7" />
            <circle cx="32.5" cy="34" r="2" fill="#eda58f" opacity=".7" />
        </svg>
    );
}
