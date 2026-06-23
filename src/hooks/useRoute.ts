import { useState, useCallback, useMemo } from 'react';
import { getDistance } from 'geolib';
import { Coordinate, RouteStats } from '../types';

const RUNNING_PACE_MIN_PER_KM = 6; // 6분/km 기준

export function useRoute() {
  // 사용자가 탭한 웨이포인트 (마커 표시용)
  const [waypoints, setWaypoints] = useState<Coordinate[]>([]);
  // 각 구간의 실제 도보 경로 좌표 (T-MAP 응답, 폴리라인용)
  const [segments, setSegments] = useState<Coordinate[][]>([]);

  // 폴리라인에 사용할 전체 경로 좌표 (segments를 펼침)
  const routeCoords = useMemo(() => segments.flat(), [segments]);

  // 첫 번째 포인트 추가 (경로 없음, 마커만)
  const addFirstPoint = useCallback((coord: Coordinate) => {
    setWaypoints([coord]);
    setSegments([]);
  }, []);

  // 두 번째 이후 포인트 추가 (T-MAP API 응답 좌표와 함께)
  const addSegment = useCallback((waypoint: Coordinate, segmentCoords: Coordinate[]) => {
    setWaypoints((prev) => [...prev, waypoint]);
    setSegments((prev) => [...prev, segmentCoords]);
  }, []);

  // 마지막 포인트 + 마지막 구간 제거
  const undoLast = useCallback(() => {
    setWaypoints((prev) => prev.slice(0, -1));
    setSegments((prev) => prev.slice(0, -1));
  }, []);

  // 전체 초기화
  const clearRoute = useCallback(() => {
    setWaypoints([]);
    setSegments([]);
  }, []);

  // 실제 경로 거리 기반 통계 (직선 아닌 실제 보행 거리)
  const stats: RouteStats = useMemo(() => {
    if (routeCoords.length < 2) {
      return { distanceMeters: 0, estimatedMinutes: 0, pointCount: waypoints.length };
    }
    let total = 0;
    for (let i = 1; i < routeCoords.length; i++) {
      total += getDistance(routeCoords[i - 1], routeCoords[i]);
    }
    const estimatedMinutes = Math.round((total / 1000) * RUNNING_PACE_MIN_PER_KM);
    return { distanceMeters: total, estimatedMinutes, pointCount: waypoints.length };
  }, [routeCoords, waypoints.length]);

  return {
    waypoints,
    routeCoords,
    stats,
    addFirstPoint,
    addSegment,
    undoLast,
    clearRoute,
  };
}
