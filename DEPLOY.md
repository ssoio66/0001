# Bernard 정적 배포 안내

이 프로젝트는 백엔드 프록시 없이 동작하도록 장묘업/정신건강센터 데이터를 정적 JSON 파일로 포함합니다.

- 장묘업 데이터: `data/pet-funeral-services.json`
- 정신건강센터 데이터: `data/health-promotion-centers.json`

## 로컬 확인

파일을 직접 더블클릭해서 `file://`로 열면 브라우저 보안 정책 때문에 JSON 데이터 요청이 막힐 수 있습니다. 아래처럼 정적 서버로 확인하세요.

```powershell
cd C:\Users\Public\Documents\test\001
npm run static
```

브라우저 주소:

```text
http://127.0.0.1:5173/index.html
```

## 가장 쉬운 배포 방법: Netlify Drop

1. `C:\Users\Public\Documents\test\001` 폴더를 준비합니다.
2. https://app.netlify.com/drop 에 접속합니다.
3. `001` 폴더 전체를 드래그 앤 드롭합니다.
4. 생성된 Netlify URL을 제출합니다.

별도 백엔드 서버, API 키, Node 프록시 실행이 필요 없습니다.

## GitHub Pages로 배포하는 방법

1. GitHub에 새 저장소를 만듭니다.
2. `C:\Users\Public\Documents\test\001` 안의 파일을 저장소 루트에 업로드합니다.
3. GitHub 저장소의 `Settings > Pages`로 이동합니다.
4. `Deploy from a branch`를 선택하고 `main / root`를 지정합니다.
5. 배포 URL은 보통 `https://계정명.github.io/저장소명/` 형식입니다.

## 배포 시 포함해야 하는 핵심 파일

- `index.html`
- `styles.css`
- `app.js`
- `data/`
- 이미지/에셋 파일

`server.js`는 정적 배포에는 필요하지 않습니다.

## 실시간 날씨/대기질 API를 쓰는 배포 방법: Vercel

실시간 기상청/에어코리아 데이터를 쓰려면 정적 호스팅만으로는 부족합니다. Vercel Serverless Function을 사용하면 API 키를 프론트 코드에 노출하지 않고 `/api/environment`에서 안전하게 데이터를 가져올 수 있습니다.

필요한 환경변수:

```text
PUBLIC_DATA_SERVICE_KEY=공공데이터포털_일반_인증키
```

현재처럼 기상청과 에어코리아가 같은 일반 인증키를 사용하면 `PUBLIC_DATA_SERVICE_KEY` 하나만 넣으면 됩니다. 나중에 두 서비스의 키를 분리하고 싶다면 아래처럼 각각 넣을 수도 있습니다.

```text
KMA_SERVICE_KEY=기상청_단기예보_조회서비스_일반_인증키
AIRKOREA_SERVICE_KEY=한국환경공단_에어코리아_대기오염정보_일반_인증키
```

Vercel 배포 후 테스트 주소:

```text
https://배포주소.vercel.app/api/environment?lat=37.5665&lon=126.978&region=서울
```

응답에는 `weather`, `airQuality`, `walkAdvice`가 포함됩니다. 나중에 감정/헬스케어 대시보드에서는 이 `walkAdvice`와 Health Connect 지표를 함께 사용해 “오늘의 회복 신호” 근거로 보여주면 됩니다.
