const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"]

// 오늘 날짜 "YYYY-MM-DD" (백엔드와 같은 한국 시간 기준)
export const todayKst = () =>
    new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date())

// "YYYY-MM-DD"의 요일
export const weekdayOf = (date: string) => WEEKDAYS[new Date(`${date}T00:00:00Z`).getUTCDay()]

// "2026-11-19" -> "11월 19일 (목)", 올해가 아니면 연도를 붙인다
export const formatDiaryDate = (date: string, today: string) => {
    const [year, month, day] = date.split("-").map(Number)
    const prefix = date.slice(0, 4) === today.slice(0, 4) ? "" : `${year}년 `
    return `${prefix}${month}월 ${day}일 (${weekdayOf(date)})`
}

// from부터 to까지 지난 날수
export const daysBetween = (from: string, to: string) =>
    (Date.parse(to) - Date.parse(from)) / (1000 * 60 * 60 * 24)
