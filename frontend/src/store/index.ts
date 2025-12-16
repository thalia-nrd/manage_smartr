import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { createProjectSlice, ProjectState } from './domain/useProjectStore';
import { createPdfSlice, PdfState } from './domain/usePdfStore';
import { createClientSlice, ClientState } from './domain/useClientStore';
import { createErrorSlice, ErrorUiState } from './domain/useErrorStore';
import { createCartSlice, CartState } from './domain/useCartStore';

export interface Store {
  project: ProjectState;
  pdf: PdfState;
  client: ClientState;
  cart: CartState;
}

export const useStore = create<Store>()(
  persist(
    (...args) => ({
      project: createProjectSlice(...args),
      pdf: createPdfSlice(...args),
      client: createClientSlice(...args),
      error: createErrorSlice(...args),
      cart: createCartSlice(...args),
    }),
    {
      name: 'manage-smartr-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        project: {
          selectedProject: state.project.selectedProject,
        },
        // Add any other slices you want to persist.
        client: {
          selectedClientId: state.client.selectedClientId,
        },
      }),
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<Store>;
        return {
          ...currentState,
          project: {
            ...currentState.project,
            ...persisted?.project,
          },
          client: {
            ...currentState.client,
            ...persisted?.client,
          },
        };
      },
    },
  ),
);
