import { Fragment, ReactNode } from 'react';
import Head from 'next/head';
import { EducationSection } from '../education';
import { EtcSection } from '../etc';
import { ExperienceSection } from '../experience';
import { FooterSection } from '../footer';
import { HighlightSection } from '../highlight';
import { IntroduceSection } from '../introduce';
import { TestimonialSection } from '../testimonial';
import { OpenSourceSection } from '../openSource';
import { PresentationSection } from '../presentation';
import { ProfileSection } from '../profile';
import { ProjectSection } from '../project';
import { SkillSection } from '../skill';
import { FloatingNav } from '../nav/FloatingNav';
import { DarkModeToggle } from '../common/DarkModeToggle';
import { PrintButton } from '../common/PrintButton';
import { ResumePayload } from '../../payload';
import { ArticleSection } from '../article';
import { SectionKey } from '../../types/global';

/** 섹션 키 → ReactNode 매핑 */
function getSectionMap(Payload: ResumePayload): Record<SectionKey, ReactNode> {
  return {
    highlight: <HighlightSection payload={Payload.highlight} />,
    experience: <ExperienceSection payload={Payload.experience} />,
    project: <ProjectSection payload={Payload.project} />,
    skill: <SkillSection payload={Payload.skill} />,
    openSource: <OpenSourceSection payload={Payload.openSource} />,
    presentation: <PresentationSection payload={Payload.presentation} />,
    article: <ArticleSection payload={Payload.article} />,
    education: <EducationSection payload={Payload.education} />,
    testimonial: <TestimonialSection payload={Payload.testimonial} />,
    introduce: <IntroduceSection payload={Payload.introduce} />,
    etc: <EtcSection payload={Payload.etc} />,
  };
}

/** 기본 섹션 순서 (Profile, Footer 제외) */
const DEFAULT_SECTION_ORDER: SectionKey[] = [
  'highlight',
  'experience',
  'project',
  'skill',
  'openSource',
  'presentation',
  'article',
  'education',
  'testimonial',
  'introduce',
  'etc',
];

/**
 * 최종 섹션 순서를 계산한다.
 * customOrder에 없는 섹션은 기본 순서대로 뒤에 추가된다.
 */
function getSectionOrder(customOrder?: SectionKey[]): SectionKey[] {
  if (!customOrder || customOrder.length === 0) return DEFAULT_SECTION_ORDER;
  const unique = [...new Set(customOrder)];
  const remaining = DEFAULT_SECTION_ORDER.filter((key) => !unique.includes(key));
  return [...unique, ...remaining];
}

/** 이력서 한 벌을 그린다. 어떤 버전(PM용·개발자용)인지는 payload로 정한다. */
export function ResumePage({ payload: Payload }: { payload: ResumePayload }) {
  const { seo } = Payload._global;
  const sectionMap = getSectionMap(Payload);
  const sectionOrder = getSectionOrder(Payload._global.sectionOrder);

  return (
    <>
      <Head>
        <title>{Payload._global.headTitle}</title>
        <link rel="shortcut icon" href={Payload._global.favicon} />
        {/* 검색엔진 노출을 원하면 아래 줄을 지운다. */}
        <meta name="robots" content="noindex, nofollow" />
        {seo.description && <meta name="description" content={seo.description} />}
        {seo.openGraph?.title && <meta property="og:title" content={seo.openGraph.title} />}
        {seo.openGraph?.description && (
          <meta property="og:description" content={seo.openGraph.description} />
        )}
        {seo.openGraph?.type && <meta property="og:type" content={seo.openGraph.type} />}
        {seo.openGraph?.images?.[0]?.url && (
          <meta property="og:image" content={seo.openGraph.images[0].url} />
        )}
        {seo.openGraph?.profile?.firstName && (
          <meta property="profile:first_name" content={seo.openGraph.profile.firstName} />
        )}
        {seo.openGraph?.profile?.lastName && (
          <meta property="profile:last_name" content={seo.openGraph.profile.lastName} />
        )}
        {seo.openGraph?.profile?.username && (
          <meta property="profile:username" content={seo.openGraph.profile.username} />
        )}
        {Payload._global.jsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'ProfilePage',
                mainEntity: {
                  '@type': 'Person',
                  name: Payload._global.jsonLd.name,
                  jobTitle: Payload._global.jsonLd.jobTitle,
                  worksFor: {
                    '@type': 'Organization',
                    name: Payload._global.jsonLd.worksFor,
                  },
                  url: Payload._global.jsonLd.url,
                  ...(Payload._global.jsonLd.sameAs && { sameAs: Payload._global.jsonLd.sameAs }),
                  ...(Payload._global.jsonLd.knowsAbout && {
                    knowsAbout: Payload._global.jsonLd.knowsAbout,
                  }),
                },
              }).replace(/</g, '\\u003c'),
            }}
          />
        )}
      </Head>
      <FloatingNav />
      <DarkModeToggle />
      <PrintButton />
      <main>
        <div className="resume-container">
          <ProfileSection payload={Payload.profile} />
          {sectionOrder.map((key) => (
            <Fragment key={key}>{sectionMap[key]}</Fragment>
          ))}
          <FooterSection payload={Payload.footer} />
        </div>
      </main>
    </>
  );
}
