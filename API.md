# API 문서 / API Documentation

MCP Agent Platform의 REST API 명세입니다.

---

## 📋 목차 / Table of Contents

1. [인증](#인증--authentication)
2. [에이전트 API](#에이전트-api--agent-api)
3. [MCP 연결 API](#mcp-연결-api--mcp-connections-api)
4. [관리자 API](#관리자-api--admin-api)
5. [에러 코드](#에러-코드--error-codes)

---

## 🔐 인증 / Authentication

모든 API 요청은 Supabase Auth를 통해 인증됩니다.

### 인증 헤더

```http
Authorization: Bearer <supabase_access_token>
```

### 토큰 획득

클라이언트에서 Supabase Auth SDK 사용:

```typescript
import {createClient} from '@/lib/supabase/client';

const supabase = createClient();
const {data: {session}} = await supabase.auth.getSession();
const token = session?.access_token;
```

### 인증 실패

```json
{
  "error": "Unauthorized",
  "message": "Authentication required"
}
```

**HTTP Status**: `401 Unauthorized`

---

## 🤖 에이전트 API / Agent API

### POST `/api/agent/query`

자연어 쿼리를 실행하고 MCP 서비스에서 액션을 수행합니다.

#### Request

**Headers**:
```http
Content-Type: application/json
Authorization: Bearer <token>
```

**Body**:
```json
{
  "query": "Create GitHub issue for bug fix",
  "agentConfigId": "uuid-of-agent-config" // optional
}
```

**Parameters**:
- `query` (string, required): 자연어 쿼리
- `agentConfigId` (string, optional): 사용할 에이전트 설정 ID (없으면 기본 설정 사용)

#### Response

**Success** (`200 OK`):
```json
{
  "status": "success",
  "results": [
    {
      "service": "github",
      "action": "create_issue",
      "result": {
        "issue_number": 123,
        "url": "https://github.com/user/repo/issues/123"
      }
    }
  ],
  "executedActions": [
    {
      "service": "github",
      "action": "create_issue",
      "params": {"title": "Bug fix", "body": "..."}
    }
  ]
}
```

**Partial Success** (`200 OK`):
```json
{
  "status": "partial",
  "results": [
    {
      "service": "github",
      "action": "create_issue",
      "result": {"issue_number": 123}
    },
    {
      "service": "jira",
      "action": "create_ticket",
      "error": "Connection failed"
    }
  ],
  "executedActions": [...]
}
```

**Failure** (`500 Internal Server Error`):
```json
{
  "status": "failed",
  "error": "All actions failed",
  "details": [
    {
      "service": "github",
      "error": "Invalid credentials"
    }
  ]
}
```

#### Rate Limiting

**제한**: 시간당 10회

**초과 시** (`429 Too Many Requests`):
```json
{
  "error": "Rate limit exceeded",
  "limit": 10,
  "window": "1 hour",
  "retryAfter": 3456 // seconds until reset
}
```

#### 예시

**cURL**:
```bash
curl -X POST http://localhost:3000/api/agent/query \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "query": "Create GitHub issue titled \"Fix login bug\""
  }'
```

**JavaScript**:
```javascript
const response = await fetch('/api/agent/query', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    query: 'Create GitHub issue titled "Fix login bug"'
  })
});

const data = await response.json();
```

---

## 🔌 MCP 연결 API / MCP Connections API

### POST `/api/mcp/connect`

새로운 MCP 서비스 연결을 추가합니다.

#### Request

**Headers**:
```http
Content-Type: application/json
Authorization: Bearer <token>
```

**Body**:
```json
{
  "serviceName": "github",
  "credentials": {
    "token": "ghp_your_personal_access_token"
  },
  "userPassword": "user-password-for-encryption"
}
```

**Parameters**:
- `serviceName` (string, required): 서비스 이름 (`github`, `jira`, `figma`, `google-calendar`)
- `credentials` (object, required): 서비스별 자격증명
- `userPassword` (string, required): 암호화에 사용할 사용자 비밀번호

#### 서비스별 자격증명 형식

**GitHub**:
```json
{
  "token": "ghp_xxxxxxxxxxxx"
}
```

**Jira**:
```json
{
  "email": "user@example.com",
  "apiToken": "your-api-token",
  "domain": "company.atlassian.net"
}
```

**Figma**:
```json
{
  "token": "figd_xxxxxxxxxxxx"
}
```

**Google Calendar**:
```json
{
  "apiKey": "your-api-key",
  "clientId": "your-client-id",
  "clientSecret": "your-client-secret"
}
```

#### Response

**Success** (`200 OK`):
```json
{
  "id": "uuid-of-connection",
  "serviceName": "github",
  "isActive": true,
  "createdAt": "2024-01-15T12:00:00Z"
}
```

**Error** (`400 Bad Request`):
```json
{
  "error": "Invalid credentials format"
}
```

**Duplicate** (`409 Conflict`):
```json
{
  "error": "Active connection already exists for this service"
}
```

---

### POST `/api/mcp/test`

기존 연결을 테스트합니다.

#### Request

**Headers**:
```http
Content-Type: application/json
Authorization: Bearer <token>
```

**Body**:
```json
{
  "connectionId": "uuid-of-connection",
  "userPassword": "user-password-for-decryption"
}
```

#### Response

**Success** (`200 OK`):
```json
{
  "success": true,
  "message": "Connection test successful",
  "serviceName": "github"
}
```

**Failure** (`400 Bad Request`):
```json
{
  "success": false,
  "error": "Invalid credentials or network error"
}
```

---

### POST `/api/mcp/disconnect`

연결을 비활성화합니다.

#### Request

**Headers**:
```http
Content-Type: application/json
Authorization: Bearer <token>
```

**Body**:
```json
{
  "connectionId": "uuid-of-connection"
}
```

#### Response

**Success** (`200 OK`):
```json
{
  "success": true,
  "message": "Connection disconnected"
}
```

---

## 👨‍💼 관리자 API / Admin API

### GET `/api/admin/usage`

사용자의 사용량 통계를 조회합니다.

#### Request

**Headers**:
```http
Authorization: Bearer <token>
```

**Query Parameters** (optional):
- `startDate` (ISO 8601): 조회 시작일 (기본: 30일 전)
- `endDate` (ISO 8601): 조회 종료일 (기본: 현재)

#### Response

**Success** (`200 OK`):
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com"
  },
  "stats": {
    "totalQueries": 245,
    "successCount": 230,
    "partialCount": 10,
    "failedCount": 5,
    "successRate": 0.94
  },
  "rateLimits": [
    {
      "endpoint": "/api/agent/query",
      "count": 8,
      "limit": 10,
      "windowStart": "2024-01-15T12:00:00Z",
      "remainingRequests": 2
    }
  ],
  "recentActions": [
    {
      "id": "uuid",
      "query": "Create GitHub issue",
      "status": "success",
      "createdAt": "2024-01-15T12:30:00Z",
      "executedActions": [
        {
          "service": "github",
          "action": "create_issue"
        }
      ]
    }
  ]
}
```

---

## 🚨 에러 코드 / Error Codes

### HTTP Status Codes

| Code | Description | Meaning |
|------|-------------|---------|
| `200` | OK | 요청 성공 |
| `400` | Bad Request | 잘못된 요청 (파라미터 오류 등) |
| `401` | Unauthorized | 인증 실패 (토큰 없음/만료) |
| `403` | Forbidden | 권한 없음 |
| `404` | Not Found | 리소스 없음 |
| `409` | Conflict | 충돌 (중복 연결 등) |
| `429` | Too Many Requests | Rate limit 초과 |
| `500` | Internal Server Error | 서버 에러 |

### 에러 응답 형식

```json
{
  "error": "Error type",
  "message": "Human-readable error message",
  "details": {} // optional: additional error details
}
```

### 일반 에러 메시지

**인증 에러**:
```json
{
  "error": "Unauthorized",
  "message": "Authentication required"
}
```

**권한 에러**:
```json
{
  "error": "Forbidden",
  "message": "You do not have permission to access this resource"
}
```

**Rate Limit 에러**:
```json
{
  "error": "Rate limit exceeded",
  "message": "Too many requests. Please try again later.",
  "limit": 10,
  "window": "1 hour",
  "retryAfter": 3456
}
```

**서버 에러**:
```json
{
  "error": "Internal server error",
  "message": "An unexpected error occurred"
}
```

---

## 🔍 쿼리 파서 / Query Parser

### 지원 서비스 감지

쿼리에서 다음 키워드를 감지하여 서비스 식별:

**GitHub**:
- Keywords: `github`, `issue`, `pull request`, `pr`, `repository`, `repo`, `commit`
- 한국어: `깃헙`, `이슈`, `풀리퀘`, `저장소`, `커밋`

**Jira**:
- Keywords: `jira`, `ticket`, `epic`, `sprint`, `board`, `backlog`
- 한국어: `지라`, `티켓`, `에픽`, `스프린트`, `보드`

**Figma**:
- Keywords: `figma`, `design`, `frame`, `component`, `prototype`
- 한국어: `피그마`, `디자인`, `프레임`, `컴포넌트`

**Google Calendar**:
- Keywords: `calendar`, `meeting`, `event`, `schedule`, `appointment`
- 한국어: `캘린더`, `달력`, `회의`, `일정`, `미팅`

### 액션 추출

쿼리에서 동사를 감지하여 액션 결정:

- `create`, `add`, `new` → CREATE 액션
- `update`, `modify`, `change` → UPDATE 액션
- `delete`, `remove` → DELETE 액션
- `get`, `fetch`, `list`, `show` → READ 액션

---

## 📊 MCP 클라이언트 / MCP Client

### 서버 실행

MCP 서버는 API 라우트에서 **요청별로 생성 및 종료**됩니다:

```typescript
import {createMCPClient} from '@/lib/mcp-client';

const client = await createMCPClient('github', credentials);
const result = await client.executeTool('create_issue', params);
await client.close();
```

### 타임아웃

- **기본 타임아웃**: 8초
- 8초 내에 응답 없으면 자동 취소
- 에러 반환: `"Request timed out"`

### 병렬 실행

여러 서비스 동시 실행:

```typescript
const promises = services.map(service =>
  executeMCPAction(service, action, params)
);

const results = await Promise.allSettled(promises);
```

---

## 🛡️ 보안 / Security

### 자격증명 암호화

**알고리즘**: AES-256-GCM

**키 파생**: Argon2id
- Memory: 64MB
- Iterations: 3
- Parallelism: 1

**저장 형식**:
```json
{
  "encrypted_credentials": "base64-encoded-ciphertext",
  "encryption_iv": "base64-encoded-iv",
  "dek_salt": "base64-encoded-salt"
}
```

### RLS (Row Level Security)

Supabase RLS 정책:
- 사용자는 자신의 데이터만 접근
- `auth.uid() = user_id` 조건으로 격리

---

## 📚 SDK 예시 / SDK Examples

### TypeScript/JavaScript

```typescript
import {createClient} from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// 로그인
const {data: {session}} = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password'
});

// 쿼리 실행
const response = await fetch('/api/agent/query', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${session.access_token}`
  },
  body: JSON.stringify({
    query: 'Create GitHub issue'
  })
});

const result = await response.json();
```

### cURL

```bash
# 로그인 (Supabase Auth API)
TOKEN=$(curl -X POST https://your-project.supabase.co/auth/v1/token \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password"
  }' | jq -r '.access_token')

# 쿼리 실행
curl -X POST http://localhost:3000/api/agent/query \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "query": "Create GitHub issue"
  }'
```

---

## 🧪 테스트 / Testing

### Postman Collection

API 테스트를 위한 Postman Collection:

```json
{
  "info": {
    "name": "MCP Agent Platform API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Agent Query",
      "request": {
        "method": "POST",
        "url": "{{baseUrl}}/api/agent/query",
        "header": [
          {"key": "Authorization", "value": "Bearer {{token}}"}
        ],
        "body": {
          "mode": "raw",
          "raw": "{\"query\": \"Create GitHub issue\"}"
        }
      }
    }
  ]
}
```

### 환경 변수

```
baseUrl=http://localhost:3000
token=<your-supabase-access-token>
```

---

## 📖 추가 문서 / Additional Documentation

- [사용자 가이드](./USAGE_GUIDE.md) - 사용 방법
- [아키텍처](./ARCHITECTURE.md) - 시스템 설계
- [배포 가이드](./DEPLOYMENT.md) - 배포 방법

---

## 📝 변경 이력 / Changelog

### v1.0.0 (2024-01-15)
- 초기 API 릴리스
- Agent Query API
- MCP Connections API
- Admin Usage API
- Rate limiting 구현
