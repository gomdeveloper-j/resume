# 정우재 이력서

[resume-nextjs](https://github.com/uyu423/resume-nextjs)(MIT, Yu Yongwoo) 템플릿으로 만든 웹 이력서입니다.

## 내용 수정

`payload/` 폴더의 파일만 고치면 됩니다.

| 파일 | 내용 |
| --- | --- |
| `profile.ts` | 이름, 직함, 연락처 |
| `highlight.ts` | 상단 핵심 수치 4개 |
| `introduce.ts` | 자기소개 |
| `skill.ts` | 기술 |
| `experience.ts` | 경력 |
| `project.ts` | 프로젝트 |
| `education.ts`, `etc.ts` | 학력, 자격증 |

## 배포 (GitHub Pages)

1. `package.json`의 `homepage`를 실제 주소로 맞춥니다. 지금은 `https://gomdeveloper-j.github.io/resume`입니다. 저장소 이름이 다르면 꼭 바꿔야 스타일과 폰트가 깨지지 않습니다.
2. `npm run export`를 실행하면 `docs/` 폴더에 정적 파일이 만들어집니다. (Node 20 권장)
3. 저장소 **Settings → Pages**에서 Branch를 `main`, 폴더를 `/docs`로 지정합니다.

## 템플릿에서 바꾼 점

- 프로필 사진과 안내 문구를 선택 항목으로 변경, 직함(`role`) 추가
- 상단 핵심 수치(`highlight`) 섹션 추가
- 자기소개 문단에 소제목 지원
- 폰트를 Pretendard 하나로 통일하고 저장소에 포함 (외부 폰트 CDN 미사용)
- 자격증 섹션 제목과 연도만 있는 날짜 지원
