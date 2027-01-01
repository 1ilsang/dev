import type { Activity } from '~/about/activity/models';
import { ActivityType } from '~/about/activity/models';

export const seminar: Activity[] = [
  {
    name: '[Figma 웨비나] 우아한형제들, AI 시대에 디자인과 개발을 잇다',
    url: 'https://fig-events.figma.com/developer-field-guide-customer-spotlight-kr/',
    startDate: 1794290400000, // 2026.11.10 15:00
    endDate: 1794294000000, // 2026.11.10 16:00
  },
  {
    name: '[스마일게이트 모닥쉐어] AI 시대, 디자인시스템은 어떻게 살아가는가?',
    url: 'https://blog.naver.com/smileconnector/224305967446',
    startDate: 1780050600000, // 2026.05.29 19:30
    endDate: 1780057800000, // 2026.05.29 21:30
  },
  {
    name: '[우아콘] 당연해진 디자인시스템, 그다음 이야기: AST와 MCP로 여는 미래',
    url: 'https://youtu.be/HTHcsVgI_CM?si=xlzjPrnO1O8qhLHl&t=866',
    startDate: 1761634200000, // 2025.10.28 15:50
    endDate: 1761636600000, // 2025.10.28 16:30
  },
  {
    name: '우아콘 이그나이트 - 오픈소스 참여 경험',
    url: '/post/2024-woowa-ignite',
    startDate: 1730214000000, // 2024.10.28 15:50
    endDate: 1730214000000, // 2024.10.28 16:30
  },
  {
    name: '모여봐요 오픈소스의 숲',
    url: '/post/geultto8-open-source-seminar',
    startDate: 1693567800000, // 2023.09.01 15:50
    endDate: 1693567800000, // 2023.09.01 16:30
  },
].map((activity) => ({ ...activity, type: ActivityType.seminar }));
