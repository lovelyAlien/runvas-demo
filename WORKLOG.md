# Runvas Demo — 작업 로그

## Phase 1 — 프로젝트 초기 세팅

### 완료 일자
2026-06-21

### 주요 작업

#### 1. Expo 프로젝트 생성
- 템플릿: `blank-typescript`
- TypeScript 기반 React Native / Expo 프로젝트 초기화

#### 2. 패키지 설치
| 패키지 | 용도 |
|--------|------|
| `react-native-maps` | 지도 표시 (Google Maps / Apple Maps) |
| `expo-location` | GPS 현재 위치 조회 |
| `expo-file-system` | GPX 파일 로컬 저장 |
| `expo-sharing` | 저장된 파일 공유 시트 표시 |
| `geolib` | 좌표 간 거리 계산 |
| `@expo/vector-icons` | 버튼 아이콘 |

#### 3. 폴더 구조 생성
```
src/
├── components/   # UI 컴포넌트
├── hooks/        # 커스텀 훅
├── utils/        # 유틸리티 함수 (거리 계산, GPX 변환 등)
└── types/        # TypeScript 타입 정의
```

#### 4. 타입 정의 — `src/types/index.ts`
- `Coordinate` — 위도/경도 좌표 쌍
- `RouteStats` — 총 거리(m), 예상 소요 시간(분), 포인트 수

#### 5. app.json 설정
- iOS: 위치 권한 문구 (`NSLocationWhenInUseUsageDescription`) 추가
- Android: `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION` 권한 추가
- iOS / Android: Google Maps API 키 플레이스홀더 (`YOUR_GOOGLE_MAPS_API_KEY`) 추가
- 플러그인: `expo-sharing`, `expo-location` 등록

### 미완료 / 다음 단계
- [x] Phase 2: 지도 화면 구현 → 완료
- [ ] Google Maps API 키 설정은 카카오맵으로 전환하면서 불필요해짐

---

## Phase 2 — 지도 화면 구현

### 완료 일자
2026-06-21

### 주요 작업

#### 1. `src/hooks/useRoute.ts`
- 경로 좌표 배열(`coordinates`) 상태 관리
- `addPoint` / `undoLastPoint` / `clearRoute` 액션 제공
- `geolib`으로 좌표 간 거리 합산, 6분/km 페이스 기준 예상 시간 계산
- `RouteStats` 객체 반환 (거리·예상 시간·포인트 수)

#### 2. `src/hooks/useLocation.ts`
- `expo-location`으로 포그라운드 위치 권한 요청
- `getCurrentLocation()` 호출 시 현재 GPS 좌표 반환

#### 3. `src/components/KakaoMapView.tsx`
- WebView 안에 카카오 JavaScript API 로드
- 지도 탭 → `MAP_PRESS` 메시지 → RN `onMapPress` 콜백 호출
- RN → WebView 메시지로 `ADD_POINT` / `UNDO_POINT` / `CLEAR` / `MOVE_TO` 처리
- `forwardRef` + `useImperativeHandle`로 `moveToLocation`, `undoPoint`, `clearMap` ref 메서드 노출
- `KAKAO_APP_KEY` 플레이스홀더: `YOUR_KAKAO_APP_KEY`

#### 4. `src/components/RouteStatsBar.tsx`
- 하단 고정 바: 거리 / 예상 시간 / 포인트 수 표시
- 거리 1km 미만은 `m`, 이상은 `km` 단위로 자동 변환

#### 5. `App.tsx` 전면 재작성
- `KakaoMapView` + `RouteStatsBar` 조합
- 우측 플로팅 버튼 3개: 현재 위치(locate), Undo, 초기화(trash)
- 초기화 시 확인 Alert 표시
- 포인트 없을 때 Undo / 초기화 버튼 비활성화

### 미완료 / 다음 단계
- [x] Kakao Developers 앱 키 교체 완료
- [x] Phase 3: GPX 내보내기 기능 → 완료
- [ ] Phase 4: UI 다듬기

---

## Phase 3 — GPX 내보내기

### 완료 일자
2026-06-21

### 주요 작업

