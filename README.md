# 센스픽

2030을 위한 AI 선물 컨시어지 (Next.js + Tailwind). 기획 문서는 `../PRD.md`.

## 실행
```bash
cp .env.example .env.local   # 키를 채우세요 (비워도 더미 모드로 동작)
npm install
npm run dev
```

- `ANTHROPIC_API_KEY`가 있으면 `/api/recommend`가 Claude(기본 `claude-haiku-5-5`, `ANTHROPIC_MODEL`로 변경)로 추천합니다. 키가 없거나 호출이 실패하면 더미 엔진으로 대체됩니다.
- `NAVER_CLIENT_ID` / `NAVER_CLIENT_SECRET`가 있으면 상품 상세의 제휴몰 가격·링크를 네이버 쇼핑 검색으로 가져옵니다.
- 더미 모드에서 채팅에 `오류테스트`를 포함해 보내면 실패 UI를 확인할 수 있습니다(첫 시도만 실패).

## 배포 (Vercel)
```bash
npm i -g vercel
vercel login
vercel                 # 첫 실행: 프로젝트 연결 (Framework: Next.js 자동 인식)
vercel env add ANTHROPIC_API_KEY production
vercel env add NAVER_CLIENT_ID production
vercel env add NAVER_CLIENT_SECRET production
vercel --prod
```
환경변수는 Vercel 대시보드(Settings → Environment Variables)에서도 등록할 수 있습니다. 환경변수를 추가·변경한 뒤에는 다시 `vercel --prod`로 배포해야 반영됩니다.

## 클릭 추적 확인
상품 상세에서 "네이버에서 보기"를 누르면 `POST /api/track`이 호출되고, 서버 로그에 한 줄이 남습니다.
```json
{"tag":"sensepick_click","at":"…","session_id":"…","product_id":"p01","mall":"…","source":"naver"}
```
- 로컬: `npm run dev` 터미널 출력에서 확인
- 배포: `vercel logs <배포-URL>` 또는 대시보드 Logs에서 `sensepick_click` 검색
- 수집 항목은 익명 세션 ID(탭을 닫으면 사라짐), 상품 ID, 몰 이름, 가격 출처, 시각뿐입니다. 회원 DB는 없습니다.
