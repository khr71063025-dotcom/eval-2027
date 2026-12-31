# 2027 학생평가 전문가 연수 기본과정 · 실습 사이트

## 주소
- 전체: `https://khr71063025-dotcom.github.io/eval-2027/`
- 과목별: `.../eval-2027/c1/` ~ `.../eval-2027/c8/`

## 폴더
| 폴더 | 내용 | 고칠 때 |
|---|---|---|
| `c1` ~ `c8` | 과목별 슬라이드(`slides.json`)와 실습(`practices.js`) | 그 과목만 바뀜 |
| `c6/c6.js`, `c6/data.js` | 과목 6 실습 프로그램 | 과목 6만 바뀜 |
| `common` | 로그인·화면·저장 등 모든 과목이 같이 쓰는 부분 | 전 과목에 반영 |

- 실습 문구 고치기: `cN/practices.js`에서 해당 `add({ id: ... })` 안의 글을 고칩니다.
- 실습이 열리는 슬라이드 번호: `cN/practices.js` 위쪽 `PRX.map(N, { 슬라이드: ["실습 id"] })`.
- 실습 작성 예시(가상 교사 12명): `c2/examples.js`, `c4/examples.js`. 실습 화면 아래 '작성 예시 보기'에 읽기 전용으로 나오며 공유 저장소와 섞이지 않습니다.
- 강사 비밀번호: `common/app.js`의 `PW = "1234"`.
- 공유 저장소(Firebase) 설정: `common/firebase-config.js` · 저장 규칙: `firestore.rules`(Firebase 콘솔 > Firestore > 규칙에 붙여 넣음, 2027-07-01까지 쓰기 허용)
- 슬라이드는 PPT를 변환한 데이터라 직접 고치기보다 고친 PPT로 다시 변환합니다.
