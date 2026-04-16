import localforage from 'localforage';
import { DiaryEntry } from '../types';

localforage.config({
  name: 'DiarySystem',
  storeName: 'diaries'
});

export const saveDiary = async (entry: DiaryEntry) => {
  await localforage.setItem(entry.id, entry);
};

export const getDiary = async (id: string): Promise<DiaryEntry | null> => {
  return await localforage.getItem(id);
};

export const getAllDiaries = async (): Promise<DiaryEntry[]> => {
  const diaries: DiaryEntry[] = [];
  await localforage.iterate((value: DiaryEntry) => {
    diaries.push(value);
  });
  // 先按日期降序，同一天按创建时间降序
  return diaries.sort((a, b) => {
    const dateCompare = new Date(b.date).getTime() - new Date(a.date).getTime();
    if (dateCompare !== 0) return dateCompare;
    // 同一天按创建时间排序
    return (b.createdAt || 0) - (a.createdAt || 0);
  });
};

/**
 * 获取指定日期的所有日记
 */
export const getDiariesByDate = async (date: string): Promise<DiaryEntry[]> => {
  const allDiaries = await getAllDiaries();
  return allDiaries.filter(d => d.date === date);
};

export const deleteDiary = async (id: string) => {
  await localforage.removeItem(id);
};
