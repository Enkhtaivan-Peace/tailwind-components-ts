/**
 * @createdBy Phill Anderson 2022/12/19
 */
import React from "react";
import MainPopup from "./_MainPopup";
import usePopup from "./_usePopup";
function WouldYoBuyPopup() {
  const { hideModal, handleShowModal, MODAL_TYPES } = usePopup();
  return (
    <MainPopup title={"WouldYoBuyPopup"}>
      <div className="tracking-tighter w-full">WouldYoBuyPopup</div>
    </MainPopup>
  );
}

export default WouldYoBuyPopup;
