# Stranger Dictionary

낯선 단어를 정적인 4~8컷 만화로 이해하는 반응형 사전.

## 확정 요구사항

- 명칭: Stranger Dictionary / 낯선 단어 이해 사전
- 초보자·숙련자 두 설명 버전. 핵심 정의는 공유하고 비유·맥락을 다르게 구성한다.
- 움직이지 않는 그림과 말풍선의 만화. 기본 4컷, 최대 8컷. 동영상·애니메이션·자동 재생은 제외한다.
- 기본 사전을 먼저 축적한다. 사전에 이미 있는 단어도 관심이 증가하면 제작 추천 후보가 된다.
- 출처 관리자: 출처 추가·수정·중지, RSS/API/허용된 웹 수집/수동 참고 구분, 이용약관과 수집 상태 관리.
- 한국 시간(Asia/Seoul) 오전 8:50까지 추천 상위 10개를 준비하는 서버 예약 작업을 후속 구현한다. 후보 수집 초기 목표는 하루 20~50개다.
- 선정 가중치: 실생활 30%, 이해 난도 25%, 최근 언급 증가 20%, 사용자 수요 15%, 지속성 10%.
- 사용자 수요 데이터가 없으면 중립 50점과 데이터 부족 표시를 사용한다. 출처 신뢰성은 점수와 별도의 통과 조건이다.
- 운영자가 제작 선정 → 대본 승인 → 그림 검수 → 최종 공개를 각각 결정한다. AI 초안 자동 공개 금지.
- 웹 푸시 우선. 카카오톡은 안정화 후 로드맵에만 포함한다.

## 개발 실행

```bash
npm ci
npm run dev -- --host 0.0.0.0
npm run build
npm test
```

Node.js 22 이상 권장. React + TypeScript + Vite를 사용한다.

## 첫 개발 버전의 범위

- 모바일·태블릿·데스크톱 반응형 UI
- 홈, 사전 검색·분야 필터, 초보자·숙련자 단어 상세, 정적 SVG 4컷 예시
- 기기 내 단어장(localStorage), 단어 요청
- 출처 등록·수정·활성 전환 및 추천 후보 상태 변경을 체험하는 **공개 관리자 데모**
- 개발 로드맵 화면

초기 단어·점수·출처 수집 상태는 샘플이다. 원격 수집, 로그인, 서버 저장, AI 그림 생성, 웹 푸시 발송, 오전 예약 작업은 아직 연결하지 않는다. 관리자 데모는 보안이 적용된 실제 관리 시스템이 아니며 비밀키·개인정보 입력을 금지한다. 로컬 저장은 브라우저에 한정되고 기기 사이에 동기화되지 않는다.

SVG 만화는 프로젝트에서 작성한 원본 벡터 삽화이며 외부 이미지나 유료 생성 API를 사용하지 않는다. 모든 설명은 시제품용 교육 초안이며 공개 서비스 전 별도 내용 검수가 필요하다.

상세 단계와 인수 기준: [ROADMAP.md](./ROADMAP.md).

## 페이지와 코드 구조

| 페이지           | 주소            |
| ---------------- | --------------- |
| 홈               | `/#/`           |
| 사전             | `/#/dictionary` |
| 단어 상세 예시   | `/#/word/sota`  |
| 내 단어장        | `/#/saved`      |
| 공개 관리자 데모 | `/#/admin`      |
| 개발 로드맵      | `/#/roadmap`    |

- `src/data.ts`: 8개 샘플 단어, 두 난이도 대본, 4개 단어의 만화, 추천 점수, 출처 예시.
- `src/Illustrations.tsx`: 정적인 원본 벡터 삽화. 대사와 설명은 검색·접근성을 위해 HTML로 분리.
- `src/App.tsx`: 사용자 페이지, 난이도 전환, 검색, 단어장, 요청, 로드맵.
- `src/Admin.tsx`: 로컬 출처 관리와 후보 검토 데모.
- `src/storage.ts`: 저장 실패를 표시하고 실패시 원래 상태를 유지하는 로컬 저장 처리.
- `tests/`: 데이터 단위 테스트와 Playwright 브라우저 테스트.

