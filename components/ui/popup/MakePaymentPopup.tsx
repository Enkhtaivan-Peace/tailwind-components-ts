import React, { useState } from "react";
import MainPopup from "./_MainPopup";
import usePopup from "./_usePopup";

function MakePaymentPopup() {
  const { handleShowModal, MODAL_TYPES } = usePopup();
  return (
    <MainPopup title={"MakePaymentPopup"}>
      <div className="w-full p-4 border-b flex items-center justify-between">
        MakePayment Popup
      </div>
    </MainPopup>
  );
}

export default MakePaymentPopup;
