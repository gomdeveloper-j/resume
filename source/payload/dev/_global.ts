import { GlobalPayload } from '../../types/global';
import { _global as base } from '../_global';

const title = '정우재 이력서 — Android Developer';
const description =
  '운영 중인 앱의 구조와 배포를 책임지는 10년차 안드로이드 개발자 정우재의 이력서입니다.';

export const _global: GlobalPayload = {
  ...base,
  headTitle: title,
  seo: {
    ...base.seo,
    title,
    description,
    openGraph: { ...base.seo.openGraph, title, description },
  },
  sectionOrder: ['introduce', 'highlight', 'experience', 'skill', 'project', 'education', 'etc'],
};
