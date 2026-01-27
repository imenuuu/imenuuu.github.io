# 배포 문제 해결 가이드

## README가 계속 보이는 경우

### 1. GitHub Pages 설정 확인
1. GitHub 저장소로 이동: https://github.com/imenuuu/imenuuu.github.io
2. Settings > Pages 메뉴로 이동
3. **Source**를 **"gh-pages"** 브랜치로 설정
4. **폴더**는 **"/ (root)"**로 설정
5. Save 클릭

### 2. gh-pages 브랜치 확인
터미널에서 다음 명령어 실행:
```bash
git fetch origin
git branch -a
```

`remotes/origin/gh-pages` 브랜치가 보여야 합니다.

### 3. gh-pages 브랜치 내용 확인
GitHub 웹사이트에서:
1. 브랜치를 "gh-pages"로 전환
2. `index.html` 파일이 있는지 확인
3. `.nojekyll` 파일이 있는지 확인
4. `static` 폴더가 있는지 확인

### 4. 배포 재시도
```bash
cd portfolio
npm run deploy
```

배포가 완료되면 다음과 같은 메시지가 표시됩니다:
```
Published
```

### 5. 캐시 클리어
브라우저 캐시를 클리어하거나 시크릿 모드로 접속해보세요.

### 6. 배포 로그 확인
배포 중 에러가 있는지 확인하세요. 일반적인 에러:
- Git 인증 오류: GitHub 토큰 설정 필요
- 권한 오류: 저장소에 대한 쓰기 권한 확인

## 수동 배포 방법

만약 `npm run deploy`가 작동하지 않는다면:

```bash
cd portfolio
npm run build
cd build
git init
git add .
git commit -m "Deploy portfolio"
git branch -M gh-pages
git remote add origin https://github.com/imenuuu/imenuuu.github.io.git
git push -f origin gh-pages
```

## 확인 사항 체크리스트

- [ ] `package.json`에 `homepage` 필드가 올바르게 설정되어 있음
- [ ] `public/.nojekyll` 파일이 존재함
- [ ] `npm run build`가 성공적으로 완료됨
- [ ] `build` 폴더에 `index.html`이 있음
- [ ] GitHub Pages 설정에서 Source가 "gh-pages" 브랜치로 설정됨
- [ ] 배포 후 몇 분 기다림 (GitHub Pages 업데이트 시간)
