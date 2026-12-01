import { Suspense } from "react";
import Loading from "@/components/common/Loading";
import DiaryDetail from "@/components/diary/DiaryDetail";

export default function DiaryDetailPage() {
    return (
        // cacheComponents: URL의 id를 읽는 컴포넌트는 Suspense가 필요하다
        <Suspense fallback={<Loading />}>
            <DiaryDetail />
        </Suspense>
    );
}
