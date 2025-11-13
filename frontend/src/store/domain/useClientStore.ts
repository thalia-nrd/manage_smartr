// TODO: This is sample. It needs to be checked
import { StateCreator } from 'zustand';
import { Store } from '../index';

export interface ClientState {
  selectedClientId: string | null;
  selectClient: (id: string) => void;
  clearSelection: () => void;
}

export const createClientSlice: StateCreator<Store, [], [], ClientState> = (
  set,
) => {
  return {
    selectedClientId: null,
    selectClient: (id) =>
      set((state: Store) => ({
        ...state,
        client: {
          ...state.client,
          selectedClientId: id,
        },
      })),
    clearSelection: () =>
      set((state: Store) => ({
        ...state,
        client: {
          ...state.client,
          selectedClientId: null,
        },
      })),
  };
};
