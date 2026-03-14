# 기여 가이드 / Contributing Guide

MCP Agent Platform 프로젝트에 기여해주셔서 감사합니다! 🎉

---

## 📋 목차 / Table of Contents

1. [행동 강령](#행동-강령--code-of-conduct)
2. [시작하기](#시작하기--getting-started)
3. [개발 환경 설정](#개발-환경-설정--development-setup)
4. [기여 방법](#기여-방법--how-to-contribute)
5. [코드 스타일](#코드-스타일--code-style)
6. [커밋 메시지](#커밋-메시지--commit-messages)
7. [Pull Request](#pull-request)
8. [이슈 작성](#이슈-작성--creating-issues)

---

## 🤝 행동 강령 / Code of Conduct

### 우리의 약속

이 프로젝트에 참여하는 모든 사람들은:
- **존중**: 다른 기여자들을 존중합니다
- **포용**: 다양성을 환영합니다
- **건설적**: 건설적인 피드백을 제공합니다
- **협력**: 함께 문제를 해결합니다

### 금지 사항

- 괴롭힘, 차별, 혐오 발언
- 개인 정보 공개
- 스팸, 광고성 콘텐츠

---

## 🚀 시작하기 / Getting Started

### 필수 요구사항

- **Node.js**: 18.x 이상
- **npm**: 9.x 이상
- **Git**: 2.x 이상
- **Supabase 계정**: https://supabase.com (무료)

### 저장소 클론

```bash
git clone https://github.com/YOUR_USERNAME/mcp-agent-platform.git
cd mcp-agent-platform
```

---

## 💻 개발 환경 설정 / Development Setup

### 1. 의존성 설치

```bash
npm install
```

### 2. Supabase 프로젝트 생성

1. https://supabase.com 접속
2. "New Project" 클릭
3. 프로젝트 생성 후 Settings → API에서 자격증명 복사

### 3. 환경 변수 설정

`.env.local` 파일 생성:

```bash
cp .env.example .env.local
```

다음 값 입력:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
MASTER_KEK=<generate-with-node>
```

**MASTER_KEK 생성**:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. 데이터베이스 마이그레이션

Supabase Dashboard → SQL Editor:
```sql
-- supabase/migrations/001_create_tables.sql 내용 복사 & 실행
```

### 5. 개발 서버 시작

```bash
npm run dev
```

접속: http://localhost:3000/ko

### 6. 타입 체크

```bash
npm run type-check
```

### 7. Lint

```bash
npm run lint
```

---

## 🎯 기여 방법 / How to Contribute

### 1. 이슈 확인

기여하기 전에:
- [Issues](https://github.com/YOUR_USERNAME/mcp-agent-platform/issues)에서 작업할 이슈 찾기
- 중복 여부 확인
- 담당자 없는 이슈 선택

### 2. 브랜치 생성

```bash
# 최신 main 가져오기
git checkout main
git pull origin main

# 새 브랜치 생성
git checkout -b feature/your-feature-name
```

**브랜치 네이밍**:
- `feature/`: 새 기능 (예: `feature/add-slack-integration`)
- `fix/`: 버그 수정 (예: `fix/login-error`)
- `docs/`: 문서 (예: `docs/update-readme`)
- `refactor/`: 리팩토링 (예: `refactor/encryption-module`)
- `test/`: 테스트 (예: `test/add-api-tests`)

### 3. 코드 작성

- 기존 코드 스타일 따르기
- 타입 안전성 유지 (TypeScript)
- 주석 추가 (복잡한 로직)
- 테스트 작성 (가능하면)

### 4. 커밋

```bash
git add .
git commit -m "feat: add Slack MCP integration"
```

### 5. 푸시

```bash
git push origin feature/your-feature-name
```

### 6. Pull Request 생성

GitHub에서:
1. "Compare & pull request" 클릭
2. PR 템플릿 작성
3. 리뷰어 지정 (선택)
4. "Create pull request" 클릭

---

## 📝 코드 스타일 / Code Style

### TypeScript

**타입 명시**:
```typescript
// ✅ Good
function createUser(email: string, password: string): Promise<User> {
  // ...
}

// ❌ Bad
function createUser(email, password) {
  // ...
}
```

**async/await 사용**:
```typescript
// ✅ Good
async function fetchData() {
  const response = await fetch(url);
  return await response.json();
}

// ❌ Bad
function fetchData() {
  return fetch(url).then(res => res.json());
}
```

### React Components

**함수형 컴포넌트**:
```typescript
// ✅ Good
export default function MyComponent({title}: {title: string}) {
  return <h1>{title}</h1>;
}

// ❌ Bad (Class Component)
class MyComponent extends React.Component {
  render() {
    return <h1>{this.props.title}</h1>;
  }
}
```

**Hooks 사용**:
```typescript
// ✅ Good
const [state, setState] = useState<string>('');

// ❌ Bad
this.state = {state: ''};
```

### 파일 네이밍

- **컴포넌트**: PascalCase (예: `ConnectionCard.tsx`)
- **유틸리티**: camelCase (예: `encryption.ts`)
- **페이지**: kebab-case 또는 [...] (예: `[locale]/page.tsx`)

### 들여쓰기

- **2 spaces** (no tabs)
- Prettier 설정 사용

---

## 💬 커밋 메시지 / Commit Messages

### Conventional Commits

형식:
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type

| Type | 설명 | 예시 |
|------|------|------|
| `feat` | 새 기능 | `feat: add Slack integration` |
| `fix` | 버그 수정 | `fix: resolve login error` |
| `docs` | 문서 | `docs: update API documentation` |
| `style` | 코드 스타일 | `style: format code with Prettier` |
| `refactor` | 리팩토링 | `refactor: simplify encryption logic` |
| `test` | 테스트 | `test: add unit tests for query parser` |
| `chore` | 기타 | `chore: update dependencies` |

### 예시

**Good**:
```
feat(mcp): add Slack MCP service integration

- Add Slack MCP client
- Add Slack credentials validation
- Update query parser with Slack keywords
- Add Slack to services config

Closes #123
```

**Bad**:
```
update code
```

### Co-Authoring

팀 작업 시:
```
feat: implement user dashboard

Co-Authored-By: John Doe <john@example.com>
Co-Authored-By: Jane Smith <jane@example.com>
```

---

## 🔍 Pull Request

### PR 템플릿

```markdown
## 설명 / Description
간단한 변경사항 요약

## 변경 사항 / Changes
- [ ] 새 기능 추가
- [ ] 버그 수정
- [ ] 문서 업데이트
- [ ] 리팩토링

## 테스트 / Testing
- [ ] 로컬에서 테스트 완료
- [ ] 타입 체크 통과
- [ ] Lint 통과
- [ ] 새 테스트 추가

## 스크린샷 / Screenshots
(UI 변경 시 첨부)

## 관련 이슈 / Related Issues
Closes #123
```

### PR 체크리스트

제출 전 확인:
- [ ] 코드가 빌드됨 (`npm run build`)
- [ ] 타입 체크 통과 (`npm run type-check`)
- [ ] Lint 통과 (`npm run lint`)
- [ ] 커밋 메시지가 Conventional Commits 형식
- [ ] PR 제목이 명확함
- [ ] 관련 이슈 링크됨

### 리뷰 프로세스

1. **자동 체크**: GitHub Actions가 자동으로 빌드/테스트
2. **코드 리뷰**: 유지관리자가 코드 리뷰
3. **피드백**: 필요 시 수정 요청
4. **승인**: 리뷰어 승인 후 병합

---

## 🐛 이슈 작성 / Creating Issues

### 버그 리포트

```markdown
**버그 설명 / Bug Description**
간단한 버그 설명

**재현 단계 / Steps to Reproduce**
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

**예상 동작 / Expected Behavior**
무엇이 일어나야 하는지

**실제 동작 / Actual Behavior**
실제로 일어난 일

**스크린샷 / Screenshots**
(첨부)

**환경 / Environment**
- OS: [e.g. macOS 13.0]
- Browser: [e.g. Chrome 120]
- Node.js: [e.g. 20.10.0]

**추가 정보 / Additional Context**
기타 정보
```

### 기능 요청

```markdown
**기능 설명 / Feature Description**
원하는 기능 설명

**동기 / Motivation**
왜 이 기능이 필요한지

**제안 구현 / Proposed Implementation**
구현 아이디어 (선택)

**대안 / Alternatives**
고려한 다른 방법

**추가 정보 / Additional Context**
기타 정보
```

---

## 🧪 테스트 작성 / Writing Tests

### Unit Test 예시

```typescript
// src/lib/__tests__/encryption.test.ts
import {encrypt, decrypt} from '../encryption';

describe('Encryption', () => {
  it('should encrypt and decrypt correctly', async () => {
    const plaintext = 'secret data';
    const key = 'test-key';

    const {encrypted, iv} = await encrypt(plaintext, key);
    const decrypted = await decrypt(encrypted, key, iv);

    expect(decrypted).toBe(plaintext);
  });
});
```

### 테스트 실행

```bash
npm test
```

---

## 📦 새 MCP 서비스 추가 / Adding New MCP Service

### 1. Services Config 업데이트

`src/lib/services-config.ts`:
```typescript
export const SERVICES_CONFIG = {
  // ...
  slack: {
    name: 'Slack',
    description: 'Slack workspace integration',
    credentialsFormat: {
      token: 'xoxb-your-bot-token',
      workspace: 'your-workspace-id'
    }
  }
};
```

### 2. Query Parser 업데이트

`src/lib/query-parser.ts`:
```typescript
const SERVICE_KEYWORDS: Record<string, string[]> = {
  // ...
  slack: [
    'slack', 'channel', 'message', 'dm',
    '슬랙', '채널', '메시지'
  ]
};
```

### 3. MCP 클라이언트 구현

`src/lib/mcp-client.ts`:
```typescript
case 'slack':
  return new Client(/* ... */);
```

### 4. 타입 정의 업데이트

`src/lib/db/types.ts`:
```typescript
export type ServiceName =
  | 'github'
  | 'jira'
  | 'figma'
  | 'google-calendar'
  | 'slack'; // 추가
```

### 5. 번역 추가

`messages/ko.json` 및 `messages/en.json`:
```json
{
  "Services": {
    "slack": "Slack"
  }
}
```

### 6. 문서 업데이트

- README.md에 서비스 추가
- USAGE_GUIDE.md에 사용 방법 추가

---

## 🌐 다국어 지원 / Internationalization

### 번역 추가

`messages/ko.json`:
```json
{
  "Dashboard": {
    "newFeature": "새 기능"
  }
}
```

`messages/en.json`:
```json
{
  "Dashboard": {
    "newFeature": "New Feature"
  }
}
```

### 컴포넌트에서 사용

```typescript
import {useTranslations} from 'next-intl';

export default function MyComponent() {
  const t = useTranslations('Dashboard');
  return <h1>{t('newFeature')}</h1>;
}
```

---

## 🎨 UI 컴포넌트 추가 / Adding UI Components

### Tailwind CSS 사용

```tsx
export default function Button({children}: {children: React.ReactNode}) {
  return (
    <button className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-300">
      {children}
    </button>
  );
}
```

### 다크 모드 대응

```tsx
<div className="bg-white dark:bg-zinc-950">
  <h1 className="text-zinc-900 dark:text-zinc-50">Title</h1>
</div>
```

---

## 🔒 보안 주의사항 / Security Considerations

### DO

✅ **환경 변수에 민감 정보 저장**:
```typescript
const apiKey = process.env.API_KEY;
```

✅ **입력 검증**:
```typescript
if (!email || !email.includes('@')) {
  throw new Error('Invalid email');
}
```

✅ **에러 메시지 일반화**:
```typescript
// ✅ Good
throw new Error('Authentication failed');

// ❌ Bad
throw new Error('User not found in database table users');
```

### DON'T

❌ **절대 코드에 직접 키 작성 금지**:
```typescript
// ❌ NEVER DO THIS
const apiKey = 'sk-1234567890abcdef';
```

❌ **민감 정보 로깅 금지**:
```typescript
// ❌ Bad
console.log('Password:', password);
```

❌ **클라이언트에 민감 정보 노출 금지**:
```typescript
// ❌ Bad
return {serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY};
```

---

## 📚 유용한 리소스 / Useful Resources

- [Next.js Docs](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Supabase Docs](https://supabase.com/docs)
- [MCP Protocol](https://modelcontextprotocol.io)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## 🆘 도움 요청 / Getting Help

막혔을 때:
1. [Issues](https://github.com/YOUR_USERNAME/mcp-agent-platform/issues) 검색
2. [Discussions](https://github.com/YOUR_USERNAME/mcp-agent-platform/discussions) 질문
3. Discord/Slack 채널 (향후 추가 예정)

---

## 🎉 감사합니다! / Thank You!

모든 기여는 소중합니다. 함께 더 나은 플랫폼을 만들어갑시다! 💪

---

## 📝 라이선스 / License

기여하신 코드는 프로젝트의 [MIT License](./LICENSE)를 따릅니다.
