import { Suspense } from "react";
import Loading from "@/components/common/Loading";
import DiaryHeader from "@/components/diary/DiaryHeader";
import DiaryWrite from "@/components/diary/DiaryWrite";

// 일기 작성
export default function DiaryNewPage() {
    return (
        <>
            <DiaryHeader title="일기 쓰기" backHref="/diaries" />
            {/* cacheComponents: URL의 검색 조건을 읽는 컴포넌트는 Suspense가 필요하다 */}
            <Suspense fallback={<Loading />}>
                <DiaryWrite />
            </Suspense>
        </>
    );
}
