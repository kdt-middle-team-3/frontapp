import { buttonVariants } from "@/components/ui/button";
import { BACKEND_URL } from "@/lib/api";

const providers = [
    { path: "google", label: "구글로 로그인" },
    { path: "kakao", label: "카카오로 로그인" },
    { path: "naver", label: "네이버로 로그인" },
]

// 백엔드가 소셜 로그인 후 쿠키를 심고 프론트로 되돌려 보내므로, fetch가 아닌 페이지 이동을 사용한다
export default function LoginButtons() {
    return (
        <div className="flex flex-col gap-2">
            {providers.map(({ path, label }) => (
                <a
                    key={path}
                    href={`${BACKEND_URL}/auth/${path}`}
                    className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                    {label}
                </a>
            ))}
        </div>
    );
}