#### 1. `src/utils/gpx.ts`
- `buildGpxString(coordinates, routeName)` 함수
- GPX 1.1 표준 XML 형식으로 변환
- `<trk><trkseg><trkpt>` 구조로 각 좌표 기록

#### 2. `src/utils/exportGpx.ts`
- `exportGpx(coordinates, routeName)` 함수
- `expo-file-system`으로 캐시 디렉토리에 `.gpx` 파일 저장
- `expo-sharing`으로 시스템 공유 시트 호출 (저장 / 다른 앱으로 보내기)
- MIME 타입: `application/gpx+xml`, UTI: `com.topografix.gpx`

#### 3. `App.tsx` — GPX 내보내기 버튼 추가
- 우측 플로팅 버튼에 초록색 다운로드 버튼(`download-outline`) 추가
- 포인트 2개 미만이면 버튼 비활성화
- 내보내는 동안 `isExporting` 상태로 스피너 표시
- 실패 시 Alert로 오류 메시지 표시

### 미완료 / 다음 단계
- [x] Phase 4: UI 다듬기 → 완료

---

## Phase 4 — UI 다듬기

### 완료 일자
2026-06-21

### 주요 작업

#### 1. `src/constants/theme.ts`
- `Colors` 팔레트 상수 분리 (primary, danger, success, gray 계열)
- 컴포넌트 전체에서 하드코딩된 색상값 제거

#### 2. `src/components/Header.tsx`
- 상단 헤더 바 추가
- 앱 이름 "Runvas" 표시
- 포인트 수에 따라 안내 문구 동적 변경 (0개: 탭 유도 / 1개 이상: 이어가기 유도)

#### 3. `src/components/RouteStatsBar.tsx` 개선
- GPX 내보내기 버튼을 하단 바 우측으로 통합 (플로팅 버튼에서 이동)
- 포인트 2개 미만이면 GPX 버튼 비활성화 + 색상 처리
- 전체 색상 theme.ts Colors 상수로 통일

#### 4. `App.tsx` 전체 정리
- Header 컴포넌트 추가
- mapContainer View로 지도+플로팅 버튼 묶음 처리
- 플로팅 버튼에서 GPX 버튼 제거 (RouteStatsBar로 이동)
- FAB 컴포넌트 내부 정리 (Colors 상수 적용)

---

## Phase 5 — T-MAP 도보 경로 연동

### 완료 일자
2026-06-21

### 주요 작업

#### 1. `src/utils/tmapRouting.ts`
- `fetchPedestrianRoute(start, end)` 함수
- `POST https://apis.openapi.sk.com/tmap/routes/pedestrian` 호출
- GeoJSON FeatureCollection 응답에서 LineString 좌표 추출
- API 실패 시 직선 좌표 폴백 처리

#### 2. `src/hooks/useRoute.ts` 재설계
- `waypoints[]`: 사용자가 탭한 마커 좌표
- `segments[][]`: 각 구간의 T-MAP 실제 경로 좌표
- `routeCoords`: segments 펼친 전체 폴리라인 좌표
- `addFirstPoint` / `addSegment` / `undoLast` / `clearRoute`
- 거리 계산도 실제 경로 좌표 기반으로 변경

#### 3. `src/components/KakaoMapView.tsx` 재설계
- `addWaypoint`: 마커만 추가
- `addRouteSegment`: 상세 경로 폴리라인 추가 (구간별 관리)
- `undoLast`: 마지막 마커 + 마지막 구간 폴리라인 동시 제거
- Props에서 `coordinates` 제거 (RN → WebView 직접 메시지로 처리)

#### 4. `App.tsx` 라우팅 로직 추가
- `isRouting` 상태로 탐색 중 중복 탭 방지
- 탐색 중 반투명 오버레이 + 스피너 표시
- Undo/Clear 버튼 탐색 중 비활성화

#### 5. `src/components/Header.tsx`
- `isRouting` prop 추가 → "보행 경로를 탐색하는 중..." 문구 표시

### 미완료
- [ ] `src/utils/tmapRouting.ts` 의 `YOUR_TMAP_APP_KEY` 교체 필요

---
