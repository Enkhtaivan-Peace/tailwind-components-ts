import React, { useState } from "react";
import MainPopup from "./_MainPopup";
import usePopup from "./_usePopup";

function EditSellPricePopup() {
  const { handleShowModal, MODAL_TYPES, hideModal } = usePopup();
  return (
    <MainPopup title="Ene bol garchig">
      <div className="tracking-tighter w-full">
        Edit sell price popup
        <div className="flex w-full font-noto text-[15px] text-white mt-12">
          <button
            className={`w-full text-center bg-[#333]  font-light py-4`}
            type="button"
            onClick={() => handleShowModal(MODAL_TYPES.SWITCHMAINNET)}
          >
            ok
          </button>
          <button
            className=" bg-gray-300"
            onClick={() => handleShowModal(MODAL_TYPES.WOULDYOBUY)}
          >
            show WOULDYOBUY popup
          </button>
          <button
            className=" bg-gray-300"
            onClick={() => handleShowModal(MODAL_TYPES.SWITCHETHERIUMNET)}
          >
            show SWITCHETHERIUMNET popup
          </button>
        </div>
      </div>
    </MainPopup>
  );
}

export default EditSellPricePopup;
