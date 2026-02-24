import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ModalQueueProvider, useModalQueueContext } from '../modal-queue-provider';

// Test component to interact with the modal queue
function TestComponent() {
  const { addModal, removeModal, clearQueue } = useModalQueueContext();

  return (
    <div>
      <button
        onClick={() =>
          addModal({
            title: 'Test Modal',
            content: 'Test content',
            priority: 1,
          })
        }
      >
        Add Modal
      </button>
      <button
        onClick={() =>
          addModal({
            title: 'High Priority',
            content: 'High priority content',
            priority: 10,
          })
        }
      >
        Add High Priority
      </button>
      <button
        onClick={() =>
          addModal({
            title: 'Low Priority',
            content: 'Low priority content',
            priority: 0,
          })
        }
      >
        Add Low Priority
      </button>
      <button onClick={clearQueue}>Clear Queue</button>
    </div>
  );
}

describe('ModalQueueProvider', () => {
  describe('context', () => {
    it('throws error when used outside provider', () => {
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
      
      expect(() => {
        render(<TestComponent />);
      }).toThrow('useModalQueueContext must be used within ModalQueueProvider');
      
      consoleError.mockRestore();
    });

    it('provides context when used within provider', () => {
      render(
        <ModalQueueProvider>
          <TestComponent />
        </ModalQueueProvider>
      );
      
      expect(screen.getByRole('button', { name: 'Add Modal' })).toBeInTheDocument();
    });
  });

  describe('addModal', () => {
    it('adds a modal to the queue and displays it', () => {
      render(
        <ModalQueueProvider>
          <TestComponent />
        </ModalQueueProvider>
      );

      fireEvent.click(screen.getByRole('button', { name: 'Add Modal' }));

      expect(screen.getByText('Test Modal')).toBeInTheDocument();
      expect(screen.getByText('Test content')).toBeInTheDocument();
    });

    it('shows Confirm and Cancel buttons', () => {
      render(
        <ModalQueueProvider>
          <TestComponent />
        </ModalQueueProvider>
      );

      fireEvent.click(screen.getByRole('button', { name: 'Add Modal' }));

      expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
    });
  });

  describe('priority ordering', () => {
    it('displays higher priority modal first', () => {
      render(
        <ModalQueueProvider>
          <TestComponent />
        </ModalQueueProvider>
      );

      // Add low priority first
      fireEvent.click(screen.getByRole('button', { name: 'Add Low Priority' }));
      // Add high priority second
      fireEvent.click(screen.getByRole('button', { name: 'Add High Priority' }));

      // High priority should be displayed (sorted to front)
      expect(screen.getByText('High Priority')).toBeInTheDocument();
      expect(screen.queryByText('Low Priority')).not.toBeInTheDocument();
    });
  });

  describe('removeModal', () => {
    it('removes modal when Cancel is clicked', () => {
      render(
        <ModalQueueProvider>
          <TestComponent />
        </ModalQueueProvider>
      );

      fireEvent.click(screen.getByRole('button', { name: 'Add Modal' }));
      expect(screen.getByText('Test Modal')).toBeInTheDocument();

      fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
      expect(screen.queryByText('Test Modal')).not.toBeInTheDocument();
    });

    it('removes modal when Confirm is clicked', () => {
      render(
        <ModalQueueProvider>
          <TestComponent />
        </ModalQueueProvider>
      );

      fireEvent.click(screen.getByRole('button', { name: 'Add Modal' }));
      expect(screen.getByText('Test Modal')).toBeInTheDocument();

      fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
      expect(screen.queryByText('Test Modal')).not.toBeInTheDocument();
    });

    it('shows next modal in queue after current is removed', () => {
      render(
        <ModalQueueProvider>
          <TestComponent />
        </ModalQueueProvider>
      );

      // Add two modals with different priorities
      fireEvent.click(screen.getByRole('button', { name: 'Add High Priority' }));
      fireEvent.click(screen.getByRole('button', { name: 'Add Low Priority' }));

      // High priority should be shown first
      expect(screen.getByText('High Priority')).toBeInTheDocument();

      // Close the high priority modal
      fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

      // Now low priority should be shown
      expect(screen.getByText('Low Priority')).toBeInTheDocument();
    });
  });

  describe('clearQueue', () => {
    it('removes all modals from queue', () => {
      render(
        <ModalQueueProvider>
          <TestComponent />
        </ModalQueueProvider>
      );

      // Add multiple modals
      fireEvent.click(screen.getByRole('button', { name: 'Add Modal' }));
      fireEvent.click(screen.getByRole('button', { name: 'Add High Priority' }));

      // Modal should be visible
      expect(screen.getByText('High Priority')).toBeInTheDocument();

      // Clear the queue
      fireEvent.click(screen.getByRole('button', { name: 'Clear Queue' }));

      // No modal should be visible
      expect(screen.queryByText('High Priority')).not.toBeInTheDocument();
      expect(screen.queryByText('Test Modal')).not.toBeInTheDocument();
    });
  });

  describe('callbacks', () => {
    it('calls onClose callback when Cancel is clicked', () => {
      const onClose = jest.fn();

      function TestWithCallback() {
        const { addModal } = useModalQueueContext();
        return (
          <button
            onClick={() =>
              addModal({
                title: 'Callback Test',
                content: 'Content',
                onClose,
              })
            }
          >
            Add With Callback
          </button>
        );
      }

      render(
        <ModalQueueProvider>
          <TestWithCallback />
        </ModalQueueProvider>
      );

      fireEvent.click(screen.getByRole('button', { name: 'Add With Callback' }));
      fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('calls onConfirm callback when Confirm is clicked', () => {
      const onConfirm = jest.fn();

      function TestWithCallback() {
        const { addModal } = useModalQueueContext();
        return (
          <button
            onClick={() =>
              addModal({
                title: 'Callback Test',
                content: 'Content',
                onConfirm,
              })
            }
          >
            Add With Callback
          </button>
        );
      }

      render(
        <ModalQueueProvider>
          <TestWithCallback />
        </ModalQueueProvider>
      );

      fireEvent.click(screen.getByRole('button', { name: 'Add With Callback' }));
      fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));

      expect(onConfirm).toHaveBeenCalledTimes(1);
    });
  });
});
