# wedding-invitation

모바일 청첩장 프로젝트

[juhonamnam/wedding-invitation](https://github.com/juhonamnam/wedding-invitation) (MIT, `LICENSE` 참고) 기반입니다.

## 실행

```bash
npm install
cp .env.example .env
npm run dev
```

## 수정할 곳

- `src/const.ts` : 이름, 날짜, 예식장, 연락처, 계좌
- `src/images/`, `public/preview_image.png` : 사진
- `src/component/` : 화면별 글귀

## 배포

GitHub Pages. 저장소 공개 전환 후 `.github/workflows/deploy.yml`에 `main` push 트리거를 다시 추가합니다.
