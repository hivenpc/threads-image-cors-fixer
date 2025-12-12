# Chrome 확장 프로그램: Threads Image CORS Fixer

이 확장 프로그램은 Threads(`threads.com` 및 `threads.net`) 이용 시 발생하는 이미지 데드링크(CORS/CORP 오류) 문제를 해결합니다.

## 기능
1. **대상 사이트 감지**: `threads.com`, `threads.net` 접속 시 자동으로 동작합니다.
2. **CORS 헤더 수정**: `cdninstagram.com` 등 이미지 서버에서 반환하는 응답 헤더를 수정하여 브라우저 차단(`net::ERR_BLOCKED_BY_RESPONSE.NotSameOrigin`)을 방지합니다.
   - `Cross-Origin-Resource-Policy` 헤더를 `cross-origin`으로 설정
   - `Access-Control-Allow-Origin` 헤더를 `*`로 설정
3. **타겟 이미지 모니터링**: `referrerpolicy="origin-when-cross-origin"` 속성이 있는 이미지 요소를 감지합니다 (콘솔 로그 확인 가능).

## 설치 방법
1. Chrome 브라우저를 켭니다.
2. 주소창에 `chrome://extensions`를 입력하여 이동합니다.
3. 우측 상단의 **'개발자 모드' (Developer mode)** 토글을 켭니다.
4. **'압축해제된 확장 프로그램을 로드합니다' (Load unpacked)** 버튼을 클릭합니다.
5. 이 폴더(`threads_fix_extension`)를 선택합니다.

## 디버깅
- 설치 후 Threads 페이지를 새로고침하세요.
- F12 개발자 도구의 Console 탭에서 "Threads Image CORS Fixer: active" 메시지를 확인할 수 있습니다.
