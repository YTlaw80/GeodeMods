# Geode Mods

[Visit the site · 웹사이트 열기](https://ytlaw80.github.io/GeodeMods/)

A Korean and English guide to ytlaw80's Geometry Dash mods for Geode. Select a mod to see setup instructions, requirements and project links. The site links to releases in the individual repositories.

ytlaw80이 만든 지오메트리 대시용 Geode 모드를 한곳에 모았습니다. 모드 이름을 누르면 주요 기능과 사용법을 볼 수 있습니다. **Korean Patch는 Korean Text API와 함께 설치하세요.**

| Project | 기능 | Purpose |
| --- | --- | --- |
| [Korean Patch](https://github.com/YTlaw80/KoreanPatch) | 게임, 에디터, 주요 모드 한글화 | Korean translations for the game, editor and supported mods |
| [Korean Text API](https://github.com/YTlaw80/KoreanText) | 한글 표시와 입력, 글꼴 선택 | Korean rendering, input and font selection |
| [Multi Profile](https://github.com/YTlaw80/MultiProfile) | 프로필별 세이브, 모드 설정과 리소스 분리 | Separate game saves, mod settings and resources |
| [Release Radar](https://github.com/YTlaw80/ReleaseRadar) | GitHub·GitLab 릴리스 호환성 확인 | Compatible updates from GitHub and GitLab |

Browse the four in-game screenshots with the arrows or swipe. Open an image, then tap it again to view it at full size.

화살표를 누르거나 좌우로 밀어 네 모드의 실제 게임 화면을 볼 수 있습니다. 이미지를 열고 한 번 더 누르면 원본 크기로 확대됩니다.

## Local preview · 로컬 미리보기

Run this in the project directory and open [the preview](http://127.0.0.1:8000/). No build step is needed.

프로젝트 폴더에서 아래 명령을 실행한 뒤 [미리보기](http://127.0.0.1:8000/)를 여세요. 별도 빌드는 필요 없습니다.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Updates · 업데이트

- GitHub Pages publishes the root of `main`. Edit the bilingual catalog and fallback versions in `app.js`. Keep the package names in sync with release assets.
- 페이지를 열면 공개 GitHub API에서 릴리스와 설치 파일 유무를 확인합니다. 조회에 실패하면 `app.js`에 기록된 버전과 기본 링크를 표시합니다. 설치 파일은 각 프로젝트의 최신 릴리스에서 직접 받습니다.
- The language preference is stored locally in the browser. 언어 선택은 현재 브라우저에 저장됩니다.

## Credits · 출처

- [Toonation icon](https://front.cdn.toona.xyz/assets/main/toonation/apple-touch-icon.png?v=2) from [Toonation](https://toon.at/ko/index).
- The [site icon](assets/cat.svg), [cat mascot](assets/cat-mascot.png) and [profile artwork](assets/ytlaw80-avatar.png) are based on the cat cube reference supplied by ytlaw80.
- Mod icons from the four linked projects by ytlaw80. Korean Patch credits bpforest for the GDKP artwork.
- [Outfit](https://github.com/Outfitio/Outfit-Fonts) by The Outfit Project Authors, bundled under the [SIL Open Font License 1.1](assets/Outfit-OFL.txt).
- In-game screenshots captured in Geometry Dash on macOS with Korean Patch enabled. Installed fonts and release status may vary. 게임 화면은 한글 패치를 켠 상태에서 촬영했습니다. 설치한 글꼴과 업데이트 상태는 환경에 따라 달라집니다.
