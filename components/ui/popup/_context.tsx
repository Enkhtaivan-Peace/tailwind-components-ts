/**
 * @createdBy Phill Anderson 2022/12/16
 */
import React, {
  FC,
  createContext,
  useState,
  useContext,
  ReactNode,
} from "react";
import SwitchMainNetPopup from "./SwitchMainNetPopup";
import SwitchEtheriumNetPopup from "./SwitchEtheriumNetPopup";
import EditSellPricePopup from "./EditSellPricePopup";
import MakePaymentPopup from "./MakePaymentPopup";
import OrderPaymentPopup from "./OrderPaymentPopup";
import ReportItPopup from "./ReportItPopup";
import ReportSuccessPopup from "./ReportSuccessPopup";
import WouldYoBuyPopup from "./WouldYoBuyPopup";
import TestPopup from "./TestPopup";
import TestPopupA from "./TestPopupA";
import TestPopupB from "./TestPopupB";
import { IGlobalModalContext, IModalProps } from "./_interface";
export const MODAL_TYPES = {
  SWITCHMAINNET: "SWITCHMAINNET",
  SWITCHETHERIUMNET: "SWITCHETHERIUMNET",
  EDITSELLPRICE: "EDITSELLPRICE",
  MAKEPAYMENT: "MAKEPAYMENT",
  ORDERPAYMENT: "ORDERPAYMENT",
  REPORTIT: "REPORTIT",
  REPORTSUCCESS: "REPORTSUCCESS",
  WOULDYOBUY: "WOULDYOBUY",
  TESTPOPUP: "TESTPOPUP",
  TESTPOPUPA: "TESTPOPUPA",
  TESTPOPUPB: "TESTPOPUPB",
};
const MODAL_COMPONENTS = {
  [MODAL_TYPES.SWITCHMAINNET]: SwitchMainNetPopup,
  [MODAL_TYPES.SWITCHETHERIUMNET]: SwitchEtheriumNetPopup,
  [MODAL_TYPES.EDITSELLPRICE]: EditSellPricePopup,
  [MODAL_TYPES.MAKEPAYMENT]: MakePaymentPopup,
  [MODAL_TYPES.ORDERPAYMENT]: OrderPaymentPopup,
  [MODAL_TYPES.REPORTIT]: ReportItPopup,
  [MODAL_TYPES.REPORTSUCCESS]: ReportSuccessPopup,
  [MODAL_TYPES.WOULDYOBUY]: WouldYoBuyPopup,
  [MODAL_TYPES.TESTPOPUP]: TestPopup,
  [MODAL_TYPES.TESTPOPUPA]: TestPopupA,
  [MODAL_TYPES.TESTPOPUPB]: TestPopupB,
};

const GlobalModalContext = createContext<Partial<IGlobalModalContext>>({});

const GlobalModalProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [store, setStore] = useState<any>({});
  const { modalType, modalProps } = store;
  const [modalHistory, setModalHistory] = useState<Array<string>>([]);

  const showModal = (modalType: string, modalProps: IModalProps) => {
    setStore({
      ...store,
      modalType,
      modalProps,
    });
    const updatedHistory = [...modalHistory, modalType];
    const uniqueArray = new Set(updatedHistory);
    const uniqueModalHistory = Array.from(uniqueArray);
    setModalHistory(uniqueModalHistory);
  };

  const hideModal = () => {
    let currentModal = modalHistory[modalHistory.length - 1];
    const currentModalIndex = modalHistory?.indexOf(currentModal);
    let previousModal = modalHistory[currentModalIndex - 1];

    const history = [...modalHistory];
    const updatedHistory =
      history.length > 0 ? history.splice(0, history.length - 1) : [];
    setModalHistory([...updatedHistory]);

    let hideModalType = previousModal ? previousModal : null;
    if (modalType === hideModalType) {
      setStore({
        ...store,
        modalType: null,
        modalProps: {},
      });
    } else {
      setStore({
        ...store,
        modalType: hideModalType,
        modalProps: {},
      });
    }
  };

  const hideAllModals = ()=>{
    setStore({...store, modalType: null, modalProps:{}})
    setModalHistory([])
  }

  const renderComponent = () => {
    if (modalType) {
      const ModalComponent = MODAL_COMPONENTS[modalType];
      return (
        <>
          <ModalComponent id="global-modal" {...modalProps} />
        </>
      );
    }
    return null;
  };

  return (
    <GlobalModalContext.Provider
      value={{
        store,
        showModal,
        hideModal,
        hideAllModals,
        modalHistory,
      }}
    >
      {renderComponent()}
      {children}
    </GlobalModalContext.Provider>
  );
};

const useGlobalModalContext = () => useContext(GlobalModalContext);

export { GlobalModalContext, GlobalModalProvider, useGlobalModalContext };
