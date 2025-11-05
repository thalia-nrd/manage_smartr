import { StateCreator } from 'zustand';
import { Store } from '..';

export interface ErrorUiState {
  serverError: string | null;
  setServerError: (msg: string) => void;
}

export const createErrorSlice: StateCreator<Store, [], [], ErrorUiState> = (
  set
) => ({
  serverError: null,
  setServerError: (serverError: string) => {
    set((state: Store) => ({
      ...state,
      error: { ...state.error, serverError },
    }));
  },
});