## 검증

```bash
npm test                 # 단위 테스트 8개
npx playwright install chromium
npm run test:e2e          # 브라우저 테스트 17개; 서버가 없으면 자동 실행
npm run build            # TypeScript 검사 + 프로덕션 빌드
```

2026-09-08 검증: 단위 8개 및 Chromium E2E 17개 통과. 360·390·768·1440px에서 홈/사전/만화/뜻풀이/단어장/검토/로드맵의 가로 넘침 검사 통과. 데스크톱·모바일 스크린샷 확인 및 외부 미리보기 콘솔 오류 없음. 실제 iOS/Android 기기 검증은 후속 단계다.

이 샌드박스는 시스템 파일을 변경하지 않고 `.cache/browsers`에 Chromium을, `.cache/local-libs`에 필요한 Debian 라이브러리를 추출했다. 해당 환경에서는 다음 명령으로 실행한다.

```bash
TMPDIR="$PWD/.cache/tmp" \
LD_LIBRARY_PATH="$PWD/.cache/local-libs/usr/lib/x86_64-linux-gnu" \
PLAYWRIGHT_BROWSERS_PATH="$PWD/.cache/browsers" npm run test:e2e
```

외부 서비스 연결: Google Fonts에서 DM Sans/Noto Sans KR을 읽으며, 차단되면 시스템 글꼴로 대체한다. 그림·단어 데이터·사용자 저장 기능은 외부 생성 API에 의존하지 않는다.

## 다음 작업

홈 화면과 만화 구성·스타일에 대한 사용자 승인을 받았다. 호스팅은 Railway로 결정했다. 실제 관리자 인증·API·DB를 다음 단계에서 구현한다. PWA 설치와 스토어 앱 출시는 별도 단계다.

## Railway 배포

### 현재 준비 상태

- 루트 `Dockerfile`: React 빌드 단계와 비루트 Node.js 22 프로덕션 실행 단계 분리.
- `server.mjs`: Express 정적 서버. `dist`만 제공하며 개발용 Vite 서버를 실행하지 않는다.
- `railway.json`: Dockerfile 빌드, `/healthz` 준비 상태 확인, 실패시 최대 3회 재시작.
- `PORT` 환경변수를 읽고 `0.0.0.0`에서 수신한다. 기본값은 8080이다.
- 해시 기반 경로(`/#/word/sota`)는 유지한다. 실제 `/api/*` 서버는 아직 없다.
- 정적 웹 서비스 1개로 시작한다. 현 단계에는 PostgreSQL·Redis·Volume·Cron을 추가하지 않는다.
- 보안 헤더, HTML 재검증, 해시 자산 장기 캐시, 정상 종료 처리 포함.
- 현재 작업 환경에는 Railway 계정 연결이 없어 **실제 Railway 배포는 아직 하지 않았다.**

### GitHub 저장소로 배포하기

1. Railway에 로그인하고 **New Project → Deploy from GitHub repo**를 선택한다.
2. GitHub 접근 권한을 승인하고 `taedonghan/new-word-learning` 저장소를 선택한다.
3. **배포할 브랜치를 확인한다.** 현재 구현은 `genspark_ai_developer`에 있고 `main`에는 아직 합쳐지지 않았다. 바로 시험 배포하려면 서비스 Settings → Source에서 `genspark_ai_developer`를 지정하고 재배포한다. 정식 운영은 PR #1 검토·병합 후 `main`에 연결하는 것을 권장한다. 빈 main의 최초 자동 빌드가 실패하면 브랜치를 바꾼 뒤 다시 배포한다.
4. Root Directory는 저장소 루트(`/`)로 둔다. Railway가 `Dockerfile`과 `railway.json`을 사용한다. 별도의 Build/Start Command를 덮어쓰지 않는다.
5. Variables에 `PORT=8080`을 설정하면 도메인 Target Port를 8080으로 명확히 맞출 수 있다. 다른 PORT를 사용해도 서버는 따라가지만 도메인 Target Port도 같아야 한다. 현재 API 키·DB URL은 필요 없다.
6. 배포 로그에서 `Stranger Dictionary listening on 0.0.0.0:8080`과 healthcheck 성공을 확인한다.
7. Settings → Networking → Public Networking에서 **Generate Domain**을 선택한다. Target Port는 위 PORT 값과 맞춘다.
8. 생성된 HTTPS 주소로 홈, `/#/word/sota`, `/#/dictionary`, `/healthz`를 확인한다. `/healthz`는 `{"status":"ok"}`를 반환해야 한다.
9. 사용량 알림·예산 제한을 설정한다. 서비스는 무료 고정이 아니며 플랜·CPU·메모리·전송량에 따라 비용이 달라진다. 예산 상한으로 서비스가 중단될 수 있음을 고려한다.

