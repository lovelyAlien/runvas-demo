import { cacheDirectory, writeAsStringAsync, EncodingType } from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { Coordinate } from '../types';
import { buildGpxString } from './gpx';

export async function exportGpx(coordinates: Coordinate[], routeName = 'Runvas Route'): Promise<void> {
  const gpxContent = buildGpxString(coordinates, routeName);
  const fileName = `runvas_${Date.now()}.gpx`;
  const fileUri = (cacheDirectory ?? '') + fileName;

  await writeAsStringAsync(fileUri, gpxContent, {
    encoding: EncodingType.UTF8,
  });

  const canShare = await Sharing.isAvailableAsync();
  if (!canShare) {
    throw new Error('이 기기에서는 파일 공유가 지원되지 않습니다.');
  }

  await Sharing.shareAsync(fileUri, {
    mimeType: 'application/gpx+xml',
    dialogTitle: 'GPX 파일 저장',
    UTI: 'com.topografix.gpx',
  });
}
