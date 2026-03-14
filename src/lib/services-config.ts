// MCP service configuration - defines available services and their credential fields

export interface ServiceFieldConfig {
  name: string;
  label: string;
  labelKo: string;
  type: 'text' | 'password' | 'url';
  placeholder: string;
  required: boolean;
}

export interface ServiceConfig {
  id: string;
  name: string;
  nameKo: string;
  description: string;
  descriptionKo: string;
  icon: string;
  authType: 'oauth' | 'api-key'; // OAuth = 클릭 연결, API Key = 수동 입력
  apiKeyUrl: string; // URL to create API key
  docsUrl?: string; // Documentation URL (optional)
  fields: ServiceFieldConfig[];
}

export const SERVICES: ServiceConfig[] = [
  {
    id: 'github',
    name: 'GitHub',
    nameKo: 'GitHub',
    description: 'Create issues, manage repos, pull requests',
    descriptionKo: '이슈 생성, 레포지토리 관리, 풀 리퀘스트',
    icon: 'GH',
    authType: 'oauth',
    apiKeyUrl: 'https://github.com/settings/tokens/new',
    docsUrl: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token',
    fields: [
      {
        name: 'token',
        label: 'Personal Access Token',
        labelKo: '개인 액세스 토큰',
        type: 'password',
        placeholder: 'ghp_xxxxxxxxxxxxxxxxxxxx',
        required: true,
      },
    ],
  },
  {
    id: 'slack',
    name: 'Slack',
    nameKo: 'Slack',
    description: 'Send messages, manage channels, team communication',
    descriptionKo: '메시지 전송, 채널 관리, 팀 커뮤니케이션',
    icon: 'SL',
    authType: 'oauth',
    apiKeyUrl: 'https://api.slack.com/apps',
    docsUrl: 'https://api.slack.com/authentication/token-types',
    fields: [
      {
        name: 'token',
        label: 'Bot User OAuth Token',
        labelKo: '봇 사용자 OAuth 토큰',
        type: 'password',
        placeholder: 'xoxb-xxxxxxxxxxxx-xxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxx',
        required: true,
      },
    ],
  },
  {
    id: 'notion',
    name: 'Notion',
    nameKo: 'Notion',
    description: 'Create pages, manage databases, organize notes',
    descriptionKo: '페이지 생성, 데이터베이스 관리, 노트 정리',
    icon: 'NT',
    authType: 'oauth',
    apiKeyUrl: 'https://www.notion.so/my-integrations',
    docsUrl: 'https://developers.notion.com/docs/create-a-notion-integration',
    fields: [
      {
        name: 'token',
        label: 'Internal Integration Token',
        labelKo: '내부 통합 토큰',
        type: 'password',
        placeholder: 'secret_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        required: true,
      },
    ],
  },
  {
    id: 'linear',
    name: 'Linear',
    nameKo: 'Linear',
    description: 'Create issues, manage sprints, track progress',
    descriptionKo: '이슈 생성, 스프린트 관리, 진행 상황 추적',
    icon: 'LN',
    authType: 'oauth',
    apiKeyUrl: 'https://linear.app/settings/api',
    docsUrl: 'https://developers.linear.app/docs/graphql/working-with-the-graphql-api',
    fields: [
      {
        name: 'token',
        label: 'API Key',
        labelKo: 'API 키',
        type: 'password',
        placeholder: 'lin_api_xxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        required: true,
      },
    ],
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    nameKo: 'GitLab',
    description: 'Manage repos, merge requests, CI/CD pipelines',
    descriptionKo: '레포지토리 관리, 머지 리퀘스트, CI/CD 파이프라인',
    icon: 'GL',
    authType: 'oauth',
    apiKeyUrl: 'https://gitlab.com/-/profile/personal_access_tokens',
    docsUrl: 'https://docs.gitlab.com/ee/user/profile/personal_access_tokens.html',
    fields: [
      {
        name: 'token',
        label: 'Personal Access Token',
        labelKo: '개인 액세스 토큰',
        type: 'password',
        placeholder: 'glpat-xxxxxxxxxxxxxxxxxxxx',
        required: true,
      },
      {
        name: 'url',
        label: 'GitLab URL (optional)',
        labelKo: 'GitLab URL (선택)',
        type: 'url',
        placeholder: 'https://gitlab.com',
        required: false,
      },
    ],
  },
  {
    id: 'jira',
    name: 'Jira',
    nameKo: 'Jira',
    description: 'Create and update tickets, manage projects',
    descriptionKo: '티켓 생성 및 수정, 프로젝트 관리',
    icon: 'JR',
    authType: 'oauth',
    apiKeyUrl: 'https://id.atlassian.com/manage-profile/security/api-tokens',
    docsUrl: 'https://support.atlassian.com/atlassian-account/docs/manage-api-tokens-for-your-atlassian-account/',
    fields: [
      {
        name: 'domain',
        label: 'Jira Domain',
        labelKo: 'Jira 도메인',
        type: 'url',
        placeholder: 'your-org.atlassian.net',
        required: true,
      },
      {
        name: 'email',
        label: 'Email',
        labelKo: '이메일',
        type: 'text',
        placeholder: 'user@example.com',
        required: true,
      },
      {
        name: 'token',
        label: 'API Token',
        labelKo: 'API 토큰',
        type: 'password',
        placeholder: 'Your Jira API token',
        required: true,
      },
    ],
  },
  {
    id: 'sentry',
    name: 'Sentry',
    nameKo: 'Sentry',
    description: 'Error tracking, performance monitoring, alerts',
    descriptionKo: '에러 추적, 성능 모니터링, 알림',
    icon: 'ST',
    authType: 'api-key',
    apiKeyUrl: 'https://sentry.io/settings/account/api/auth-tokens/',
    docsUrl: 'https://docs.sentry.io/api/auth/',
    fields: [
      {
        name: 'token',
        label: 'Auth Token',
        labelKo: '인증 토큰',
        type: 'password',
        placeholder: 'sntrys_xxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        required: true,
      },
      {
        name: 'organization',
        label: 'Organization Slug',
        labelKo: '조직 슬러그',
        type: 'text',
        placeholder: 'your-org',
        required: true,
      },
    ],
  },
  {
    id: 'trello',
    name: 'Trello',
    nameKo: 'Trello',
    description: 'Manage boards, create cards, organize tasks',
    descriptionKo: '보드 관리, 카드 생성, 작업 정리',
    icon: 'TR',
    authType: 'oauth',
    apiKeyUrl: 'https://trello.com/power-ups/admin',
    docsUrl: 'https://developer.atlassian.com/cloud/trello/guides/rest-api/api-introduction/',
    fields: [
      {
        name: 'apiKey',
        label: 'API Key',
        labelKo: 'API 키',
        type: 'password',
        placeholder: 'Your Trello API key',
        required: true,
      },
      {
        name: 'token',
        label: 'Token',
        labelKo: '토큰',
        type: 'password',
        placeholder: 'Your Trello token',
        required: true,
      },
    ],
  },
  {
    id: 'figma',
    name: 'Figma',
    nameKo: 'Figma',
    description: 'Access design files, components, and styles',
    descriptionKo: '디자인 파일, 컴포넌트, 스타일 접근',
    icon: 'FG',
    authType: 'api-key',
    apiKeyUrl: 'https://www.figma.com/developers/api#access-tokens',
    docsUrl: 'https://www.figma.com/developers/api#authentication',
    fields: [
      {
        name: 'token',
        label: 'Personal Access Token',
        labelKo: '개인 액세스 토큰',
        type: 'password',
        placeholder: 'figd_xxxxxxxxxxxxxxxxxxxx',
        required: true,
      },
    ],
  },
  {
    id: 'googlecalendar',
    name: 'Google Calendar',
    nameKo: 'Google 캘린더',
    description: 'Create events, manage calendar, schedule meetings',
    descriptionKo: '이벤트 생성, 캘린더 관리, 회의 예약',
    icon: 'GC',
    authType: 'oauth',
    apiKeyUrl: 'https://console.cloud.google.com/apis/credentials',
    docsUrl: 'https://developers.google.com/calendar/api/guides/auth',
    fields: [
      {
        name: 'access_token',
        label: 'OAuth Access Token',
        labelKo: 'OAuth 액세스 토큰',
        type: 'password',
        placeholder: 'ya29.xxxxxxxxxxxxxxxxxxxx',
        required: true,
      },
    ],
  },
];

export function getServiceConfig(serviceId: string): ServiceConfig | undefined {
  return SERVICES.find((s) => s.id === serviceId);
}
