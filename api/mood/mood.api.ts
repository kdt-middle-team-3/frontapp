import { apiFetch } from "@/lib/api"
import { MoodRecordDetailDTO, MoodRecordDTO, MoodRecordSaveDTO } from "@/types/mood/mood.type"

// 날짜별 마음 기록
export const getMoodRecordApi = (day: string) =>
    apiFetch<MoodRecordDetailDTO>(`/mood-records/days/${encodeURIComponent(day)}`)

// 마음 기록하기 (하루 1건, 오늘부터 7일 전까지)
export const createMoodRecordApi = (recordDate: string, dto: MoodRecordSaveDTO) =>
    apiFetch<MoodRecordDTO>("/mood-records", {
        method: "POST",
        body: JSON.stringify({ recordDate, ...dto })
    })

// 마음 기록 수정 (보낸 값만 바뀐다)
export const updateMoodRecordApi = (emotionId: number, dto: MoodRecordSaveDTO) =>
    apiFetch<MoodRecordDTO>(`/mood-records/${emotionId}`, {
        method: "PATCH",
        body: JSON.stringify(dto)
    })
