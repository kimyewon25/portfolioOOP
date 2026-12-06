# 포트폴리오 객체지향(OOP) 설계 및 개선 보고서

## 1. 프로젝트 개요 및 실행 방법

본 프로젝트는 기존 개인 포트폴리오(`wwwroot/portfolio`)를 객체지향 프로그래밍(OOP) 원칙에 따라 리팩터링하고 탐색·상태 관리 기능을 확장한 로컬 제출물입니다. Next.js 정적 내보내기(`output: 'export'`)와 순수 JavaScript ESM 도메인 계층을 결합해, 브라우저 실행과 정적 배포(`out/`) 호환성을 유지하면서 도메인 규칙과 UI 상태를 명확히 분리했습니다.

- **의존성 설치**: `npm install`
- **로컬 개발 서버**: `npm run dev` (`http://localhost:3000`)
- **정적 사이트 빌드**: `npm run build` (`out/index.html` 등 정적 산출물 생성)
- **자동화 테스트 실행**: `npm test` (`node --test "tests/*.test.mjs"` — 외부 테스트 프레임워크 없이 Node.js 내장 테스트 러너로 4개 테스트 파일, 총 15개 테스트 실행)
- **로컬 제출 원칙**: GitHub 원격 저장소(`origin`)에 자동 배포 워크플로(`.github/workflows/deploy.yml`)가 연결되어 있으므로 **`git push` 없이** `C:\김예원\wwwroot\portfolioOOP` 로컬 폴더 내에만 모든 코드·테스트·문서를 보관합니다.

---

## 2. 변경 전후 비교 기준선

- **비교 기준선**: 기존 `wwwroot/portfolio`와 동일한 로컬 Git 커밋 **`37d8318`**(`docs: 배포 도메인 주소(kimyewon25.github.io) 반영`)이 Git 이력에 그대로 보존되어 있습니다.
- **변경 전후 비교 명령**: `git diff 37d8318` 또는 `git diff 37d8318 -- pages/index.js`로 기준선 대비 전체 변경 내역을 즉시 대조할 수 있습니다.
- **구조 변화 요약**:
  - **변경 전(`37d8318`)**: `pages/index.js`(1,057줄) 단일 파일에 Hero~Contact 섹션 데이터와 JSX 렌더링이 모두 하드코딩되어 있고, 도메인 검증·검색·필터·섹션별 상태 관리가 부재했습니다.
  - **변경 후**: 도메인·검증·탐색·상태 계층을 `lib/portfolio/*.mjs`로 분리하고, UI 프리젠터(`components/portfolio/*.js`)가 뷰 모델만 소비하도록 개편하여 `pages/index.js`를 약 511줄의 조합 계층으로 단순화했습니다.

---

## 3. 개선 대상 및 이유

1. **하드코딩된 콘텐츠의 도메인 객체화 및 검증**: 기존 JSX에 흩어져 있던 프로젝트(4), 기술·자격증(21), 활동(3), 성장 여정(4), 연락처(3)를 `PortfolioEntry` 계층과 `PortfolioCatalog`로 통합해 필수 필드 누락, 중복 ID, 미등록 섹션, 위험 URL(`javascript:` 등)을 생성 시점에 차단했습니다.
2. **프로젝트 키워드·다중 태그·카테고리·정렬 탐색 및 초기화**: 방문자가 관심 기술이나 분야별로 프로젝트를 빠르게 찾을 수 있도록 `FilterCriteria`와 `PortfolioQueryService`를 도입해 실시간 검색, 다중 태그 AND 필터, 카테고리 필터, 4가지 정렬(`default`, `title-asc`, `title-desc`, `highlight-first`), 원클릭 초기화를 제공합니다.
3. **섹션·카드별 독립 UI 상태 관리 및 `localStorage` 복원**: `SectionViewState`와 `PortfolioUIStateManager`로 섹션별 펼침/접힘과 프로젝트 상세 보기를 독립 격리하고, `localStorage`(`portfolio-oop-ui-state-v1`) 저장·복원 시 손상된 JSON이나 유효하지 않은 키가 들어와도 안전하게 기본 상태로 폴백합니다.

---

## 4. 핵심 설계 결정

### 결정 1: 정적 내보내기 호환 순수 JS ESM 도메인 계층(`.mjs`)과 React 프리젠터 분리
- **선택**: 도메인 모델·카탈로그·쿼리·상태 관리 로직을 React/Chakra UI에 전혀 의존하지 않는 순수 `.mjs` 모듈(`lib/portfolio/`)로 작성하고, React 컴포넌트(`components/portfolio/`)는 어댑터/프리젠터 역할만 맡겼습니다.
- **이유**: `package.json`의 설정을 변경하거나 별도 테스트 번들러를 추가하지 않고도 Next.js 정적 빌드(`output: 'export'`)와 Node.js 테스트(`node --test`) 양쪽에서 동일 모듈을 직접 실행·검증할 수 있습니다.

