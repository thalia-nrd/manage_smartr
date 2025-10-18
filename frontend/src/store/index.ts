import { create } from 'zustand';
import { createProjectSlice, ProjectState } from './domain/useProjectStore';
import { createPdfSlice, PdfState } from './domain/usePdfStore';

export interface Store {
  project: ProjectState;
  pdf: PdfState;
}

export const useStore = create<Store>()((...args) => ({
  project: createProjectSlice(...args),
  pdf: createPdfSlice(...args),
}));
