// LocalStorage 기반 학습 상태 관리 (추후 Supabase로 교체 예정)

export interface LearningProgress {
  modelId: string;
  lastVisited: string;
  completedParts: string[];
  notes: string;
  aiConversations: Array<{
    timestamp: string;
    messages: Array<{ role: 'user' | 'ai'; content: string }>;
  }>;
}

const STORAGE_KEY = '3d_academy_progress';

export function saveLearningProgress(progress: LearningProgress): void {
  try {
    const existing = getAllProgress();
    const updated = existing.filter(p => p.modelId !== progress.modelId);
    updated.push(progress);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save learning progress:', error);
  }
}

export function getLearningProgress(modelId: string): LearningProgress | null {
  try {
    const all = getAllProgress();
    return all.find(p => p.modelId === modelId) || null;
  } catch (error) {
    console.error('Failed to get learning progress:', error);
    return null;
  }
}

export function getAllProgress(): LearningProgress[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get all progress:', error);
    return [];
  }
}

export function clearProgress(modelId?: string): void {
  try {
    if (modelId) {
      const existing = getAllProgress();
      const filtered = existing.filter(p => p.modelId !== modelId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch (error) {
    console.error('Failed to clear progress:', error);
  }
}
