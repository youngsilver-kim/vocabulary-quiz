# 주간 단어시험

**[단어시험 시작하기](https://GITHUB-ID.github.io/REPOSITORY/)**

영어 단어의 뜻을 보기 다섯 개 중에서 고르세요. 제출을 마치면 점수와 오답표가 나옵니다. 화면을 캡처하거나 **결과 이미지 저장**을 눌러 선생님께 보내세요.

## 매주 시험 바꾸기

[quiz.md](quiz.md)의 첫 줄이 시험에 표시되는 제목입니다. 예를 들어 `# 3주차 단어시험`으로 바꾸면 됩니다. 그 아래 표에는 이번 주 단어를 한 줄에 하나씩 적으세요.

```markdown
# 3주차 단어시험

| 단어 | 품사 | 뜻 |
| --- | --- | --- |
| attend | v. | 참석하다; 다니다 |
| lecture | n. | 강의 |
```

- 시험을 만들려면 각 단어마다 정답과 뜻이 겹치지 않는 보기 네 개를 뽑을 수 있어야 합니다. 서로 다른 뜻을 가진 단어를 최소 다섯 개 넣어 주세요.
- 뜻이 여러 개면 `;`으로 나누고, 표의 칸을 나누는 기호 `|`는 뜻 안에서 피해주세요. 품사는 비워도 됩니다.
- 표에 적은 단어가 모두 한 번씩 출제됩니다. 문제 순서와 보기 순서는 시험을 시작할 때마다 섞이고, 오답표는 단어장 순서대로 표시됩니다.
- GitHub에서 `quiz.md`만 수정해 저장하면 다음 배포부터 기존 시험 링크에서 새 단어가 나옵니다.

## GitHub Pages에 처음 올리기

1. 이 폴더 **안의 파일**을 GitHub 저장소에 올리세요. `index.html`과 숨김 파일 `.nojekyll`이 저장소 최상위에 있어야 합니다.
2. 저장소의 **Settings → Pages → Build and deployment**에서 **Deploy from a branch**를 선택하세요. 파일을 올린 브랜치(보통 `main`)와 **/(root)**를 선택하고 저장하세요.
3. 배포 후 Pages 설정에 표시되는 주소로 이 README 맨 위의 `https://GITHUB-ID.github.io/REPOSITORY/`를 한 번만 교체하세요. 학생에게는 저장소 주소를 알려 주면 됩니다.

[GitHub Pages 배포 설정 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 컴퓨터에서 미리 보기

이 폴더에서 `python3 -m http.server 8000`을 실행하고 브라우저에서 [로컬 시험 열기](http://localhost:8000/)를 선택하세요.
