// 백엔드 app/enums/user_enum.py 기준
export type UserRole = "patient" | "doctor"
export type UserSocialProvider = "kakao" | "naver" | "google"
export type UserGender = "male" | "female"

// 회원 정보 응답 (백엔드 UserResponseDTO 기준)
export interface MemberDTO {
    id: number;
    email: string;
    nickname: string | null;
    role: UserRole;
    socialProvider: UserSocialProvider;
    name: string | null;
    gender: UserGender | null;
    birthDate: string | null; // "YYYY-MM-DD"
    doctorId: number | null;
    pointBalance: number;
    createdAt: string; // ISO 8601
}

// 추가 정보 입력 요청 (백엔드 UserUpdateDTO 기준, 보낸 값만 수정)
export interface JoinAdditionalRequestDTO {
    nickname?: string; // 최대 50자
    name?: string; // 최대 50자
    gender?: UserGender;
    birthDate?: string; // "YYYY-MM-DD"
}

// 프로필 이미지 변경 요청
export interface ProfileUpdateRequestDTO {
    id: number;
    file: File;
}