Railway의 `/healthz` 검사는 배포 준비 확인이다. 배포 이후 지속적인 가용성 모니터링을 대신하지 않는다. Docker HEALTHCHECK도 Railway의 지속 모니터링 제공을 의미하지 않는다.

### 기존 NAS 도메인을 유지하며 연결

우선 Railway에서 생성한 도메인으로 확인한다. 이후 `dict.보유도메인`을 Railway Custom Domain에 추가하고, Railway가 안내한 DNS 레코드만 생성한다. 기존 NAS의 A/CNAME 레코드를 덮어쓰거나 전체 네임서버를 임의 변경하지 않는다. TLS 발급 완료 후 연결을 확인한다.

localStorage 데이터는 **주소(origin)별**이다. 임시 미리보기 → Railway 기본 도메인 → 개인 도메인 이동 시 기존 단어장·요청·검토 데모 데이터가 자동 이전되지 않는다. 동일 도메인에서 재배포할 때는 보통 유지된다.

### 로컬 프로덕션 실행 및 검증

```bash
npm ci
npm run build
PORT=8080 NODE_ENV=production npm start
# 다른 터미널에서
curl http://localhost:8080/healthz
npm test
npm run test:server
E2E_PRODUCTION=1 npm run test:e2e
```

Docker가 설치된 PC에서는 다음으로 컨테이너 자체를 검증한다.

```bash
docker build -t stranger-dictionary .
docker run --rm --name stranger-dictionary -p 8080:8080 -e PORT=8080 stranger-dictionary
# 다른 터미널에서
curl http://localhost:8080/healthz
# Railway 동적 PORT 동작도 확인하려면 기존 컨테이너 종료 후:
docker run --rm -p 9090:9090 -e PORT=9090 stranger-dictionary
```

2026-10-07 검증: 프로덕션 빌드, 단위 8개, HTTP 서버 9개, 프로덕션 서버 대상 Chromium E2E 17개 통과. 의존성 감사에서 알려진 취약점 0건. 현재 샌드박스에는 Docker 엔진이 없어 **Docker 이미지 빌드·컨테이너 실행 자체는 미검증**이며 실제 Railway 빌드 로그로 추가 확인해야 한다.

### 운영 범위 및 다음 확장

현재 관리자 화면은 계속 **공개 로컬 데모**다. Railway에 배포해도 실제 관리자 권한·DB·수집·정기 추천·푸시가 생기지 않는다. 입력한 요청은 운영자에게 전송되지 않는다. 실제 데이터 처리는 인증과 서버 권한 검사를 먼저 구현한 후 연결한다.

후속 구조는 Railway 웹/API 서비스 + PostgreSQL + 별도 예약 작업 서비스이며, 그림 원본은 영속 객체 저장소에 둔다. 컨테이너 파일시스템은 영속 저장소로 간주하지 않는다. 예약 작업은 Railway의 UTC 기준을 고려해 한국 시간으로 변환하고, 작업 완료시 종료하며, 중복 실행·실패 재시도를 설계한다. NAS는 선택적인 별도 백업 대상으로만 남긴다.

참고: [Dockerfile](https://docs.railway.com/guides/dockerfiles), [Config as Code](https://docs.railway.com/reference/config-as-code), [Healthchecks](https://docs.railway.com/guides/healthchecks).
