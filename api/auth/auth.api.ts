import { ApiResponseDTO } from "@/types/common/common.type"

// 로그아웃 함수
export const logoutApi = async (): Promise<ApiResponseDTO> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/logout`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include" // 쿠키를 주고 받을 때 옵션 허용
    })

    if(!response.ok) {
        throw new Error("logoutApi fetching Error")
    }
    const datas: ApiResponseDTO = await response.json();
    return datas
}