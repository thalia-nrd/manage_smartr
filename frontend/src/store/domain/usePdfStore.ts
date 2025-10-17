import { create, StateCreator } from 'zustand';
import { Store } from '..';

// TODO: REPLACE DUMMY TYPE & FETCH FUNCTION
type PdfType = any;
const fetchPdfs = async () => {
  return [];
};

export interface PdfState {
  pdfs: PdfType[];
  fetchAll: () => Promise<void>;
}

export const createPdfSlice: StateCreator<Store, [], [], PdfState> = (set) => ({
  pdfs: [],
  fetchAll: async () => {
    const res = await fetchPdfs();
    set((state: Store) => ({
      ...state,
      pdf: { ...state.pdf, pdfs: res },
    }));
  },
});
