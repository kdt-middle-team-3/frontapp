import Link from "next/link";
import LoginButtons from "@/components/auth/LoginButtons";
import { buttonVariants } from "@/components/ui/button";
import { ApiError } from "@/lib/api";

// API 에러 안내: 401은 로그인, 필수 동의 403은 동의 화면으로 안내
export default function ApiErrorMessage({ error }: { error: Error }) {
    if (error instanceof ApiError && error.status === 401) {
        return (
            <div className="flex flex-col gap-3">
                <p>로그인이 필요합니다.</p>
                <LoginButtons />
            </div>
        );
    }

    if (error instanceof ApiError && error.message.startsWith("CONSENT_REQUIRED")) {
        return (
            <div className="flex flex-col items-start gap-3">
                <p>서비스를 이용하려면 필수 동의가 필요합니다.</p>
                <Link href="/consents" className={buttonVariants()}>동의하러 가기</Link>
            </div>
        );
    }

    return (
        <p role="alert" className="text-destructive">
            {error instanceof ApiError ? error.message : "서버에 연결할 수 없습니다."}
        </p>
    );
}
