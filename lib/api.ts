import { ApiResponseDTO } from "@/types/common/common.type"

export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:10000"

// 상태 코드를 함께 전달하는 에러 (화면에서 401, 403을 구분한다)
export class ApiError extends Error {
    constructor(public status: number, message: string) {
        super(message)
        this.name = "ApiError"
    }
}

const send = (path: string, init?: RequestInit) =>
    fetch(`${BACKEND_URL}${path}`, {
        ...init,
        headers: { "Content-Type": "application/json", ...init?.headers },
        credentials: "include" // 쿠키를 주고 받을 때 옵션 허용
    })

// 동시에 여러 요청이 401을 받아도 재발급은 한 번만 요청한다
let refreshing: Promise<boolean> | null = null

const refreshAccessToken = () => {
    refreshing ??= send("/auth/refresh", { method: "POST" })
        .then((response) => response.ok)
        .finally(() => { refreshing = null })
    return refreshing
}

export const apiFetch = async <T>(path: string, init?: RequestInit): Promise<T> => {
    let response = await send(path, init)

    // accessToken이 만료되었으면 재발급 후 한 번만 다시 요청
    if (response.status === 401 && await refreshAccessToken()) {
        response = await send(path, init)
    }

    const body = await response.json().catch(() => null)

    if (!response.ok) {
        // FastAPI 에러: detail이 문자열이거나, 422면 배열
        const detail = body?.detail
        const message = typeof detail === "string"
            ? detail
            : Array.isArray(detail) ? "입력한 값을 확인해주세요." : "요청에 실패했습니다."
        throw new ApiError(response.status, message)
    }

    return (body as ApiResponseDTO<T>).data as T
}
