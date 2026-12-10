# 포트폴리오 품질·보안 검증 보고서

- 검증일: 2026-12-10 (KST)
- 저장소: smoothie-99/portfolio
- 배포 전 대상 브랜치: feat/portfolio-career-projects
- 운영 대상: https://hs-engineer.vercel.app/
- 운영 설정 기준 커밋: `50b1d4f380312ea8b1027d699eabcd4ff55d14a6`
- 최종 소스 기준: `60d543f3834759fa869eb4a03ccf518a99708b74`
- 환경: Windows, Git Bash, Chrome DevTools, Node.js, 로컬 HTTP 서버(루프백 8000번), Gitleaks 8.30.1
- 범위: 정적 HTML/CSS/JavaScript 포트폴리오, 프로젝트 7개 및 상세 모달, 추적 파일과 접근 가능한 Git 이력. 연결된 외부 프로젝트 자체는 범위 제외.
- 판정 근거: 사용자 직접 실행 결과 및 확인 보고, AI의 GitHub 소스 검토. 별도 원본 Lighthouse 보고서나 HAR 파일은 확보하지 않음.

## 1. 요약

배포 전 검사에서 확인된 주요 기능과 보안 검사 기준을 충족했다. UI 및 품질 결함 3건을 수정하고 재검증했으며, Gitleaks에서 비밀값 탐지 0건을 확인했다. 최종 소스 정리 이후 성능 점수 94점은 자체 목표(90 이상)를 충족한다. 운영 환경에서 TLS 1.3 및 보안 헤더 6종을 확인하고 CSP 관련 SEO 회귀 결함을 추가 수정했다. 최종 운영 Lighthouse 4개 영역 100점은 사용자 보고 결과이며, 마지막 수정 이후 헤더 및 robots.txt 응답과 Gitleaks 재검사 결과를 추가 확보했다. 기능별 회귀 로그는 미첨부 상태다.

## 2. 품질 검증

| ID | 검사 | 기준 및 확인 결과 | 판정 |
|---|---|---|---|
| QA-01 | 반응형 | 526×730에서 가로 오버플로 0px, 프로젝트 7개 직접 출력 확인. 추가 목표 해상도 1366×768, 1920×1080, 768×1024, 390×844 확인 완료 사용자 보고 | 통과(추가 해상도별 원본 미첨부) |
| QA-02 | 링크 | 내부 링크 9개 대상 존재, 오류 0개. 외부 링크 및 모달 링크 수동 확인 사용자 보고 | 통과 |
| QA-03 | 모달 | 7개 프로젝트 상세 내용, 열기/닫기, 스크롤, 데이터 전환 확인 사용자 보고 | 통과 |
| QA-04 | 키보드 | Tab, Shift+Tab, Enter, Space, Escape, 초점 표시 및 복귀 확인 사용자 보고 | 통과 |
| QA-05 | 제목 계층 | 소스 검사에서 h1~h3 구조 확인 | 통과(정적 검사) |
| QA-06 | 명도 대비 | 주요 텍스트 조합 계산 4.63:1~11.77:1, 모달 포함 추가 확인 완료 사용자 보고 | 통과(개별 모달 측정값 미첨부) |
| QA-07 | Console | 사용자 기능 실행 중 오류 없음 보고. 이후 Lighthouse에서 favicon 404 발견 및 수정 | 통과(수정 후 재검사 보고) |
| QA-08 | Lighthouse | 자체 목표 각 90점 이상. 결함 수정 후 4개 항목 100점 보고, 최종 회귀 Performance 94점 | 기준 충족(기기별 최종 원본 미첨부) |

### Lighthouse 측정 기록

| 시점 | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| 최초 | 100 | 100 | 96 | 90 |
| 결함 수정 후 | 100 | 100 | 100 | 100 |
| 최종 소스 정리 후 | 94 | 미기재 | 미기재 | 미기재 |
| 운영 보안 헤더 적용 후 | 100 | 100 | 100 | 91 |
| robots.txt/CSP 수정 후 운영 재검사 | 100 | 100 | 100 | 100 |

최종 성능 측정: FCP 0.4s, LCP 0.4s, TBT 0ms, CLS 0, Speed Index 2.7s. 요약 LCP와 세부 렌더링 지연 4,300ms가 불일치하므로 원인을 확정하지 않았다. 4.1KiB CSS의 렌더 차단 및 캐시 권고는 배포 환경에서 재평가한다. 100점 자체를 목표로 추가 수정하지 않는다.

## 3. 결함 관리

