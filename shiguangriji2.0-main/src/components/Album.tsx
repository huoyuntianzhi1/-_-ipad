import React, { useState, useEffect } from 'react';
import { DiaryEntry } from '../types';
import { getAllDiaries, saveDiary, deleteDiary } from '../lib/db';
import { generateInfographicImage, GenerationProgress } from '../lib/ai';
import { format, subDays, isBefore, startOfDay } from 'date-fns';
import { cn } from '../lib/utils';
import { Loader2, Sparkles, Calendar, Image as ImageIcon, Trash2, CheckSquare, Square, X, Search, Filter, Download, AlertCircle } from 'lucide-react';
import * as htmlToImage from 'html-to-image';
import JSZip from 'jszip';
import fileSaver from 'file-saver';

export default function Album() {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const [generationProgress, setGenerationProgress] = useState<GenerationProgress | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [deleteConfirm, setDeleteConfirm] = useState<{ type: 'single' | 'batch', id?: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [isExporting, setIsExporting] = useState(false);

  const loadDiaries = async () => {
    setIsLoading(true);
    const data = await getAllDiaries();
    setDiaries(data);
    setIsLoading(false);
  };

  useEffect(() => {
    loadDiaries();
  }, []);

  const handleGenerate = async (entry: DiaryEntry) => {
    if (generatingId) return;
    setGeneratingId(entry.id);
    setGenerationProgress(null);
    setErrorMsg(null);

    try {
      console.log('🎨 开始生成插图，日记 ID:', entry.id);
      const imageUrl = await generateInfographicImage(
        entry.event,
        entry.mood,
        entry.weather,
        (progress) => {
          console.log('📊 进度:', progress);
          setGenerationProgress(progress);
        }
      );

      console.log('✅ 插图生成完成，保存到数据库...');
      const updatedEntry = { ...entry, infographicUrl: imageUrl };
      await saveDiary(updatedEntry);
      setDiaries(prev => prev.map(d => d.id === entry.id ? updatedEntry : d));

      console.log('💾 保存完成');
    } catch (error) {
      console.error('❌ 生成插图失败:', error);
      const errorMessage = error instanceof Error ? error.message : '未知错误';
      setErrorMsg(`生成失败：${errorMessage}`);
      // 显示错误提示 5 秒
      setTimeout(() => setErrorMsg(null), 5000);
    } finally {
      setGeneratingId(null);
      setGenerationProgress(null);
    }
  };

  const autoGenerateYesterday = async () => {
    const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');
    const yesterdayEntry = diaries.find(d => d.id === yesterday);
    
    if (yesterdayEntry && !yesterdayEntry.infographicUrl && !generatingId) {
      await handleGenerate(yesterdayEntry);
    }
  };

  const toggleSelection = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  const handleDeleteSingle = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeleteConfirm({ type: 'single', id });
  };

  const handleDeleteBatch = async () => {
    if (selectedIds.size === 0) return;
    setDeleteConfirm({ type: 'batch' });
  };

  const executeDelete = async () => {
    if (!deleteConfirm) return;

    if (deleteConfirm.type === 'single' && deleteConfirm.id) {
      await deleteDiary(deleteConfirm.id);
      setDiaries(prev => prev.filter(d => d.id !== deleteConfirm.id));
      if (selectedIds.has(deleteConfirm.id)) {
        const newSet = new Set(selectedIds);
        newSet.delete(deleteConfirm.id);
        setSelectedIds(newSet);
      }
    } else if (deleteConfirm.type === 'batch') {
      for (const id of selectedIds) {
        await deleteDiary(id);
      }
      setDiaries(prev => prev.filter(d => !selectedIds.has(d.id)));
      setIsSelecting(false);
      setSelectedIds(new Set());
    }
    setDeleteConfirm(null);
  };

  useEffect(() => {
    if (diaries.length > 0) {
      // Check if it's past 9 AM
      const now = new Date();
      if (now.getHours() >= 9) {
        autoGenerateYesterday();
      }
    }
  }, [diaries.length]);

  const availableMonths = Array.from(new Set<string>(diaries.map(d => d.date.substring(0, 7)))).sort().reverse();

  const filteredDiaries = diaries.filter(d => {
    const matchesSearch = d.event.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMonth = selectedMonth === 'all' || d.date.startsWith(selectedMonth);
    return matchesSearch && matchesMonth;
  });

  const handleExport = async (dataToExport: DiaryEntry[], filenamePrefix: string = '导出') => {
    if (dataToExport.length === 0) return;
    setIsExporting(true);
    
    try {
      const _JSZip = typeof JSZip === 'function' ? JSZip : (JSZip && (JSZip as any).default);
      const _saveAs = typeof fileSaver === 'function' ? fileSaver : (fileSaver && (fileSaver as any).saveAs) || (fileSaver && (fileSaver as any).default);

      if (!_JSZip) throw new Error('无法加载 JSZip');
      if (!_saveAs) throw new Error('无法加载 file-saver');

      if (dataToExport.length === 1) {
        const entry = dataToExport[0];
        const element = document.getElementById(`diary-card-${entry.id}`);
        if (element) {
          const originalClasses = element.className;
          element.classList.remove('ring-2', 'ring-indigo-500', 'ring-offset-2', 'cursor-pointer');
          
          const actionsDiv = element.querySelector('.diary-actions') as HTMLElement;
          const checkboxDiv = element.querySelector('.diary-checkbox') as HTMLElement;
          const generateBtn = element.querySelector('.diary-actions-btn') as HTMLElement;
          
          if (actionsDiv) actionsDiv.style.display = 'none';
          if (checkboxDiv) checkboxDiv.style.display = 'none';
          if (generateBtn) generateBtn.style.display = 'none';
          
          const blob = await htmlToImage.toBlob(element, { 
            pixelRatio: 2,
            backgroundColor: '#ffffff',
            style: {
              transform: 'scale(1)',
              transformOrigin: 'top left'
            }
          });
          
          element.className = originalClasses;
          if (actionsDiv) actionsDiv.style.display = '';
          if (checkboxDiv) checkboxDiv.style.display = '';
          if (generateBtn) generateBtn.style.display = '';
          
          if (blob) {
            _saveAs(blob, `日记卡片_${entry.date}.png`);
          }
        }
      } else {
        const zip = new _JSZip();
        const folder = zip.folder(`日记卡片批量导出_${format(new Date(), 'yyyyMMdd')}`);
        
        for (const entry of dataToExport) {
          const element = document.getElementById(`diary-card-${entry.id}`);
          if (element) {
            const originalClasses = element.className;
            element.classList.remove('ring-2', 'ring-indigo-500', 'ring-offset-2', 'cursor-pointer');
            
            const actionsDiv = element.querySelector('.diary-actions') as HTMLElement;
            const checkboxDiv = element.querySelector('.diary-checkbox') as HTMLElement;
            const generateBtn = element.querySelector('.diary-actions-btn') as HTMLElement;
            
            if (actionsDiv) actionsDiv.style.display = 'none';
            if (checkboxDiv) checkboxDiv.style.display = 'none';
            if (generateBtn) generateBtn.style.display = 'none';
            
            const blob = await htmlToImage.toBlob(element, { 
              pixelRatio: 2,
              backgroundColor: '#ffffff',
              style: {
                transform: 'scale(1)',
                transformOrigin: 'top left'
              }
            });
            
            element.className = originalClasses;
            if (actionsDiv) actionsDiv.style.display = '';
            if (checkboxDiv) checkboxDiv.style.display = '';
            if (generateBtn) generateBtn.style.display = '';
            
            if (blob && folder) {
              folder.file(`日记卡片_${entry.date}_${entry.id.substring(0,4)}.png`, blob);
            }
          }
        }
        
        const content = await zip.generateAsync({ type: 'blob' });
        _saveAs(content, `日记卡片批量导出_${format(new Date(), 'yyyyMMdd')}.zip`);
      }
    } catch (error) {
      console.error('Export failed:', error);
      setErrorMsg(`导出卡片失败: ${error instanceof Error ? error.message : '未知错误'}`);
    } finally {
      setIsExporting(false);
    }
  };

  if (isLoading) {
    return <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-indigo-500" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <ImageIcon className="w-6 h-6 text-indigo-500" />
          年度日记相册集
        </h2>
        <div className="flex items-center gap-3 flex-wrap">
          {!isSelecting ? (
            <>
              <p className="text-sm text-slate-500 hidden sm:block">
                {diaries.filter(d => d.infographicUrl).length} / {diaries.length} 个回忆
              </p>
              {diaries.length > 0 && (
                <>
                  <button 
                    onClick={() => handleExport(filteredDiaries, '全部导出')}
                    disabled={isExporting}
                    className="text-sm text-slate-600 hover:text-slate-900 font-medium px-3 py-1.5 bg-white border border-slate-200 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm disabled:opacity-50"
                    title="导出当前列表为图片"
                  >
                    {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                    全部导出
                  </button>
                  <button 
                    onClick={() => setIsSelecting(true)} 
                    className="text-sm text-indigo-600 hover:text-indigo-700 font-medium px-3 py-1.5 bg-indigo-50 rounded-lg transition-colors"
                  >
                    批量管理
                  </button>
                </>
              )}
            </>
          ) : (
            <>
              <span className="text-sm font-medium text-slate-600">已选 {selectedIds.size} 项</span>
              <button 
                onClick={() => {
                  if (selectedIds.size === filteredDiaries.length) setSelectedIds(new Set());
                  else setSelectedIds(new Set(filteredDiaries.map(d => d.id)));
                }} 
                className="text-sm text-slate-600 hover:text-slate-900 px-3 py-1.5 transition-colors"
              >
                {selectedIds.size === filteredDiaries.length ? '取消全选' : '全选当前'}
              </button>
              <button 
                onClick={() => handleExport(diaries.filter(d => selectedIds.has(d.id)), '批量导出')} 
                disabled={selectedIds.size === 0 || isExporting} 
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium px-3 py-1.5 bg-indigo-50 rounded-lg disabled:opacity-50 transition-colors flex items-center gap-1.5"
              >
                {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                导出所选
              </button>
              <button 
                onClick={handleDeleteBatch} 
                disabled={selectedIds.size === 0} 
                className="text-sm text-red-600 hover:text-red-700 font-medium px-3 py-1.5 bg-red-50 rounded-lg disabled:opacity-50 transition-colors"
              >
                删除所选
              </button>
              <button 
                onClick={() => { setIsSelecting(false); setSelectedIds(new Set()); }} 
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* 搜索与筛选栏 */}
      {diaries.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-3 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="搜索日记内容..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>
          <div className="relative min-w-[140px]">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full pl-9 pr-8 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 transition-all appearance-none cursor-pointer"
            >
              <option value="all">所有月份</option>
              {availableMonths.map(month => (
                <option key={month} value={month}>
                  {month.replace('-', '年')}月
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {filteredDiaries.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-100 border-dashed">
          <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">
            {diaries.length === 0 ? '还没有日记。开始写日记来建立你的相册集吧！' : '没有找到匹配的日记。'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDiaries.map(entry => {
            const isHappy = entry.mood === 'happy';
            const isSad = entry.mood === 'sad';
            const isNeutral = entry.mood === 'neutral';
            const isSelected = selectedIds.has(entry.id);

            return (
              <div
                id={`diary-card-${entry.id}`}
                key={entry.id}
                onClick={() => isSelecting && toggleSelection(entry.id)}
                className={cn(
                  "relative rounded-2xl overflow-hidden shadow-sm border transition-all hover:shadow-md flex flex-col",
                  isHappy ? "bg-amber-50 border-amber-100" : "",
                  isNeutral ? "bg-white border-slate-200" : "",
                  isSad ? "bg-blue-50 border-blue-100" : "",
                  isSelecting ? "cursor-pointer" : "",
                  isSelected ? "ring-2 ring-indigo-500 ring-offset-2" : ""
                )}
              >
                {isSelecting && (
                  <div className="diary-checkbox absolute top-3 left-3 z-10">
                    {isSelected ? (
                      <CheckSquare className="w-5 h-5 text-indigo-600 bg-white rounded" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-400 bg-white rounded opacity-70" />
                    )}
                  </div>
                )}
                
                <div className={cn("p-4 border-b border-black/5 flex justify-between items-center bg-white/50 backdrop-blur-sm", isSelecting ? "pl-10" : "")}>
                  <div>
                    <span className="font-medium text-slate-700">{format(new Date(entry.date), 'yyyy年MM月dd日')}</span>
                    {entry.createdAt && (
                      <span className="text-xs text-slate-500 ml-2">
                        {format(new Date(entry.createdAt), 'HH:mm')}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-2 text-lg">
                      <span>{entry.weather === 'sunny' ? '☀️' : entry.weather === 'cloudy' ? '☁️' : entry.weather === 'rainy' ? '🌧️' : '❄️'}</span>
                      <span>{entry.mood === 'happy' ? '😊' : entry.mood === 'neutral' ? '😐' : '😔'}</span>
                    </div>
                    {!isSelecting && (
                      <div className="diary-actions flex gap-1">
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleExport([entry], `单篇_${entry.date}`); }}
                          disabled={isExporting}
                          className="p-1.5 text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 rounded-lg transition-colors disabled:opacity-50"
                          title="导出此日记"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={(e) => handleDeleteSingle(entry.id, e)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="删除日记"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex-1 p-4 flex flex-col">
                  <div className="flex gap-3 mb-4">
                    {entry.infographicUrl ? (
                      <div className="relative flex-1 aspect-square rounded-xl overflow-hidden bg-white/50 border border-black/5 shadow-inner group">
                        <img src={entry.infographicUrl} alt="AI插图" className="w-full h-full object-cover" />
                        <div className="absolute bottom-2 left-2 bg-black/40 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-md">卡通画</div>
                        {/* 换一个按钮 - 悬停时显示 */}
                        <button
                          onClick={(e) => { e.stopPropagation(); handleGenerate(entry); }}
                          disabled={generatingId !== null}
                          className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all opacity-0 group-hover:opacity-100 disabled:opacity-50 disabled:cursor-not-allowed"
                          title="换一张可爱的插图"
                        >
                          <Sparkles className="w-4 h-4 text-purple-500" />
                        </button>
                      </div>
                    ) : (
                      <div className="relative flex-1 aspect-square flex flex-col items-center justify-center bg-white/40 rounded-xl border border-dashed border-black/10 p-4 text-center">
                        {/* 进度条 */}
                        {generatingId === entry.id && generationProgress && (
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 rounded-xl p-4">
                            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-3" />
                            <div className="text-sm font-medium text-slate-700 mb-2">
                              {generationProgress.message}
                            </div>
                            <div className="w-full max-w-[200px] h-2 bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300 ease-out"
                                style={{ width: `${generationProgress.progress}%` }}
                              />
                            </div>
                            <div className="text-xs text-slate-500 mt-1">
                              {generationProgress.progress}%
                            </div>
                          </div>
                        )}

                        {/* 错误消息 */}
                        {errorMsg && generatingId === entry.id && (
                          <div className="absolute inset-0 flex items-center justify-center bg-white/95 rounded-xl p-4">
                            <div className="text-center">
                              <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-2" />
                              <p className="text-sm text-red-600 font-medium">{errorMsg}</p>
                            </div>
                          </div>
                        )}

                        <button
                          onClick={() => handleGenerate(entry)}
                          disabled={generatingId !== null}
                          className="diary-actions-btn flex flex-col items-center gap-2 px-4 py-3 bg-indigo-600 text-white text-sm font-medium rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
                        >
                          {generatingId === entry.id ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin" />
                              <span>生成中...</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-5 h-5" />
                              <span>生成插图</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {entry.imageUrl && (
                      <div className="relative flex-1 aspect-square rounded-xl overflow-hidden bg-white/50 border border-black/5 shadow-inner">
                        <img src={entry.imageUrl} alt="真实照片" className="w-full h-full object-cover" />
                        <div className="absolute bottom-2 left-2 bg-black/40 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-md">我的照片</div>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-auto">
                    <p className="text-sm text-slate-700 line-clamp-3 font-medium leading-relaxed">
                      {entry.event}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="text-lg font-bold text-slate-800 mb-2">确认删除</h3>
            <p className="text-slate-600 mb-6">
              {deleteConfirm.type === 'single' 
                ? '确定要删除这篇日记吗？此操作无法撤销。' 
                : `确定要删除选中的 ${selectedIds.size} 篇日记吗？此操作无法撤销。`}
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors font-medium"
              >
                取消
              </button>
              <button
                onClick={executeDelete}
                className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors font-medium"
              >
                确认删除
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error Modal */}
      {errorMsg && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="text-lg font-bold text-slate-800 mb-2">提示</h3>
            <p className="text-slate-600 mb-6">{errorMsg}</p>
            <div className="flex justify-end">
              <button
                onClick={() => setErrorMsg(null)}
                className="px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors font-medium"
              >
                我知道了
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
