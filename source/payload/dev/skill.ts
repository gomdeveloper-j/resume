import { SkillPayload } from '../../types/skill';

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
        { title: 'Room' },
      ],
    },
    {
      category: '앱 구조 설계 · 안정성',
      items: [
        { title: 'Clean Architecture' },
        { title: 'MVVM' },
        { title: 'Multi-Module' },
        { title: 'Gradle Convention Plugin' },
        { title: 'R8' },
      ],
    },
    {
      category: '하드웨어 연동',
      items: [
        { title: 'BLE' },
        { title: 'Wi-Fi' },
        { title: 'QR Scan' },
        { title: 'MQTT' },
        { title: 'WebRTC' },
        { title: 'AOSP' },
      ],
    },
    {
      category: '앱 배포 · 운영',
      items: [
        { title: 'Google Play' },
        { title: 'App Store' },
        { title: 'Fastlane' },
        { title: 'Crashlytics' },
        { title: 'Datadog' },
      ],
    },
    {
      category: '보안',
      items: [{ title: 'Play Integrity' }, { title: '루팅 · Frida 탐지' }, { title: 'DB 암호화' }],
    },
    {
      category: '협업 · 태스크 관리',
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
      items: [
        { title: 'Java' },
        { title: 'Swift' },
        { title: 'Flutter' },
        { title: 'React' },
        { title: 'Spring Boot' },
        { title: 'Embedded C' },
      ],
    },
  ],
};

export default skill;
