# Chrome 확장 프로그램 개발 작업 내역: Threads Image CORS Fixer

## 개요
Threads 웹사이트(`threads.net` 및 `threads.com`) 이용 시 발생하는 이미지 데드링크(CORS/CORP 오류, `net::ERR_BLOCKED_BY_RESPONSE.NotSameOrigin`) 문제를 해결하기 위한 Chrome 확장 프로그램을 개발했습니다.

## 주요 기능 및 구현 방식 (Manifest V3)

### 1. 자동 감지 및 헤더 수정 (핵심 기능)
- **기술**: `declarativeNetRequest` API 사용.
- **동작**: `threads.net` 또는 `.com`에서 시작된 `cdninstagram.com` 이미지 리소스 요청을 감지합니다.
- **해결책**:
    - 응답 헤더 `Cross-Origin-Resource-Policy`를 `cross-origin`으로 강제 설정.
    - 응답 헤더 `Access-Control-Allow-Origin`을 `*`로 추가 설정.
    - 이를 통해 브라우저 보안 정책에 의한 이미지 차단을 방지합니다.

### 2. 타겟 조건 모니터링
- **기술**: Content Script (`content.js`).
- **동작**: 페이지 내 `referrerpolicy="origin-when-cross-origin"` 속성을 가진 이미지를 탐색하고, 발견된 개수를 콘솔에 로깅하여 작동 여부를 시각적으로 확인할 수 있게 돕습니다.

## 파일 구성

| 파일명 | 역할 |
| :--- | :--- |
| `manifest.json` | 확장 프로그램의 메타데이터, 권한(`declarativeNetRequest`), 스크립트 정의. |
| `rules.json` | 실제 네트워크 요청/응답 헤더를 변조하는 규칙 세트. |
| `content.js` | 웹페이지에 주입되어 DOM을 검사하고 로그를 출력하는 스크립트. |
| `README.md` | 일반 사용자를 위한 설치 가이드. |

## 설치 및 테스트 방법

1. Chrome 주소창에 `chrome://extensions` 입력.
2. '개발자 모드' 활성화.
3. '압축해제된 확장 프로그램을 로드합니다' 클릭 후 `threads_fix_extension` 폴더 선택.
4. Threads 접속 후 이미지 로딩 확인 및 개발자 도구(F12) 콘솔 로그 확인.