### 결정 2: 불변 값 객체 `FilterCriteria` 및 실패 시 기존 유효 상태 보존
- **선택**: `FilterCriteria`의 모든 갱신 메서드(`withKeyword`, `toggleTag`, `withCategory`, `withSortBy`, `clear`)가 새 인스턴스를 반환하도록 불변 객체로 설계했고, `PortfolioCatalog.addEntries()`의 일괄 선검증과 `PortfolioUIStateManager.tryUpdateCriteria()`·`clone()`을 도입했습니다.
- **이유**: 잘못된 정렬 모드나 공백 카테고리 같은 예외 입력이 들어와도 `PortfolioValidationError`만 반환하고 직전 유효 상태를 그대로 보존합니다. 또한 `clone()` 기반 상태 갱신으로 React StrictMode의 이중 호출 환경에서도 이전 상태를 제자리 변이(in-place mutation)하지 않습니다.

---

## 5. 주요 객체 책임·협력 구조 및 OOP 적용 근거

| 모듈 / 클래스 | 주요 책임 | 핵심 협력 및 불변식 |
| --- | --- | --- |
| `PortfolioEntry` 및 5개 서브클래스 (`ProjectEntry`, `SkillEntry`, `ActivityEntry`, `JourneyStepEntry`, `ContactEntry`) | 도메인 항목의 필수 속성 검증, 태그 정규화(대소문자 중복 제거), 검색 대상 필드·정렬 가중치·뷰 모델 생성 | `PortfolioValidationError`로 잘못된 필드·URL(`http`/`https`, 연락처 `mailto:`) 차단 |
| `PortfolioCatalog` | 섹션 메타데이터(`DEFAULT_SECTIONS`)와 항목 집합 보관, 고유 태그/카테고리 집계 | `addEntry`/`addEntries` 시 `instanceof PortfolioEntry`, 섹션 등록 여부, ID 중복을 원자적으로 검증 |
| `FilterCriteria` & `PortfolioQueryService` | 불변 검색/필터/정렬 조건 표현 및 섹션 항목 질의 실행 | `querySection()`이 `matchesQuery`·`hasTag`(AND)·카테고리·정렬 전략을 조합해 `{ items, totalCount, matchedCount, isFiltered }` 반환 |
| `SectionViewState` & `PortfolioUIStateManager` | 섹션별 펼침 상태(`#expanded`) 및 상세 보기 ID(`#expandedDetailIds`) 관리, `snapshot()`/`hydrate()` | 미등록 `sectionKey`·타 섹션 `entryId` 거부, `resetFilters()` 시 섹션 펼침 상태 유지 |

**협력 흐름**: `pages/index.js`가 `createDefaultPortfolioCatalog()`로 생성한 `PortfolioCatalog`를 `PortfolioQueryService`와 `PortfolioUIStateManager`에 주입합니다. 사용자 입력이 발생하면 `PortfolioUIStateManager`가 불변 `FilterCriteria` 또는 `SectionViewState`를 검증·갱신하고, `PortfolioQueryService.querySection('projects', criteria)`가 반환한 도메인 객체들을 각 프리젠터 컴포넌트가 `toDisplayModel()`로 변환해 렌더링합니다.

**OOP 개념 적용 위치와 이유**:
- **캡슐화**: ES private 필드(`#id`, `#entries`, `#sectionStates`, `#criteria`)와 방어적 복사(`tags`, `links`, `getAllEntries()`)로 외부의 임의 상태 변조를 방지했습니다.
- **상속과 다형성**: `PortfolioEntry`의 `toDisplayModel()`, `getSearchableFields()`, `getSortWeight()`를 각 서브클래스가 오버라이드해, `PortfolioQueryService`가 구체 클래스를 `switch`로 분기하지 않고도 일관되게 검색·정렬합니다.
- **합성과 단순성**: `PortfolioUIStateManager`는 `SectionViewState` 맵과 `FilterCriteria`를 합성(composition)해 책임을 나눴습니다. 반면 단일 구현체만 존재하는 불필요한 추상 인터페이스나 단순 위임 래퍼는 배제해 과잉 설계를 피했으며, `catalog.registerSection()`만으로 새 섹션을 확장할 수 있습니다.

---

## 6. 동작 검증 사례 및 실제 확인 결과

`npm test`(4개 파일, 총 15개 테스트) 및 `npm run build`를 실행해 모든 동작을 검증했습니다.

