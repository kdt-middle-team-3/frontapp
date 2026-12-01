import { apiFetch } from "@/lib/api"
import { ConsentItemRequestDTO, MyConsentsDTO } from "@/types/consent/consent.type"

// 내 동의 상태
export const getMyConsentsApi = () => apiFetch<MyConsentsDTO>("/consents/me")

// 동의 / 거부 / 철회 (보낸 항목만 바뀐다)
export const updateMyConsentsApi = (items: ConsentItemRequestDTO[]) =>
    apiFetch<MyConsentsDTO>("/consents/me", {
        method: "POST",
        body: JSON.stringify({ items })
    })
