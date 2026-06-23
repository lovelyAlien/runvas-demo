# hooks/

커스텀 React 훅 디렉토리.

| 파일 | 설명 | 추가된 Phase |
|------|------|-------------|
| `useRoute.ts` | 경로 좌표 배열 상태 관리. addPoint / undoLastPoint / clearRoute 제공. geolib으로 거리·예상 시간 계산 | Phase 2 |
| `useLocation.ts` | expo-location으로 GPS 권한 요청 및 현재 위치 반환 | Phase 2 |