| 검증 범주 | 입력 / 요청 조건 | 예상 결과 | 실제 확인 결과 |
| --- | --- | --- | --- |
| **정상 동작** | `createDefaultPortfolioCatalog()` 호출 및 `querySection('projects', ...)`로 키워드(`'Wav2Vec2'`), 다중 태그(`'Python'`+`'FastAPI'`), 정렬(`'title-asc'`) 실행 | 6개 섹션·35개 항목 생성, 키워드 시 `lope` 1건, 다중 태그 시 `moana` 1건, 오름차순 `[lope, mischief, moana, pintos]` 및 다형성 `kind` 반환 | **통과** (`portfolio-domain.test.mjs`, `portfolio-query-state.test.mjs` 해당 케이스 모두 통과) |
| **경계 / 예외** | 공백 `title`, 빈 `highlights`, 위험 URL(`javascript:alert(1)`), 중복 ID, 배치 내 부분 오류(`addEntries`), 잘못된 `sortBy`(`'invalid-sort'`), 미존재 섹션(`'awards'`) 토글, 미매칭 검색어(`'zzzz'`) | 생성자·카탈로그·상태 관리자는 `PortfolioValidationError`를 던지고 기존 유효 목록/상태/기준을 그대로 유지; 미매칭 검색·미등록 태그는 예외 없이 `matchedCount === 0` 반환 | **통과** (배치 롤백 후 `batch-valid-1` 미등록, `tryUpdateCriteria()` 실패 시 직전 `Moana`/`title-asc` 유지 확인) |
| **상태 유지 · 격리 · 초기화** | `'projects'` 접기 및 `'lope'` 상세 펼침 후 타 섹션 확인; `snapshot()` JSON 직렬화 후 `hydrate()` 및 손상된 JSON 복원; `__proto__` 섹션 키 `snapshot()`/`hydrate()` 왕복; `resetFilters()` 호출 | 타 섹션 `expanded === true` 유지, 정상 JSON은 상태·조건 복원, 손상 JSON은 안전 폴백, `__proto__` 키는 프로토타입 오염 없이 자체 열거 속성으로 왕복 복원, `resetFilters()`는 접힘 상태를 유지한 채 프로젝트 4건 원본 복원 | **통과** (`clone()` 격리, 손상 JSON 4종 폴백, `portfolio-challenger-regression.test.mjs`의 `__proto__` 왕복 회귀 테스트 통과) |
| **확장성 · 회귀 보존** | `registerSection('awards')` 후 신규 `ProjectEntry` 추가 및 질의·토글; 기존 프로젝트 4건·자격증 3종(`SQLD`, `네트워크관리사 2급`, `TOEIC 945`)·활동·여정·연락처 대조 | 코어 클래스 수정 없이 신규 `'awards'` 섹션 검색·접기 동작; 기준선 `37d8318`의 모든 콘텐츠 항목·카테고리·링크 보존 | **통과** (`portfolio-regression.test.mjs` 2건 포함 전체 15/15 테스트 통과) |
| **정적 빌드** | `npm run build` 실행 | 오류(exit code 0) 없이 컴파일 및 `out/` 정적 파일 내보내기 완료 | **통과** (`BUILD_EXIT=0`, `/` 등 3개 정적 페이지 및 `out/index.html` 생성 확인) |

---

## 7. 대안 방식(로컬 Python/Java 정적 HTML 생성기) 대비 트레이드오프

- **이점**: 로컬 Python/Java 생성기로 정적 HTML을 재생성하는 방식과 달리, 기존 Next.js + Chakra UI + Framer Motion + Three.js(`VoxelBunny`) + WebGL2(`DarkVeil`) 기반의 인터랙티브 UI와 실시간 클라이언트 검색·다중 태그 필터·정렬·섹션 상태 저장(`localStorage`)을 단일 브라우저 번들 안에서 자연스럽게 제공합니다.
- **비용**: 클라이언트 측 React 프리젠터 어댑터(`components/portfolio/*`) 유지 비용과 초기 JS 로드 비용(First Load JS 225 kB)이 발생하며, 브라우저 JavaScript가 비활성화된 환경에서는 동적 필터링·접기 조작이 제한됩니다.
- **한계**: 도메인 데이터가 `portfolioData.mjs`에 정의된 클라이언트 런타임 모델이므로 영구 서버 DB 기반 CRUD나 다중 사용자 상태 동기화는 범위 밖이며, TypeScript 정적 타입 검사 대신 런타임 `PortfolioValidationError` 검증에 의존합니다.

---

## 8. 참고 자료 및 외부 출처

- **레이아웃 및 전체 디자인 영감**: [Takuya Matsuyama](https://www.craftz.dog/) (`README.md`에 명시된 기존 포트폴리오 베이스라인 레이아웃 참고)
- **프레임워크 및 UI 라이브러리**: [Next.js](https://nextjs.org/) (`14.2.35`, Static Export), [React](https://react.dev/) (`18.3.1`), [Chakra UI](https://chakra-ui.com/) (`^2.8.2`), [Framer Motion](https://www.framer.com/motion/) (`^11.11.17`), [React Icons](https://react-icons.github.io/react-icons/) (`^5.3.0`)
- **3D 및 WebGL2 그래픽**: [Three.js](https://threejs.org/) (`^0.169.0`, `GLTFLoader` · `OrbitControls`, `components/voxel-bunny.js`, `lib/model.js`), WebGL2 CPPN 셰이더 배경(`components/dark-veil.js`, React Bits `DarkVeil` 컴포넌트 기반)
