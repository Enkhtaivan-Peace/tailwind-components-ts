import { IChildren } from "../_uiInterfaces";

export interface IGlobalModalContext {
  store: {
    modalType: string | null;
    modalProps?: IModalProps;
  };
  modalHistory: Array<string>;
  showModal: (modalType: string, modalProps: IModalProps) => void;
  hideModal: () => void;
  hideAllModals: () => void;
}

export interface IModalProps {
  title: string;
}

export interface IMainPopup extends IChildren {
  title: string;
}
export interface IPopupButton {
  text: string;
  bgColor: string;
  onClick: () => void;
}
