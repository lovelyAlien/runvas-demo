# utils/

유틸리티 함수 디렉토리.

| 파일 | 설명 | 추가된 Phase |
|------|------|-------------|
| `gpx.ts` | 좌표 배열 → GPX 1.1 XML 문자열 변환 (`buildGpxString`) | Phase 3 |
| `exportGpx.ts` | GPX 파일을 캐시에 저장 후 시스템 공유 시트 호출 (`exportGpx`) | Phase 3 |
| `tmapRouting.ts` | T-MAP 보행자 경로 API 호출. 두 좌표 사이 실제 도보 경로 좌표 배열 반환. 실패 시 직선 폴백 | Phase 5 |
