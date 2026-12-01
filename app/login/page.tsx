import LoginButtons from "@/components/auth/LoginButtons";

export default function LoginPage() {
    return (
        <main className="mx-auto flex w-full max-w-sm flex-col gap-4 p-6">
            <h1 className="text-2xl font-bold">로그인</h1>
            <LoginButtons />
        </main>
    );
}
