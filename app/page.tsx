import Link from "next/link";
import AuthHydration from "@/components/auth/AuthHydration";
import MobileFrame from "@/components/common/MobileFrame";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
    return (
    // React.Fragment: DOM 트리를 하나로 만들기 위한 태그 
        <>
            <AuthHydration />
            <MobileFrame active="home">
                <h1 className="text-2xl font-bold">마음 일기</h1>
                <Link href="/diaries" className={cn(buttonVariants({ size: "lg" }), "self-start")}>내 일기 보기</Link>
                <Link href="/login" className="self-start text-sm underline">로그인</Link>
            </MobileFrame>
        </>
    );
}
