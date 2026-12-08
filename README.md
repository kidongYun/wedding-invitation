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

GitHub Pages (https://kidongyun.github.io/wedding-invitation/). `.github/workflows/deploy.yml`이 처리합니다.

- `verify` : PR, `main` push 때 lint, 타입, 포맷, 빌드를 검사합니다.
- `deploy` : `verify` 통과 후 `main`에서 배포합니다. 저장소가 비공개인 동안은 건너뜁니다.

처음 배포할 때

1. 저장소를 공개로 전환합니다.
2. Settings → Pages → Source를 `GitHub Actions`로 선택합니다.
3. Settings → Secrets에 `GROOM_PHONE`, `BRIDE_PHONE`과 계좌(`GROOM_ACCOUNT`, `GROOM_FATHER_ACCOUNT`, `GROOM_MOTHER_ACCOUNT`, `BRIDE_ACCOUNT`, `BRIDE_FATHER_ACCOUNT`, `BRIDE_MOTHER_ACCOUNT`)를 등록합니다. 값은 `은행명 계좌번호` 형식이며, 비워두면 표시하지 않습니다.
4. Actions에서 워크플로를 직접 실행하거나 `main`에 push합니다.
