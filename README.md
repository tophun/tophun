# Social Follow Notifier

X(Twitter)와 Threads에서 팔로우한 사람들의 새 게시물을 Slack으로 실시간 알림받는 서비스입니다.

Get real-time Slack notifications when people you follow post on X (Twitter) or Threads.

## 주요 기능 | Features

- X(Twitter) 팔로우 사용자의 새 트윗 모니터링
- Threads 팔로우 사용자의 새 포스트 모니터링
- Slack Webhook을 통한 실시간 알림
- 중복 알림 방지 (마지막 확인 시간 저장)
- 설정 가능한 폴링 주기

---

- Monitor new tweets from X (Twitter) users you follow
- Monitor new posts from Threads users you follow
- Real-time notifications via Slack Webhook
- Prevent duplicate notifications (saves last check timestamp)
- Configurable polling interval

## 사전 요구사항 | Prerequisites

1. **Node.js** 18 이상
2. **Slack Incoming Webhook URL**
3. **X API 자격증명** (X 게시물 모니터링 시)
4. **Threads API 액세스 토큰** (Threads 게시물 모니터링 시)

## 설치 | Installation

```bash
# 저장소 클론 | Clone repository
git clone https://github.com/yourusername/tophun.git
cd tophun

# 의존성 설치 | Install dependencies
npm install

# 환경 변수 파일 생성 | Create environment file
cp .env.example .env
```

## 설정 | Configuration

### 1. Slack Webhook 설정

1. [Slack API](https://api.slack.com/apps)에서 새 앱 생성
2. "Incoming Webhooks" 활성화
3. Webhook URL 복사하여 `.env` 파일에 입력

### 2. X (Twitter) API 설정

1. [Twitter Developer Portal](https://developer.twitter.com/en/portal/dashboard)에서 앱 생성
2. API Keys와 Bearer Token 발급
3. `.env` 파일에 입력

**참고:** X API는 무료 플랜이 제한적입니다. 필요에 따라 유료 플랜을 고려하세요.

### 3. Threads API 설정

1. [Meta for Developers](https://developers.facebook.com/)에서 앱 생성
2. Threads API 액세스 권한 신청
3. Access Token 발급하여 `.env` 파일에 입력

**참고:** Threads API는 현재 제한적으로 제공됩니다.

### 4. 환경 변수 설정

`.env` 파일을 편집하여 필요한 값을 입력하세요:

```bash
# Slack 설정
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL

# X API 설정 (X 모니터링 시 필수)
X_BEARER_TOKEN=your_bearer_token_here

# Threads API 설정 (Threads 모니터링 시 필수)
THREADS_ACCESS_TOKEN=your_threads_access_token
THREADS_USER_ID=your_threads_user_id

# 모니터링할 사용자 목록
X_FOLLOW_USERS=elonmusk,github,openai
THREADS_FOLLOW_USERS=user_id_1,user_id_2

# 폴링 주기 (분 단위, 기본값: 5)
POLL_INTERVAL=5
```

## 사용법 | Usage

```bash
# 개발 모드 실행 | Run in development mode
npm run dev

# 프로덕션 빌드 | Build for production
npm run build

# 프로덕션 실행 | Run in production
npm start
```

## 프로젝트 구조 | Project Structure

```
tophun/
├── src/
│   ├── config/
│   │   └── config.ts          # 환경 변수 설정
│   ├── services/
│   │   ├── slack.ts           # Slack 알림 서비스
│   │   ├── x.ts               # X API 클라이언트
│   │   ├── threads.ts         # Threads API 클라이언트
│   │   └── monitor.ts         # 메인 모니터링 서비스
│   ├── utils/
│   │   └── storage.ts         # 데이터 저장소 (마지막 확인 시간)
│   ├── types/
│   │   └── index.ts           # TypeScript 타입 정의
│   └── index.ts               # 애플리케이션 진입점
├── .env.example               # 환경 변수 예제
├── package.json
├── tsconfig.json
└── README.md
```

## 작동 원리 | How It Works

1. 설정된 주기마다 X와 Threads API를 폴링합니다
2. 각 팔로우 사용자의 최신 게시물을 확인합니다
3. 마지막 확인 이후 새로운 게시물을 발견하면 Slack으로 알림을 보냅니다
4. 중복 알림을 방지하기 위해 마지막 확인 시간을 저장합니다

---

1. Polls X and Threads APIs at configured intervals
2. Checks latest posts from each followed user
3. Sends Slack notifications for new posts since last check
4. Saves last check timestamp to prevent duplicate notifications

## 제한사항 | Limitations

- X API의 Rate Limit에 주의하세요 (무료 플랜은 제한적)
- Threads API는 현재 제한적으로 제공되며 승인이 필요합니다
- 폴링 방식이므로 실시간이 아닌 준실시간 알림입니다

---

- Be aware of X API rate limits (free tier is limited)
- Threads API is currently in limited access and requires approval
- Uses polling, so notifications are near real-time, not instant

## 라이선스 | License

MIT License

## 기여 | Contributing

Pull Request와 이슈는 언제나 환영합니다!

Pull requests and issues are always welcome!

## 문의 | Contact

문제가 있거나 질문이 있으시면 이슈를 등록해주세요.

For issues or questions, please open an issue on GitHub.
