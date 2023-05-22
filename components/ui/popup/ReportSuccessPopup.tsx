/**
 * @createdBy Phill Anderson 2022/12/19
 */
import React from "react";
import MainPopup from "./_MainPopup";
import usePopup from "./_usePopup";

function ReportSuccessPopup() {
  const { handleShowModal, MODAL_TYPES, hideModal } = usePopup();

  return (
    <MainPopup title={"ReportSuccessPopup"}>
      <div className="w-full">
        <div className="mx-4 py-4 flex justify-between border-b-[1px]">
          ReportSuccessPopup
        </div>
      </div>
    </MainPopup>
  );
}

export default ReportSuccessPopup;
