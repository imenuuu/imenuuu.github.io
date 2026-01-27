# GitHub Pages 배포 가이드

## 배포 전 준비사항

1. GitHub 저장소 생성 및 연결
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/imenuuu/imenuuu.github.io.git
   git branch -M main
   git push -u origin main
   ```

2. gh-pages 패키지 설치
   ```bash
   cd portfolio
   npm install
   ```

## 배포 방법

### 첫 배포
```bash
npm run deploy
```

### 이후 업데이트 배포
코드를 수정한 후:
```bash
git add .
git commit -m "Update portfolio"
git push
npm run deploy
```

## GitHub Pages 설정 확인

1. GitHub 저장소로 이동
2. Settings > Pages 메뉴로 이동
3. Source를 "main" 브랜치로 설정
4. 폴더는 "/ (root)" 또는 "/build"로 설정 (배포 방식에 따라)
5. Save 클릭

## 배포 후 확인

배포가 완료되면 약 1-2분 후 다음 URL에서 확인할 수 있습니다:
- https://imenuuu.github.io

## 문제 해결

### 404 에러가 발생하는 경우
- `package.json`의 `homepage` 필드가 올바른지 확인
- GitHub Pages 설정에서 Source가 "main" 브랜치로 설정되어 있는지 확인
- 배포 후 몇 분 기다린 후 다시 시도
- main 브랜치에 build 폴더의 파일들이 올라갔는지 확인

### 빌드 에러가 발생하는 경우
- `npm run build`를 먼저 실행하여 빌드가 성공하는지 확인
- TypeScript 오류나 린트 오류가 있는지 확인
