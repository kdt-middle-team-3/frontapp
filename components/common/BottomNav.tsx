import Link from "next/link";
import { CalendarDays, House, MessageCircle, User } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
    { key: "home", href: "/", label: "홈", Icon: House },
    { key: "chat", href: "/chat", label: "대화", Icon: MessageCircle },
    { key: "record", href: "/diaries", label: "기록", Icon: CalendarDays },
    { key: "myroom", href: "/myroom", label: "마이룸", Icon: User },
]

export type NavKey = "home" | "chat" | "record" | "myroom"

// 하단 탭 (active: 지금 보고 있는 탭)
export default function BottomNav({ active }: { active: NavKey }) {
    return (
        <nav className="sticky bottom-0 flex rounded-t-3xl border-t border-slate-200 bg-white text-muted-foreground">
            {items.map(({ key, href, label, Icon }) => (
                <Link
                    key={key}
                    href={href}
                    aria-current={key === active ? "page" : undefined}
                    className={cn(
                        "flex flex-1 flex-col items-center gap-1 py-3 text-xs",
                        key === active && "font-semibold text-primary"
                    )}
                >
                    <Icon className="size-6" />
                    {label}
                </Link>
            ))}
        </nav>
    );
}
