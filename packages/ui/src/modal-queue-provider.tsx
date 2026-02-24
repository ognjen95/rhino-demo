'use client';

import * as React from 'react';
import type { ModalQueueItem } from '@repo/types';
import { Modal, ModalHeader, ModalBody, ModalFooter } from './modal';
import { Button } from './button';

interface ModalQueueContextType {
  addModal: (modal: Omit<ModalQueueItem, 'id'>) => string;
  removeModal: (id: string) => void;
  clearQueue: () => void;
}

const ModalQueueContext = React.createContext<ModalQueueContextType | null>(null);

export function useModalQueueContext() {
  const context = React.useContext(ModalQueueContext);
  if (!context) {
    throw new Error('useModalQueueContext must be used within ModalQueueProvider');
  }
  return context;
}

interface ModalQueueProviderProps {
  children: React.ReactNode;
}

export function ModalQueueProvider({ children }: ModalQueueProviderProps) {
  const [queue, setQueue] = React.useState<ModalQueueItem[]>([]);

  const addModal = React.useCallback((modal: Omit<ModalQueueItem, 'id'>) => {
    const id = `modal-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newModal: ModalQueueItem = { ...modal, id };

    setQueue((prev) => {
      const newQueue = [...prev, newModal];
      return newQueue.sort((a, b) => (b.priority || 0) - (a.priority || 0));
    });

    return id;
  }, []);

  const removeModal = React.useCallback((id: string) => {
    setQueue((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const clearQueue = React.useCallback(() => {
    setQueue([]);
  }, []);

  const currentModal = queue[0];

  const handleClose = React.useCallback(() => {
    if (currentModal) {
      currentModal.onClose?.();
      removeModal(currentModal.id);
    }
  }, [currentModal, removeModal]);

  const handleConfirm = React.useCallback(() => {
    if (currentModal) {
      currentModal.onConfirm?.();
      removeModal(currentModal.id);
    }
  }, [currentModal, removeModal]);

  return (
    <ModalQueueContext.Provider value={{ addModal, removeModal, clearQueue }}>
      {children}
      {currentModal && (
        <Modal isOpen onClose={handleClose}>
          <ModalHeader>{currentModal.title}</ModalHeader>
          {currentModal.content && <ModalBody>{currentModal.content}</ModalBody>}
          {currentModal.component && <ModalBody>{<currentModal.component />}</ModalBody>}
          <ModalFooter>
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button onClick={handleConfirm}>Confirm</Button>
          </ModalFooter>
        </Modal>
      )}
    </ModalQueueContext.Provider>
  );
}
