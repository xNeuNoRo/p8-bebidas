import type { Modal } from "../data/modals";
import type { StateCreator } from "zustand";

export type ModalSliceType = {
  activeModal: Modal["id"];
  showModal: boolean;
  openModal: (modalId: Modal["id"]) => void;
  closeModal: () => void;
};

export const createModalSlice: StateCreator<ModalSliceType> = (set) => ({
  activeModal: "",
  showModal: false,
  openModal: (modalId: Modal["id"]) => {
    set(() => ({ activeModal: modalId, showModal: true }));
  },
  closeModal: () => {
    set(() => ({ showModal: false }));
  },
});
