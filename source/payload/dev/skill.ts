import { SkillPayload } from '../../types/skill';

// 분류와 항목은 피그마 이력서 SKILLS 그대로다.
const skill: SkillPayload = {
  disable: false,
  skills: [
    {
      category: 'Android 앱 개발',
      items: [
        { title: 'Kotlin' },
        { title: 'Jetpack Compose' },
        { title: 'Coroutines' },
        { title: 'Hilt' },
      ],
    },
    {
      category: '앱 구조 설계 및 안정성 개선',
      items: [{ title: 'Clean Architecture' }, { title: 'MVVM' }, { title: 'Multi-Module' }],
    },
    {
      category: '하드웨어 연동',
      items: [{ title: 'BLE' }, { title: 'Wi-Fi' }, { title: 'QR Scan' }, { title: 'MQTT' }],
    },
    {
      category: '앱 배포 및 운영',
      items: [
        { title: 'Google Play' },
        { title: 'App Store' },
        { title: 'Fastlane' },
        { title: 'Crashlytics' },
        { title: 'Datadog' },
      ],
    },
    {
      category: '협업 및 태스크 관리',
      items: [
        { title: 'Git' },
        { title: 'GitLab' },
        { title: 'Jira' },
        { title: 'Confluence' },
        { title: 'Figma' },
        { title: 'Claude Code' },
      ],
    },
    {
      category: '기타 개발 경험',
      items: [{ title: 'Java' }, { title: 'Swift' }, { title: 'React' }, { title: 'Spring Boot' }],
    },
  ],
};

export default skill;
