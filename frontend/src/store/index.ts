import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { createProjectSlice, ProjectState } from './domain/useProjectStore';
import { createPdfSlice, PdfState } from './domain/usePdfStore';
import { createClientSlice, ClientState } from './domain/useClientStore';

export interface Store {
  project: ProjectState;
  pdf: PdfState;
  client: ClientState;
}

export const useStore = create<Store>()(
  persist(
    (...args) => ({
      project: createProjectSlice(...args),
      pdf: createPdfSlice(...args),
      client: createClientSlice(...args),
    }),
    {
      name: 'manage-smartr-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        project: {
          selectedProjectId: state.project.selectedProjectId,
        },
        // Add any other slices you want to persist.
        // client: {
        //   selectedClientId: state.client.selectedClientId,
        // },
      }),
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<Store>;
        return {
          ...currentState,
          project: {
            ...currentState.project,
            ...persisted?.project,
          },
        };
      },
    }
  )
);
