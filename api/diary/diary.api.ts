import { apiFetch } from "@/lib/api"
import {
    DiaryCreateRequestDTO,
    DiaryCreateResponseDTO,
    DiaryDTO,
    DiaryHomeDTO,
    DiaryPageDTO,
    DiaryUpdateRequestDTO
} from "@/types/diary/diary.type"

// 일기 화면 (인사말, 이번 주 기록, 지난 일기)
export const getDiaryHomeApi = () => apiFetch<DiaryHomeDTO>("/diaries/home")

// 일기 목록 (최신 날짜순, month: "YYYY-MM"이면 해당 월만)
export const getDiariesApi = (offset: number, limit: number, month?: string) => {
    const params = new URLSearchParams({ offset: String(offset), limit: String(limit) })
    if (month) params.set("month", month)
    return apiFetch<DiaryPageDTO>(`/diaries?${params}`)
}

// 일기 상세
export const getDiaryApi = (diaryId: string) =>
    apiFetch<DiaryDTO>(`/diaries/${encodeURIComponent(diaryId)}`)

// 일기 작성
export const createDiaryApi = (dto: DiaryCreateRequestDTO) =>
    apiFetch<DiaryCreateResponseDTO>("/diaries", {
        method: "POST",
        body: JSON.stringify(dto)
    })

// 일기 수정
export const updateDiaryApi = (diaryId: string, dto: DiaryUpdateRequestDTO) =>
    apiFetch<DiaryDTO>(`/diaries/${encodeURIComponent(diaryId)}`, {
        method: "PATCH",
        body: JSON.stringify(dto)
    })

// 일기 삭제
export const deleteDiaryApi = (diaryId: string) =>
    apiFetch<null>(`/diaries/${encodeURIComponent(diaryId)}`, { method: "DELETE" })
