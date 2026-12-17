import { GlobalPayload } from '../types/global';

// GitHub Pages 하위 경로(/resume)에서 서비스되므로 public 파일은 경로를 포함해 적는다.
const favicon = '/resume/favicon.ico';

const title = '정우재 이력서 — Android Developer · Technical PM';
const description = '10년차 안드로이드 개발자이자 기술 PM 정우재의 이력서입니다.';

export const _global: GlobalPayload = {
  favicon,
  headTitle: title,
  seo: {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'profile',
      profile: {
        firstName: 'Woojae',
        lastName: 'Jeong',
      },
    },
  },
  sectionOrder: ['introduce', 'highlight', 'experience', 'project', 'skill', 'education', 'etc'],
};
