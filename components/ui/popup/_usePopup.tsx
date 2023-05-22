/**
 * @createdBy Phill Anderson 2022/12/19
 */
import React from "react";
import { MODAL_TYPES, useGlobalModalContext } from "./_context";
import { IModalProps } from "./_interface";

function usePopup() {
  const { showModal, store, hideModal, modalHistory, hideAllModals } = useGlobalModalContext();

  function handleShowModal(modalType: string, modalProps?: IModalProps) {
    showModal!(modalType, modalProps!);
  }

  return { handleShowModal, MODAL_TYPES, hideModal, modalHistory ,hideAllModals};
}

export default usePopup;
