import favicon from '../asset/favicon.ico';
import { IGlobal } from '../component/common/IGlobal';

const title = '정우재 이력서 — Android Developer · Technical PM';
const description = '10년차 안드로이드 개발자이자 기술 PM 정우재의 이력서입니다.';

export const _global: IGlobal.Payload = {
  favicon,
  headTitle: title,
  seo: {
    title,
    description,
    // 검색엔진 노출을 원하면 아래 두 줄을 지운다.
    noindex: true,
    nofollow: true,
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
};