| ID | 문제 | 원인 및 수정 | 재검증 |
|---|---|---|---|
| QA-BUG-01 | 모달 내부 여백 클릭 시 종료 | dialog 자체를 클릭 대상으로 판단하던 코드에 경계 좌표 및 pointerdown 조건 추가 | 좌표 판정 사례 7개 통과, 사용자 브라우저 재검증 6개 완료 |
| QA-BUG-02 | favicon.ico 404 | 로컬 SVG favicon 생성 및 HTML 명시 연결 | Lighthouse 재검사 100점 보고 |
| QA-BUG-03 | 링크 크롤링 경고 | href 없는 모달 앵커가 유력 원인. 실제 주소가 있을 때만 앵커 동적 생성, rel 속성 설정 | 정적 href 누락 0개, Lighthouse SEO 100점 보고 |
| QA-BUG-04 | robots.txt Lighthouse 검사 실패(CSP violation) | connect-src 'none'을 'self'로 변경하고 루트 robots.txt 추가. 외부 출처 연결 제한 및 다른 헤더 유지 | 운영 Lighthouse 전 영역 100점 사용자 보고 |

## 4. 보안 검증

| ID | 검사 | 결과 | 판정 |
|---|---|---|---|
| SEC-01 | 개인정보 | 추적 파일 및 이미지 육안 검사 사용자 보고, 공개 연락처와 비공개 정보 구분 | 통과(확인 범위) |
| SEC-02 | 민감정보 | git grep 비밀번호·토큰·키 및 사설 IP 패턴 출력 없음, 초기 파일 목록에 .env/개인키 없음 | 통과(패턴 범위) |
| SEC-03 | Secret Scanning | Gitleaks Git 이력 최초 31 commits, 219.02KB, 375ms, no leaks found. 최종 Git 및 dir 재검사 모두 no leaks found 보고 | 통과 |
| SEC-04 | DOM XSS | 위험 함수 검색 0건, textContent/createElement 사용 확인, 링크는 정적 프로젝트 데이터에서 생성. 이전 hash 처리 파일은 미사용 확인 후 제거 | 통과(정적 검토 범위) |
| SEC-05 | 네트워크 | 사용자 단계 완료 보고. 외부 자동 요청, Fetch/XHR, WS, 실패 요청 검사 대상 | 완료 보고(개별 로그 미첨부) |
| SEC-06 | 운영 HTTPS 및 헤더 | HTTPS 200, HTTP 308, 인증서 검증 성공, TLS 1.3, 보안 헤더 6종 실응답 확인(PR #5 이후) | 통과(관측 범위); PR #6 이후 헤더 재검증 완료; Mixed Content 개별 기록 미첨부 |

### 재현 명령

```bash
git status
git rev-parse HEAD
git ls-files
node --check script.js
git grep -nE 'innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\(|new Function' -- '*.js' '*.html'
git fetch --all
gitleaks git . --log-opts="--all" --redact --verbose
gitleaks dir . --redact --verbose
npx serve . --listen tcp://127.0.0.1:8000
```

브라우저에서 로컬 주소에 접속하여 DevTools Console/Network와 Lighthouse를 실행한다. grep의 일치 없음은 종료 코드 1일 수 있다. 민감값 원문을 공개 보고서에 첨부하지 않는다.

## 5. 소스 정리 및 최종 회귀 검사

- 추적 파일 18개에서 9개로 감소(50%): 미사용 CSS 1개, JavaScript 1개, 이미지 7개 제거.
- 미사용 외부 CDN 아이콘 URL 상수 제거.
- 최종 소스 커밋에서 추적 파일 9개, Working Tree clean, 원격 작업 브랜치 동기화, node --check 출력 없음 확인.
- 최종 Gitleaks Git/dir 검사 모두 탐지 0건 사용자 보고.
- 최종 브라우저 성능 94점 확인. 정리 이후 기능별 회귀 체크리스트 및 Desktop/Mobile 각각의 최종 점수는 개별 결과 미확보 상태이므로 병합 전 확인 권장.

## 6. 검사 한계

Gitleaks와 키워드 검색은 규칙 기반 탐지이며 모든 비밀값이나 개인정보의 부재를 보장하지 않는다. 접근 불가능한 삭제 이력, 이미지 메타데이터 및 연결된 외부 저장소 전체는 별도 검증하지 않았다. 정적 DOM 검토와 Lighthouse는 침투 테스트를 대체하지 않는다. 로컬 HTTP 검사는 운영 서버의 TLS 및 보안 헤더, 캐시 정책을 입증하지 않는다.

## 7. AI 활용과 본인 수행

- AI: 통합 UI 및 모달 코드 개선, 검사 절차 제안, 소스 참조 및 위험 함수 검토, 결함 수정, 보고서 정리.
- 본인: 로컬 브라우저 기능·접근성 검사, Lighthouse 실행, 모달 오류 발견, 개인정보 육안 검사, Gitleaks 실행, 미사용 파일 및 코드 정리와 Git 반영.
- 판단: 본인이 실제 실행 결과와 디자인 요구를 확인하고, 성능 목표를 충족한 상태에서 불필요한 추가 수정 대신 배포 검증을 선택했다.

## 8. 결론 및 후속 작업

배포 및 보안 강화 이후 운영 Lighthouse 네 영역 모두 100점을 달성했다는 사용자 보고를 확보했다. HTTPS/TLS와 6개 선정 헤더의 적용을 실응답으로 확인했다. 마지막 변경 이후 헤더 재조회도 완료했으며 기능별 회귀 결과를 별도로 보관하면 검증 추적성을 높일 수 있다. 검증 범위 밖 취약점 부재 또는 완전한 보안을 보장하지 않는다.

## 9. 운영 환경 보안 검증 상세 (2026-12-10 KST)

Production: https://hs-engineer.vercel.app/

| 항목 | 실제 확인 결과 |
|---|---|
| HTTPS | HTTP 200 OK |
| HTTP 전환 | 308 Permanent Redirect, HTTPS Location |
| 서버 인증서 | 와일드카드 *.vercel.app, 호스트명 검증 성공 |
| 발급 기관 | Google Trust Services WR1 |
| 유효기간 (UTC) | 2026-10-31 11:46:10 ~ 2027-01-29 11:46:09 |
| 신뢰 검증 | Verify return code: 0 (ok) |
| 협상 프로토콜 | TLS 1.3 |
| Cipher | TLS_AES_128_GCM_SHA256 |
| 키 교환 | X25519 |

인증서 유효기간은 검사 시점의 값이며 갱신 시 달라질 수 있다. 구형 TLS 차단 여부는 별도 검사하지 않았다. 세션 PSK 및 티켓 등 세션 관련 원문은 기록하지 않는다.

### 보안 헤더 적용 전후

| 헤더 | 최초 운영 | PR #5 적용 후 실응답 |
|---|---|---|
| Strict-Transport-Security | 적용 | max-age=63072000; includeSubDomains; preload |
| Content-Security-Policy | 없음 | default-src 'none'; 동일 출처 스크립트·스타일·이미지, connect-src 'none' |
| X-Content-Type-Options | 없음 | nosniff |
| X-Frame-Options | 없음 | DENY |
| Referrer-Policy | 없음 | strict-origin-when-cross-origin |
| Permissions-Policy | 없음 | camera=(), microphone=(), geolocation=(), payment=(), usb=() |

선정 헤더 적용 범위 1/6 → 6/6. 이는 전체 보안 점수가 아니다. HSTS preload 지시어는 실제 preload 목록 등록을 증명하지 않는다. 공개 정적 콘텐츠의 Access-Control-Allow-Origin: *는 관측했으나 인증 데이터 노출로 판단하지 않았다.

PR #5에서 설정을 추가했고 PR #6에서 robots.txt 검사 회귀를 수정했다. 최종 설정은 connect-src 'self'로 동일 출처 연결을 허용하며 그 외 출처 연결 차단과 다른 헤더를 유지한다. robots.txt는 User-agent: * 및 Allow: /로 공개 크롤링을 허용한다. 최종 운영 Lighthouse 점수는 사용자 보고 기준 100/100/100/100이다. 최종 응답 헤더와 robots.txt는 2026-12-10 14:55:56~57 UTC의 사용자 제공 curl 결과로 재확인했다.

### 재현 및 유지관리

```bash
curl -sI https://hs-engineer.vercel.app/
curl -i https://hs-engineer.vercel.app/robots.txt
curl -I http://hs-engineer.vercel.app/
openssl s_client -connect hs-engineer.vercel.app:443 -servername hs-engineer.vercel.app -verify_hostname hs-engineer.vercel.app -verify_return_error < /dev/null
```

배포 변경 시 Console/Network, 모달 7개, CSP 및 Mixed Content 오류 여부, Lighthouse Desktop/Mobile을 재검사하고 결과를 보관한다. 신규 커밋은 Gitleaks로 재검사한다. 현재 보고서 갱신 커밋은 애플리케이션 변경이 아닌 문서 변경이다.

### 최종 제출 전 재검사

- HTTPS 루트 및 robots.txt: HTTP 200, 선정 보안 헤더 6개 유지, CSP connect-src 'self' 확인.
- robots.txt: text/plain; charset=utf-8, User-agent: *, Allow: / 확인.
- Gitleaks Git: 37 commits, 약 247.86 KB, 160ms, no leaks found.
- Gitleaks dir: 약 68.98 KB, 42.7ms, no leaks found.
- QA-BUG-04: Lighthouse 전 영역 100점 사용자 보고 및 최종 curl 결과로 재검증 완료.
- 위 재검사는 문서 갱신 전 사용자 실행 결과이며, 이후 문서 커밋 자체는 해당 스캔 범위에 포함되었다고 주장하지 않는다.
