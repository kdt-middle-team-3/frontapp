import { ReactNode } from "react";
import BottomNav, { NavKey } from "@/components/common/BottomNav";

// 모바일 화면 공통 틀 (모바일 폭, 파란색 포인트, 하단 탭)
export default function MobileFrame({ active, children }: { active: NavKey, children: ReactNode }) {
    return (
        <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-[#f6f7fb] [--color-primary:#2f66e8]">
            <main className="flex flex-1 flex-col gap-4 p-5">{children}</main>
            <BottomNav active={active} />
        </div>
    );
}
