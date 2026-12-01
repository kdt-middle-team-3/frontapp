import DiaryHeader from "@/components/diary/DiaryHeader";
import MobileFrame from "@/components/common/MobileFrame";
import { NavKey } from "@/components/common/BottomNav";
import SproutCharacter from "@/components/common/SproutCharacter";

// 아직 만들지 않은 화면
export default function ComingSoon({ active, title }: { active: NavKey, title: string }) {
    return (
        <MobileFrame active={active}>
            <DiaryHeader title={title} backHref="/diaries" />
            <div className="flex flex-1 flex-col items-center justify-center gap-3">
                <SproutCharacter className="size-20" />
                <p className="text-sm text-muted-foreground">아직 준비 중인 화면이에요.</p>
            </div>
        </MobileFrame>
    );
}
