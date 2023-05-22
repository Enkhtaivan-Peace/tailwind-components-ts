/**
 * @createdBy Phill Anderson 2022/12/16
 */
import React, { useEffect } from "react";
import MainPopup from "./_MainPopup";
import { GrClose } from "react-icons/gr";
import Image from "next/image";
import usePopup from "./_usePopup";

function SwitchMainNetPopup() {
  const { handleShowModal, MODAL_TYPES, hideModal } = usePopup();

  return (
    <MainPopup title={"SwitchMainNetPopup"}>
      <div className=" font-noto text-white rounded-lg p-4 bg-[#111111]">
        SwitchMainNetPopup
      </div>
    </MainPopup>
  );
}

export default SwitchMainNetPopup;
