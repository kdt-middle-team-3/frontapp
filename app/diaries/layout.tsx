import MobileFrame from "@/components/common/MobileFrame";

// 마음 일기 화면 공통 틀
export default function DiaryLayout({ children }: { children: React.ReactNode }) {
    return <MobileFrame active="record">{children}</MobileFrame>;
}
