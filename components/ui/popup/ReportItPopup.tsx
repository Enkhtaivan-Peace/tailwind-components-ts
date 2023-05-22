/**
 * @createdBy Phill Anderson 2022/12/19
 */
import React, { useState } from "react";
import { useGlobalModalContext } from "./_context";
import Image from "next/image";
import MainPopup from "./_MainPopup";
import usePopup from "./_usePopup";

function ReportItPopup() {
  const { handleShowModal, MODAL_TYPES, hideModal } = usePopup();

  return (
    <MainPopup title={"ReportItPopup"}>
      <div className="full">
        ReportItPopup
        <div className="font-noto font-medium text-[22px]">
          <button onClick={() => {}}>confirm</button>
          <button onClick={() => {}}>cancel</button>
        </div>
      </div>
    </MainPopup>
  );
}

export default ReportItPopup;
