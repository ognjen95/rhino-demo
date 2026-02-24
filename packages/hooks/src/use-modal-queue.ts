'use client';

import { useState, useCallback, useMemo } from 'react';
import type { ModalQueueItem } from '@repo/types';

export const useModalQueue = () => {
  const [queue, setQueue] = useState<ModalQueueItem[]>([]);

  const sortedQueue = useMemo(() => {
    return [...queue].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
  }, [queue]);

  const push = useCallback((item: Omit<ModalQueueItem, 'id'> & { id?: string }) => {
    const newItem: ModalQueueItem = {
      ...item,
      id: item.id || `modal-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    };

    setQueue((prev) => {
      const exists = prev.some((m) => m.id === newItem.id);
      if (exists) return prev;
      return [...prev, newItem];
    });

    return newItem.id;
  }, []);

  const pop = useCallback(() => {
    setQueue((prev) => {
      if (prev.length === 0) return prev;
      const sorted = [...prev].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
      const [, ...rest] = sorted;
      return rest;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setQueue((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const clear = useCallback(() => {
    setQueue((prev) => prev.filter((m) => m.persistent));
  }, []);

  const clearAll = useCallback(() => {
    setQueue([]);
  }, []);

  const current = sortedQueue[0] || null;

  const hasModals = queue.length > 0;

  return {
    queue: sortedQueue,
    current,
    hasModals,
    push,
    pop,
    remove,
    clear,
    clearAll,
  };
};

export type ModalQueueReturn = ReturnType<typeof useModalQueue>;
