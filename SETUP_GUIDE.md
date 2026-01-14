# 상세 설정 가이드 | Detailed Setup Guide

이 가이드는 Social Follow Notifier를 처음부터 설정하는 방법을 단계별로 안내합니다.

This guide provides step-by-step instructions for setting up Social Follow Notifier from scratch.

## 1. Slack Webhook 설정 | Setting up Slack Webhook

### 1.1 Slack App 생성

1. [Slack API](https://api.slack.com/apps)에 접속합니다
2. "Create New App" 클릭
3. "From scratch" 선택
4. 앱 이름 입력 (예: "Social Follow Notifier")
5. 워크스페이스 선택

### 1.2 Incoming Webhook 활성화

1. 좌측 메뉴에서 "Incoming Webhooks" 선택
2. "Activate Incoming Webhooks" 토글을 ON으로 설정
3. 페이지 하단의 "Add New Webhook to Workspace" 클릭
4. 알림을 받을 채널 선택
5. "Allow" 클릭
6. 생성된 Webhook URL 복사 (예: `https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXX`)

### 1.3 .env 파일에 추가

```bash
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
```

## 2. X (Twitter) API 설정 | Setting up X API

### 2.1 Developer Account 생성

1. [Twitter Developer Portal](https://developer.twitter.com/en/portal/dashboard)에 접속
2. Developer Account 신청 (아직 없는 경우)
3. 사용 목적 등 필요한 정보 입력

### 2.2 App 생성

1. "Projects & Apps" → "Overview" 선택
2. "Create Project" 클릭
3. 프로젝트 이름 입력
4. Use case 선택 (예: "Exploring the API")
5. 프로젝트 설명 입력

### 2.3 API Keys 발급

1. "App settings" 탭에서 "Keys and tokens" 선택
2. "Bearer Token" 섹션에서 "Generate" 클릭
3. Bearer Token 복사 (한 번만 표시되므로 안전하게 보관)

**중요:** 무료 플랜의 경우 API 사용이 매우 제한적입니다. 실제 사용을 위해서는 유료 플랜이 필요할 수 있습니다.

### 2.4 .env 파일에 추가

```bash
X_BEARER_TOKEN=AAAAAAAAAAAAAAAAAAAAABearerTokenHere
X_FOLLOW_USERS=username1,username2,username3
```

**팔로우할 사용자 이름은 @ 없이 입력하세요**

## 3. Threads API 설정 | Setting up Threads API

### 3.1 Meta Developer Account

1. [Meta for Developers](https://developers.facebook.com/)에 접속
2. Developer 계정 생성 (없는 경우)
3. "My Apps" → "Create App" 클릭

### 3.2 Threads API 액세스 신청

**참고:** Threads API는 현재 제한적으로 제공되며, Meta의 승인이 필요합니다.

1. 앱 생성 후 "Add Product" → "Threads API" 선택
2. API 사용 목적 설명
3. 승인 대기 (수일에서 수주 소요)

### 3.3 Access Token 발급

승인 후:

1. App Dashboard에서 "Threads" → "Settings" 선택
2. Access Token 생성
3. Token과 User ID 복사

### 3.4 .env 파일에 추가

```bash
THREADS_ACCESS_TOKEN=your_threads_access_token_here
THREADS_USER_ID=your_threads_user_id
THREADS_FOLLOW_USERS=userid1,userid2,userid3
```

## 4. 애플리케이션 실행 | Running the Application

### 4.1 의존성 설치

```bash
npm install
```

### 4.2 환경 변수 확인

`.env` 파일이 올바르게 설정되었는지 확인:

```bash
cat .env
```

### 4.3 개발 모드 실행

```bash
npm run dev
```

정상 작동 시 다음과 같은 메시지가 표시됩니다:

```
🚀 Social Follow Notifier started!
   Monitoring X users: user1, user2, user3
   Monitoring Threads users: userid1, userid2
   Poll interval: 5 minutes

[2024-01-14 10:30:00] Checking for new posts...
  Checking X for 3 users...
  Found 0 new X posts
  Checking Threads for 2 users...
  Found 0 new Threads posts
  No new posts found

📅 Scheduled to run every 5 minutes

✨ Press Ctrl+C to stop
```

### 4.4 프로덕션 배포

```bash
# 빌드
npm run build

# 실행
npm start
```

## 5. 서버에서 계속 실행하기 | Running on Server

### 5.1 PM2 사용 (권장)

```bash
# PM2 설치
npm install -g pm2

# 애플리케이션 시작
pm2 start npm --name "social-notifier" -- start

# 시스템 부팅 시 자동 시작 설정
pm2 startup
pm2 save

# 로그 확인
pm2 logs social-notifier

# 중지/재시작
pm2 stop social-notifier
pm2 restart social-notifier
```

### 5.2 systemd 사용 (Linux)

`/etc/systemd/system/social-notifier.service` 파일 생성:

```ini
[Unit]
Description=Social Follow Notifier
After=network.target

[Service]
Type=simple
User=youruser
WorkingDirectory=/path/to/tophun
ExecStart=/usr/bin/npm start
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

실행:

```bash
sudo systemctl enable social-notifier
sudo systemctl start social-notifier
sudo systemctl status social-notifier
```

## 6. 문제 해결 | Troubleshooting

### X API 오류

- **Rate Limit Exceeded**: API 호출 제한 초과. `POLL_INTERVAL`을 늘리세요.
- **Unauthorized**: Bearer Token이 올바른지 확인하세요.
- **User not found**: 사용자 이름이 정확한지 확인하세요 (@ 제외).

### Threads API 오류

- **Invalid Access Token**: Token이 만료되었거나 잘못되었습니다.
- **Permission denied**: API 사용 권한이 승인되지 않았습니다.

### Slack 오류

- **Invalid Webhook URL**: Webhook URL이 올바른지 확인하세요.
- **Message not sent**: 채널 권한을 확인하세요.

### 일반적인 문제

- **No posts detected**:
  - 마지막 확인 시간 이후 새 게시물이 없는 경우
  - `data/last-checked.json` 파일을 삭제하고 다시 시작해보세요

- **Application crashes**:
  - 로그를 확인하세요: `npm run dev`
  - `.env` 파일의 모든 필수 값이 설정되었는지 확인하세요

## 7. 최적화 팁 | Optimization Tips

1. **폴링 주기 조정**: API Rate Limit를 고려하여 `POLL_INTERVAL` 설정
2. **선택적 모니터링**: X 또는 Threads 중 하나만 사용하려면 해당 설정만 입력
3. **로그 관리**: 프로덕션 환경에서는 로그를 파일로 리디렉션
4. **보안**: `.env` 파일을 절대 Git에 커밋하지 마세요

## 도움이 필요하신가요? | Need Help?

GitHub Issues에 문의하거나 문제를 보고해주세요!

Feel free to open an issue on GitHub for questions or bug reports!
