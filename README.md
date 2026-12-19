# 담아 쇼룸 (dama-showroom.github.io)

담아 쇼룸 통합 홈페이지입니다. **살림·겨울 2106종(🧸 장난감·완구·보드게임 169종 · 🎄 크리스마스 용품 42종 · ✏️ 학업·문구 345종 · 🧴 생필품·주방 소모품 · 📱 디지털·모바일 32종 · 🔥 할인 특가 · ▶ 실사 영상 5종 포함) · 밀키트·간편식 505종(🥬 로켓프레시 신선식품 248종 포함) · 건강·다이어트·간식 221종(쿠팡 2832종) + 담백한곳간 스마트스토어 직영특가 10종**을 한 페이지에서 소개합니다.

- 라이브 주소: https://dama-showroom.github.io
- 스마트스토어: https://smartstore.naver.com/dambaek_food
- 인스타그램: https://www.instagram.com/dama_harunote/
- 네이버 블로그: https://blog.naver.com/ehdwls312132

## 구성

- `index.html` — 통합 쇼룸 한 장 (마크업 + 인라인 CSS/JS, 외부 라이브러리 없음)
- `assets/` — 쿠팡 상품 이미지·히어로 이미지 3장·담아 프로필·릴스 실사 영상 5개(`living/01·36·38·95.mp4` 등)·공유 이미지 `og.jpg`
- `assets/store/` — 담백한곳간 직영특가 10종 상품 이미지(`goguma.jpg` 등)·스토어 히어로 `hero-store.jpg`
- `.nojekyll` — GitHub Pages 에서 Jekyll 빌드 없이 정적 파일 그대로 서빙

## 화면 기능

- 🎄🧸 **Christmas & 2027 New Year Edition (연말·크리스마스 + 새해 준비 특집)**: 딥그린·버건디 레드·골드 홀리데이 테마(라이트/다크 모드 대응) · 히어로 조명 가랜드 + `🎄 CHRISTMAS & 2027 · 연말·새해 준비 특집` 배지 · 은은하게 내리는 눈송이(`#snow`, `pointer-events:none`, `prefers-reduced-motion` 시 끔) · 카드 상단 리본 스트라이프 · 크리스마스 이벤트 배너·모달·출석 도장 스타일 · 🧸 아기·어린이 장난감·🎄 크리스마스 용품·📓 2027 다이어리·🍷 연말 홈파티 안주 인기 상품 특집
- 상단 큰 테마 탭: 전체 2832 / 🧺 살림·겨울 2106 / 🍲 밀키트·간편식 505 / 🥤 건강·다이어트·간식 221 / 🍊 담백한곳간 직영특가 10
- 🍊 담백한곳간 직영특가: 스마트스토어 상품 10종을 실제 상품 페이지(`https://smartstore.naver.com/dambaek_food/products/{채널상품번호}`)로 바로 연결 (할인율·최종 할인가·옵션별 가격·무료배송)
- 📸 인스타그램 · 📝 네이버 블로그 · ▶️ 유튜브 공식 채널 링크 (상단 + 푸터)
- 🔗 쇼룸 링크 복사 버튼(상단 히어로·푸터): 모바일은 `navigator.share` 우선, 그 외에는 `https://dama-showroom.github.io` 클립보드 복사 + "링크가 복사되었어요!" 토스트
- 🎁 오픈 기념 이벤트 배너(히어로 아래) → 누르면 상세 안내 모달 (담백한곳간 리뷰 이벤트 · 담아 쇼룸 구매 인증 이벤트 — 배민 쿠폰·네이버페이·카카오페이 상품권 추첨 + 이벤트 2 당첨 스토리 인증 혜택 3가지(당첨 확률 2배 · 담백한곳간 시크릿 사은품/1,000원 할인 · 친구 태그+스토리 공유 시 추첨 인원 1명 추가) + 이벤트 3 초대만 해도 사은품 증정 + 이벤트 4 블로그 후기 태그(#내돈내산 #담아 #담아쇼룸 #담백한곳간 #추천템 5개 이상) 추첨 + 💌 친구 초대(공유) 보너스 · 📅 매일 출석체크 이벤트)
- 🎁 첫 접속 이벤트 공지 팝업(`#welcomeModal`, 페이지당 1개): 오늘 하루 안 보기(localStorage 날짜, 자정까지) · 일주일 동안 안 보기(7일) · 닫기(×)
- 📅 매일 출석체크 (Event 03): `localStorage`(`dama-showroom-attendance-v1`) 기반 7일 출석 스탬프 판, 하루 1회 도장(연속/누적 일수 표시), 7일 달성 시 축하 배지 + `@dama_harunote` DM 안내·CTA
- 세부 카테고리 탭(테마별), 인기 검색어, 초성·키워드 검색(쿠팡 2832종 + 직영특가 10종, 연관 검색어·연관 상품 드롭다운)
- 가격 낮은 순(기본) / 가격 높은 순 정렬 토글
- 상품 카드: 쿠팡 파트너스 단축 링크 / 직영특가 카드는 스마트스토어 상품 페이지로 새 창에서 열림

## 고치기

이 저장소의 `index.html` 은 워크스페이스 빌드 스크립트(`work/dama-showroom-gh-build/build_site.py`)가
`work/dama-showroom-site/` 에 만들어 내는 결과물입니다. 고칠 때는 빌드 원본을 고친 뒤 다시 빌드해
커밋·푸시합니다. (상품 데이터는 각 쇼룸의 index.html 에서 추출, 직영특가 10종은 `prepare_store_assets.py` 가
라이브 스냅샷에서 `store_products.json` 과 `assets/store/` 이미지를 만듭니다)

재빌드: `python3 work/dama-showroom-gh-build/prepare_store_assets.py && python3 work/dama-showroom-gh-build/build_site.py`

## 안내 문구

이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
