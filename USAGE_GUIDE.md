# 사용자 가이드 / User Guide

MCP Agent Platform 사용 방법을 단계별로 안내합니다.

---

## 📖 목차 / Table of Contents

1. [시작하기](#시작하기--getting-started)
2. [회원가입 및 로그인](#회원가입-및-로그인--sign-up--login)
3. [MCP 서비스 연결](#mcp-서비스-연결--connecting-mcp-services)
4. [AI 에이전트 사용](#ai-에이전트-사용--using-ai-agent)
5. [에이전트 설정 관리](#에이전트-설정-관리--managing-agent-configs)
6. [사용량 모니터링](#사용량-모니터링--usage-monitoring)

---

## 🚀 시작하기 / Getting Started

### 접속
- **한국어**: http://localhost:3000/ko (개발) 또는 https://your-app.vercel.app/ko (프로덕션)
- **English**: http://localhost:3000/en (개발) 또는 https://your-app.vercel.app/en (프로덕션)

### 언어 전환
상단 우측의 언어 버튼을 클릭하여 한국어 ↔ English 전환

---

## 🔐 회원가입 및 로그인 / Sign Up & Login

### 이메일/비밀번호로 회원가입

1. **회원가입 페이지 접속**
   - 로그인 페이지 하단의 "회원가입" 링크 클릭
   - 또는 직접 `/auth/signup` 접속

2. **정보 입력**
   - **이메일**: 유효한 이메일 주소 (예: user@example.com)
   - **비밀번호**: 최소 6자 이상 (영문, 숫자 조합 권장)

3. **회원가입 완료**
   - "회원가입" 버튼 클릭
   - 자동으로 로그인되고 대시보드로 이동

### 이메일/비밀번호로 로그인

1. **로그인 페이지 접속**: `/auth/login`
2. **이메일과 비밀번호 입력**
3. **"로그인" 버튼 클릭**

### OAuth 로그인 (Google/GitHub)

1. **로그인 페이지에서 OAuth 버튼 클릭**
   - "Google로 로그인"
   - "GitHub으로 로그인"

2. **OAuth 제공자에서 인증**
   - Google: Google 계정 선택 및 권한 승인
   - GitHub: GitHub 로그인 및 권한 승인

3. **자동 로그인**
   - 승인 후 자동으로 대시보드로 리다이렉트

⚠️ **주의**: OAuth 로그인은 관리자가 설정을 완료한 경우에만 사용 가능합니다. ([OAuth 설정 가이드](./OAUTH_SETUP.md) 참조)

---

## 🔌 MCP 서비스 연결 / Connecting MCP Services

### 지원 서비스
- **GitHub**: 이슈, PR, 저장소 관리
- **Jira**: 티켓 생성, 상태 업데이트
- **Figma**: 디자인 파일 조회
- **Google Calendar**: 일정 조회 및 생성

### 연결 추가하기

1. **Connections 페이지 접속**
   - 대시보드 → **Connections** 메뉴 클릭
   - 또는 `/dashboard/connections` 접속

2. **"Add Connection" 버튼 클릭**

3. **서비스 선택**
   - 드롭다운에서 연결할 서비스 선택
   - 예: GitHub, Jira, Figma, Google Calendar

4. **자격증명 입력**

#### GitHub 자격증명 예시:
```json
{
  "token": "ghp_your_personal_access_token"
}
```

**GitHub Personal Access Token 생성**:
1. GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. "Generate new token (classic)" 클릭
3. Scopes 선택:
   - `repo`: 저장소 전체 접근
   - `read:org`: 조직 정보 읽기
4. 생성된 토큰 복사

#### Jira 자격증명 예시:
```json
{
  "email": "your-email@example.com",
  "apiToken": "your-jira-api-token",
  "domain": "your-company.atlassian.net"
}
```

**Jira API Token 생성**:
1. https://id.atlassian.com/manage-profile/security/api-tokens
2. "Create API token" 클릭
3. 토큰 이름 입력 후 생성
4. 생성된 토큰 복사

#### Figma 자격증명 예시:
```json
{
  "token": "figd_your_figma_access_token"
}
```

**Figma Access Token 생성**:
1. Figma → Settings → Account → Personal access tokens
2. "Create a new personal access token" 클릭
3. 토큰 이름 입력 후 생성

#### Google Calendar 자격증명 예시:
```json
{
  "apiKey": "your-google-api-key",
  "clientId": "your-client-id",
  "clientSecret": "your-client-secret"
}
```

5. **"Save" 버튼 클릭**

6. **연결 테스트** (선택)
   - 저장된 연결 카드에서 "Test Connection" 버튼 클릭
   - 연결 상태 확인

### 연결 관리

**연결 비활성화**:
- 연결 카드에서 "Disconnect" 버튼 클릭
- 연결은 유지되지만 비활성화됨 (재활성화 가능)

**연결 삭제**:
- 연결 카드에서 "Delete" 버튼 클릭
- 완전히 삭제됨 (복구 불가)

---

## 🤖 AI 에이전트 사용 / Using AI Agent

### Agent 페이지 접속
대시보드 → **Agent** 메뉴 클릭

### 자연어 쿼리 작성

MCP Agent Platform은 자연어로 명령을 실행합니다.

#### 단일 서비스 예시:

**GitHub**:
```
Create a new issue titled "Fix login bug"
새로운 이슈를 만들어줘: 로그인 버그 수정
```

**Jira**:
```
Update ticket PROJ-123 status to In Progress
티켓 PROJ-123 상태를 진행중으로 변경해줘
```

**Figma**:
```
Get design file info for project XYZ
프로젝트 XYZ의 디자인 파일 정보 가져와줘
```

**Google Calendar**:
```
Create meeting tomorrow at 2pm
내일 오후 2시에 회의 일정 추가해줘
```

#### 크로스 서비스 예시:

```
Create GitHub issue and add Jira ticket for the bug
버그에 대해 GitHub 이슈 만들고 Jira 티켓도 추가해줘
```

### 쿼리 실행

1. **쿼리 입력**: 텍스트 박스에 자연어 명령 입력
2. **"Execute" 버튼 클릭**
3. **결과 확인**:
   - ✅ **Success**: 모든 액션 성공
   - ⚠️ **Partial**: 일부 액션 성공
   - ❌ **Failed**: 모든 액션 실패

### Rate Limit

- **제한**: 시간당 10회 쿼리
- **초과 시**: "Rate limit exceeded" 에러
- **해결**: 1시간 후 재시도

---

## ⚙️ 에이전트 설정 관리 / Managing Agent Configs

### Agent Configs 페이지 접속
대시보드 → **Configs** 메뉴 클릭

### 새 설정 추가

1. **"Create Config" 버튼 클릭**

2. **설정 정보 입력**:
   - **Name**: 설정 이름 (예: "Dev Agent", "Production Agent")
   - **System Prompt**: 에이전트 행동 지시
     ```
     You are a helpful development assistant.
     Always confirm before making destructive changes.
     ```
   - **Allowed Services**: 이 설정에서 사용할 서비스 선택
     - GitHub만 선택 → GitHub 명령만 실행
     - GitHub + Jira 선택 → 두 서비스 명령 실행

3. **"Save" 버튼 클릭**

### 설정 사용

Agent 페이지에서:
1. **Config 드롭다운**에서 사용할 설정 선택
2. 선택된 설정의 System Prompt와 Allowed Services가 적용됨

### 기본 설정

- **"Set as Default" 체크박스**: 로그인 시 자동 선택
- 기본 설정이 없으면 첫 번째 설정 자동 선택

---

## 📊 사용량 모니터링 / Usage Monitoring

### Admin 페이지 접속
대시보드 → **Admin** 메뉴 (또는 `/admin/usage`)

⚠️ **주의**: 관리자 권한이 필요할 수 있습니다 (현재 버전은 모든 사용자 접근 가능)

### 통계 확인

**사용량 통계**:
- 총 쿼리 수
- 성공/실패 비율
- 평균 응답 시간

**Rate Limit 정보**:
- 현재 시간대 사용량
- 남은 요청 수
- 다음 리셋 시간

**액션 히스토리**:
- 실행된 쿼리 목록
- 실행 결과 (success/partial/failed)
- 타임스탬프

---

## 🔒 보안 / Security

### 자격증명 보호

- **암호화**: 모든 자격증명은 AES-256-GCM으로 암호화
- **KEK/DEK 패턴**: 사용자 비밀번호로 파생된 키로 이중 암호화
- **Zero-knowledge**: 서버는 평문 자격증명을 알 수 없음

### 비밀번호 관리

- **강력한 비밀번호 사용**: 최소 8자 이상, 영문+숫자+특수문자 조합
- **정기적 변경**: 3~6개월마다 비밀번호 변경 권장
- **재사용 금지**: 다른 서비스와 동일한 비밀번호 사용 금지

### API 키 관리

- **최소 권한 원칙**: 필요한 권한만 부여
- **정기적 갱신**: API 키를 주기적으로 재생성
- **즉시 폐기**: 의심스러운 활동 발견 시 즉시 키 폐기

---

## 🐛 트러블슈팅 / Troubleshooting

### 로그인 실패

**증상**: "Invalid login credentials" 에러

**해결**:
1. 이메일/비밀번호 재확인
2. 비밀번호 재설정 (향후 기능 추가 예정)
3. 새 계정으로 회원가입

### MCP 연결 실패

**증상**: "Connection test failed" 에러

**해결**:
1. API 키/토큰 유효성 확인
2. 권한(scope) 확인
3. 서비스 상태 확인 (GitHub, Jira 등이 정상 작동 중인지)
4. 네트워크 연결 확인

### 에이전트 쿼리 실패

**증상**: "Failed to execute query" 에러

**해결**:
1. 연결된 서비스 확인 (Connections 페이지)
2. Rate limit 확인 (시간당 10회 제한)
3. 쿼리 문법 확인 (자연어로 명확하게 작성)
4. 서비스별 권한 확인 (예: GitHub 이슈 생성 권한)

### Rate Limit 초과

**증상**: "Rate limit exceeded" 에러

**해결**:
1. 1시간 대기 (자동 리셋)
2. Admin 페이지에서 남은 시간 확인
3. 쿼리를 더 효율적으로 작성 (한 번에 여러 작업)

---

## 💡 팁 / Tips

### 효율적인 쿼리 작성

**명확하게 작성**:
```
❌ "이슈 만들어"
✅ "Create GitHub issue titled 'Fix login bug' with description 'Users cannot login'"
```

**한 번에 여러 작업**:
```
✅ "Create GitHub issue and add Jira ticket for authentication bug"
```

**서비스 명시**:
```
✅ "Create GitHub issue" (명확)
❌ "Create issue" (불명확 - GitHub? Jira?)
```

### 보안 모범 사례

1. **공개 네트워크에서 로그인 시 주의**
2. **세션 종료 시 로그아웃**
3. **의심스러운 활동 발견 시 즉시 비밀번호 변경**
4. **API 키는 절대 공유하지 않음**

---

## 📚 추가 문서 / Additional Documentation

- [README](./README.md) - 프로젝트 개요 및 빠른 시작
- [OAuth 설정](./OAUTH_SETUP.md) - Google/GitHub OAuth 설정
- [배포 가이드](./DEPLOYMENT.md) - Vercel 배포 방법
- [API 문서](./API.md) - API 엔드포인트 명세
- [아키텍처](./ARCHITECTURE.md) - 시스템 아키텍처 설명

---

## 🆘 도움 요청 / Getting Help

문제가 해결되지 않으면:
1. [GitHub Issues](https://github.com/YOUR_USERNAME/mcp-agent-platform/issues) 생성
2. 문제 상황 상세히 설명
3. 에러 메시지 스크린샷 첨부

---

## 🎉 즐거운 사용 되세요! / Enjoy!

MCP Agent Platform으로 AI 에이전트를 활용하여 생산성을 높여보세요!
