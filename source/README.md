# 이력서 소스

[resume-nextjs](https://github.com/uyu423/resume-nextjs) v2(MIT, Yu Yongwoo) 템플릿 기반입니다.

## 내용 수정

`payload/` 폴더의 파일만 고치면 됩니다. 이력서는 두 벌입니다.

| 주소 | 내용 |
| --- | --- |
| `/resume/`, `/resume/resume_pm` | PM 관점 — `payload/*.ts` |
| `/resume/resume_dev` | 개발자 관점 — `payload/dev/*.ts`. 학력 · 자격증 · 푸터만 PM용과 공유 |

| 파일 | 내용 |
| --- | --- |
| `profile.ts` | 이름, 직함, 연락처, 상단 핵심 수치 |
| `introduce.ts` | 자기소개 |
| `highlight.ts` | 일하는 방식 카드 4개 |
| `experience.ts` | 경력 |
| `project.ts` | 프로젝트 |
| `skill.ts` | 기술 |
| `education.ts`, `etc.ts` | 학력, 자격증 |

## 빌드와 배포

```bash
npm ci
npm run build          # docs/ 폴더에 정적 파일 생성
```

이 저장소는 GitHub Pages가 `main` 브랜치의 `/ (root)`를 보도록 설정돼 있어서, 빌드 결과를 저장소 루트로 복사해 커밋해야 반영됩니다.

```bash
# source/ 폴더에서 실행
rm -rf ../_next && cp -r docs/. ../
```

저장소 이름이나 주소가 바뀌면 `package.json`의 `homepage`와 `payload/_global.ts`의 favicon 경로를 함께 고쳐야 합니다.

## 템플릿에서 바꾼 점

- 프로필 사진과 공지 문구를 선택 항목으로 변경
- 폰트를 Pretendard 하나로 통일 (Sora, Parisienne 제거)
- 수치 4개, 하이라이트 카드 4개에 맞춘 그리드
- 자격증 섹션 제목과 연도만 있는 날짜 지원
- 검색엔진 비노출(`noindex`) 메타 태그 추가
