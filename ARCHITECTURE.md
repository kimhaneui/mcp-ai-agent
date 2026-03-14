# 아키텍처 문서 / Architecture Documentation

MCP Agent Platform의 시스템 아키텍처 및 설계 결정 사항을 설명합니다.

---

## 📋 목차 / Table of Contents

1. [시스템 개요](#시스템-개요--system-overview)
2. [기술 스택](#기술-스택--tech-stack)
3. [아키텍처 다이어그램](#아키텍처-다이어그램--architecture-diagram)
4. [데이터베이스 스키마](#데이터베이스-스키마--database-schema)
5. [보안 아키텍처](#보안-아키텍처--security-architecture)
6. [API 설계](#api-설계--api-design)
7. [MCP 통합](#mcp-통합--mcp-integration)
8. [설계 결정사항](#설계-결정사항--design-decisions)

---

## 🌐 시스템 개요 / System Overview

### 핵심 개념

MCP Agent Platform은 **사용자 맞춤형 AI 에이전트 플랫폼**으로, 다음 원칙을 따릅니다:

1. **Zero-Knowledge 암호화**: 서버는 사용자의 자격증명을 평문으로 알 수 없음
2. **모듈화**: MCP 프로토콜을 통한 느슨한 결합
3. **확장성**: 새로운 MCP 서비스 쉽게 추가 가능
4. **비용 효율성**: 무료 티어 서비스만 사용 ($0/월)

### 주요 기능

- **인증**: Email/Password, Google OAuth, GitHub OAuth
- **MCP 서비스 연결**: GitHub, Jira, Figma, Google Calendar
- **자연어 쿼리**: AI 에이전트를 통한 크로스 서비스 액션
- **Rate Limiting**: 시간당 10회 제한
- **다국어**: 한국어/English

---

## 🛠️ 기술 스택 / Tech Stack

### Frontend

| 기술 | 버전 | 용도 |
|------|------|------|
| **Next.js** | 16.1.6 | React 프레임워크 (App Router) |
| **TypeScript** | 5.x | 타입 안전성 |
| **Tailwind CSS** | 3.x | 스타일링 |
| **next-intl** | 3.x | 다국어 지원 |

### Backend

| 기술 | 버전 | 용도 |
|------|------|------|
| **Next.js API Routes** | 16.1.6 | RESTful API |
| **Supabase** | Latest | 인증 + 데이터베이스 |
| **PostgreSQL** | 15.x | 관계형 데이터베이스 |
| **MCP SDK** | Latest | MCP 프로토콜 클라이언트 |

### 보안

| 기술 | 용도 |
|------|------|
| **Argon2id** | 키 파생 (Key Derivation) |
| **AES-256-GCM** | 대칭키 암호화 |
| **Supabase RLS** | Row Level Security |

### 인프라

| 서비스 | 용도 | 비용 |
|--------|------|------|
| **Vercel** | 호스팅 + CDN | 무료 |
| **Supabase** | DB + Auth | 무료 |

---

## 🏗️ 아키텍처 다이어그램 / Architecture Diagram

### 전체 시스템 아키텍처

```
┌─────────────────────────────────────────────────────────────┐
│                         Client (Browser)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Auth Pages   │  │ Dashboard    │  │ Agent UI     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Next.js (Vercel)                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                  API Routes                           │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐           │  │
│  │  │ /agent   │  │ /mcp     │  │ /admin   │           │  │
│  │  │ /query   │  │ /connect │  │ /usage   │           │  │
│  │  └──────────┘  └──────────┘  └──────────┘           │  │
│  └──────────────────────────────────────────────────────┘  │
│                            │                                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                  Business Logic                       │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐           │  │
│  │  │ Query    │  │ MCP      │  │ Rate     │           │  │
│  │  │ Parser   │  │ Client   │  │ Limiter  │           │  │
│  │  └──────────┘  └──────────┘  └──────────┘           │  │
│  └──────────────────────────────────────────────────────┘  │
│                            │                                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Data Access Layer                        │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐           │  │
│  │  │ User     │  │ MCP      │  │ Action   │           │  │
│  │  │ Repo     │  │ Conn Repo│  │ History  │           │  │
│  │  └──────────┘  └──────────┘  └──────────┘           │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ PostgREST
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   Supabase (Database)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ auth.users   │  │ user_profiles│  │ mcp_         │      │
│  │              │  │              │  │ connections  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐                         │
│  │ agent_       │  │ action_      │                         │
│  │ configs      │  │ history      │                         │
│  └──────────────┘  └──────────────┘                         │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ SSE/HTTP
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    External MCP Servers                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ GitHub   │  │ Jira     │  │ Figma    │  │ Google   │   │
│  │ MCP      │  │ MCP      │  │ MCP      │  │ Calendar │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### 요청 흐름

**1. 사용자 쿼리 실행**:
```
User → UI → API Route (/api/agent/query)
      → Query Parser (서비스 감지)
      → MCP Client (병렬 실행)
      → External MCP Servers
      → Response Aggregation
      → Action History 저장
      → User
```

**2. MCP 연결 추가**:
```
User → UI → API Route (/api/mcp/connect)
      → Validate Credentials
      → Encrypt (AES-256-GCM)
      → Store in DB
      → Test Connection (optional)
      → User
```

---

## 🗄️ 데이터베이스 스키마 / Database Schema

### ERD (Entity Relationship Diagram)

```
┌─────────────────┐
│   auth.users    │ (Supabase Auth)
│─────────────────│
│ id (PK)         │
│ email           │
│ created_at      │
└─────────────────┘
        │ 1
        │
        │ 1:1
        │
        ▼
┌─────────────────┐
│ user_profiles   │
│─────────────────│
│ id (PK, FK)     │───────┐
│ email           │       │
│ encrypted_dek   │       │ 1:N
│ dek_iv          │       │
│ dek_salt        │       ▼
│ created_at      │  ┌─────────────────┐
└─────────────────┘  │ mcp_connections │
                     │─────────────────│
                     │ id (PK)         │
                     │ user_id (FK)    │
                     │ service_name    │
                     │ encrypted_creds │
                     │ encryption_iv   │
                     │ is_active       │
                     │ created_at      │
                     │ updated_at      │
                     └─────────────────┘

┌─────────────────┐       1:N
│ user_profiles   │───────────────────┐
└─────────────────┘                   │
                                      ▼
                            ┌─────────────────┐
                            │ agent_configs   │
                            │─────────────────│
                            │ id (PK)         │
                            │ user_id (FK)    │
                            │ name            │
                            │ system_prompt   │
                            │ allowed_services│
                            │ is_default      │
                            │ created_at      │
                            └─────────────────┘

┌─────────────────┐       1:N
│ user_profiles   │───────────────────┐
└─────────────────┘                   │
                                      ▼
                            ┌─────────────────┐
                            │ action_history  │
                            │─────────────────│
                            │ id (PK)         │
                            │ user_id (FK)    │
                            │ agent_config_id │
                            │ query           │
                            │ executed_actions│
                            │ status          │
                            │ error_message   │
                            │ created_at      │
                            └─────────────────┘

┌─────────────────┐       1:N
│ user_profiles   │───────────────────┐
└─────────────────┘                   │
                                      ▼
                            ┌─────────────────┐
                            │ rate_limits     │
                            │─────────────────│
                            │ id (PK)         │
                            │ user_id (FK)    │
                            │ endpoint        │
                            │ count           │
                            │ window_start    │
                            │ created_at      │
                            └─────────────────┘
```

### 테이블 상세

#### `user_profiles`
- **목적**: 사용자 프로필 및 암호화 키 저장
- **관계**: `auth.users` 1:1
- **인덱스**: Primary Key on `id`

#### `mcp_connections`
- **목적**: MCP 서비스 연결 정보 (암호화된 자격증명)
- **관계**: `user_profiles` N:1
- **인덱스**:
  - Primary Key on `id`
  - Index on `user_id`
  - Unique Index on `(user_id, service_name)` WHERE `is_active = true`

#### `agent_configs`
- **목적**: 사용자 정의 에이전트 설정
- **관계**: `user_profiles` N:1
- **인덱스**:
  - Primary Key on `id`
  - Index on `user_id`

#### `action_history`
- **목적**: 실행된 쿼리 및 액션 로그
- **관계**: `user_profiles` N:1, `agent_configs` N:1 (nullable)
- **인덱스**:
  - Primary Key on `id`
  - Index on `(user_id, created_at DESC)`

#### `rate_limits`
- **목적**: Rate limiting 추적
- **관계**: `user_profiles` N:1
- **인덱스**:
  - Primary Key on `id`
  - Index on `(user_id, endpoint, window_start)`

---

## 🔒 보안 아키텍처 / Security Architecture

### KEK/DEK 암호화 패턴

**개념**: 이중 암호화 계층으로 Zero-Knowledge 달성

```
┌─────────────────────────────────────────────────────────┐
│                   User Password                          │
│                  (사용자만 알고 있음)                      │
└─────────────────────────────────────────────────────────┘
                        │
                        │ Argon2id
                        │ (Memory: 64MB, Iterations: 3)
                        ▼
┌─────────────────────────────────────────────────────────┐
│               User DEK (Data Encryption Key)            │
│              (사용자별로 파생, 세션에만 존재)              │
└─────────────────────────────────────────────────────────┘
                        │
                        │ AES-256-GCM Encrypt
                        ▼
┌─────────────────────────────────────────────────────────┐
│            Encrypted MCP Credentials                    │
│         (데이터베이스에 암호화되어 저장)                   │
└─────────────────────────────────────────────────────────┘
```

### 암호화 흐름

**1. 연결 추가 (Encryption)**:
```typescript
// 1. User DEK 파생
const dek = await deriveUserDEK(userPassword, salt);

// 2. MCP 자격증명 암호화
const {encrypted, iv} = await encryptWithDEK(credentials, dek);

// 3. 데이터베이스에 저장
await db.insert({
  encrypted_credentials: encrypted,
  encryption_iv: iv,
  dek_salt: salt
});
```

**2. 쿼리 실행 (Decryption)**:
```typescript
// 1. 암호화된 자격증명 조회
const conn = await db.findConnection(userId, serviceName);

// 2. User DEK 재파생
const dek = await deriveUserDEK(userPassword, conn.dek_salt);

// 3. 자격증명 복호화
const credentials = await decryptWithDEK(
  conn.encrypted_credentials,
  conn.encryption_iv,
  dek
);

// 4. MCP 클라이언트에 전달
const client = await createMCPClient(serviceName, credentials);
```

### Master KEK 역할

**Master KEK**는 추가 보안 계층:
- 환경 변수로 저장 (서버 측)
- User DEK 암호화에 사용 (선택적)
- 현재 구현: User DEK는 사용자 비밀번호로만 파생

**향후 개선**:
```typescript
// Master KEK로 User DEK 추가 암호화
const encryptedDEK = await encryptWithKEK(dek, masterKEK);
```

### RLS (Row Level Security)

Supabase RLS 정책으로 데이터 격리:

```sql
-- 사용자는 자신의 연결만 조회
CREATE POLICY "Users can view own connections"
  ON mcp_connections FOR SELECT
  USING (auth.uid() = user_id);

-- 사용자는 자신의 연결만 생성
CREATE POLICY "Users can insert own connections"
  ON mcp_connections FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

**장점**:
- 애플리케이션 레벨 보안 + DB 레벨 보안
- SQL Injection 방어
- 데이터 유출 리스크 최소화

---

## 🔌 API 설계 / API Design

### RESTful 원칙

| Method | Endpoint | 용도 |
|--------|----------|------|
| POST | `/api/agent/query` | 쿼리 실행 |
| POST | `/api/mcp/connect` | 연결 추가 |
| POST | `/api/mcp/test` | 연결 테스트 |
| POST | `/api/mcp/disconnect` | 연결 비활성화 |
| GET | `/api/admin/usage` | 사용량 조회 |

### Rate Limiting

**알고리즘**: Sliding Window

```typescript
// 1. 현재 시간대 조회
const windowStart = new Date(Date.now() - 3600000); // 1시간 전

// 2. 시간대 내 요청 수 카운트
const count = await db.countRequests(userId, endpoint, windowStart);

// 3. 제한 확인
if (count >= 10) {
  throw new Error('Rate limit exceeded');
}

// 4. 요청 기록
await db.recordRequest(userId, endpoint);
```

**자동 정리**: 1시간 이상 된 기록 자동 삭제

---

## 🤝 MCP 통합 / MCP Integration

### MCP 클라이언트 생성

```typescript
import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {SSEClientTransport} from '@modelcontextprotocol/sdk/client/sse.js';

export async function createMCPClient(
  serviceName: string,
  credentials: Record<string, string>
) {
  const transport = new SSEClientTransport(
    new URL(`https://mcp.${serviceName}.com`)
  );

  const client = new Client({
    name: 'mcp-agent-platform',
    version: '1.0.0'
  }, {
    capabilities: {}
  });

  await client.connect(transport);
  return client;
}
```

### 쿼리 파서

**키워드 기반 서비스 감지**:

```typescript
const serviceKeywords = {
  github: ['github', 'issue', 'pr', 'repository', '깃헙', '이슈'],
  jira: ['jira', 'ticket', 'epic', '지라', '티켓'],
  figma: ['figma', 'design', '피그마', '디자인'],
  'google-calendar': ['calendar', 'meeting', '캘린더', '회의']
};

function detectServices(query: string): string[] {
  const lowerQuery = query.toLowerCase();
  return Object.entries(serviceKeywords)
    .filter(([_, keywords]) =>
      keywords.some(kw => lowerQuery.includes(kw))
    )
    .map(([service]) => service);
}
```

### 병렬 실행

```typescript
const promises = services.map(async (service) => {
  const conn = await getConnection(userId, service);
  const client = await createMCPClient(service, conn.credentials);
  return await client.executeTool(action, params);
});

const results = await Promise.allSettled(promises);
```

---

## 💡 설계 결정사항 / Design Decisions

### 1. Next.js App Router 선택

**이유**:
- 서버 컴포넌트로 초기 로드 성능 향상
- 파일 기반 라우팅 (직관적)
- API Routes 통합
- Vercel 최적화

**대안**:
- Pages Router: 레거시, 서버 컴포넌트 미지원
- 별도 백엔드 (Express): 인프라 복잡도 증가

### 2. Supabase 선택

**이유**:
- Auth + DB 통합
- RLS 기본 지원
- 무료 티어 (500MB DB, 50K MAU)
- PostgreSQL 기반

**대안**:
- Firebase: NoSQL (관계형 데이터 어려움)
- Clerk + PlanetScale: 비용 증가

### 3. KEK/DEK 패턴

**이유**:
- Zero-Knowledge 달성
- 사용자 비밀번호 변경 시에도 자격증명 재암호화 불필요
- 서버는 평문 자격증명 접근 불가

**대안**:
- 단일 키 암호화: 서버가 모든 데이터 복호화 가능 (보안 취약)

### 4. Rate Limiting (Sliding Window)

**이유**:
- 공정한 제한 (고정 윈도우보다 우수)
- 무료 티어 리소스 보호

**대안**:
- Token Bucket: 구현 복잡도 높음
- Fixed Window: 윈도우 경계에서 burst 가능

### 5. 데이터베이스 추상화 레이어

**이유**:
- 벤더 종속성 감소
- 테스트 용이 (Mock Repository)
- 향후 DB 마이그레이션 쉬움

**구현**:
```typescript
// Interface
interface IUserRepository {
  findById(id: string): Promise<User | null>;
  create(user: User): Promise<User>;
}

// Supabase Implementation
class SupabaseUserRepository implements IUserRepository {
  async findById(id: string) {
    const {data} = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', id)
      .single();
    return data;
  }
}

// Factory
export function createUserRepository(): IUserRepository {
  return new SupabaseUserRepository();
}
```

---

## 🚀 성능 최적화 / Performance Optimization

### 1. 병렬 MCP 실행

```typescript
// ❌ Sequential (느림)
for (const service of services) {
  const result = await executeMCP(service);
}

// ✅ Parallel (빠름)
const results = await Promise.allSettled(
  services.map(service => executeMCP(service))
);
```

### 2. 타임아웃 설정

```typescript
const result = await Promise.race([
  executeMCP(service),
  new Promise((_, reject) =>
    setTimeout(() => reject(new Error('Timeout')), 8000)
  )
]);
```

### 3. 인덱스 최적화

```sql
-- 빈번한 쿼리에 인덱스
CREATE INDEX idx_mcp_connections_user ON mcp_connections(user_id);
CREATE INDEX idx_action_history_user ON action_history(user_id, created_at DESC);
```

---

## 📈 확장성 / Scalability

### 수평 확장

**Vercel Serverless Functions**:
- 자동 스케일링
- 요청별 격리
- Cold Start: ~500ms

### 데이터베이스 확장

**Supabase 무료 티어**:
- 500MB 저장소
- 예상 수용 사용자: ~1,000명

**업그레이드 경로**:
- Pro Plan: $25/월 (8GB 저장소)
- 또는 셀프 호스팅 PostgreSQL

---

## 🧪 테스트 전략 / Testing Strategy

### Unit Tests

- Encryption/Decryption 함수
- Query Parser
- Repository 메서드

### Integration Tests

- API Routes
- Database 트랜잭션
- MCP Client

### E2E Tests

- 회원가입 → 로그인 → 연결 추가 → 쿼리 실행

---

## 📚 참고 자료 / References

- [MCP Protocol Specification](https://modelcontextprotocol.io)
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Argon2 Specification](https://github.com/P-H-C/phc-winner-argon2)

---

## 📝 변경 이력 / Changelog

### v1.0.0 (2024-01-15)
- 초기 아키텍처 문서
- KEK/DEK 암호화 패턴 설명
- MCP 통합 설계
- 데이터베이스 스키마 정의
