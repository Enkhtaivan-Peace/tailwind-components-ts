import React, { useEffect } from "react";
import MainPopup from "./_MainPopup";
import Image from "next/image";
import { GrClose } from "react-icons/gr";
import usePopup from "./_usePopup";

function SwitchEtheriumNetPopup() {
  const { handleShowModal, MODAL_TYPES, hideModal } = usePopup();

  return (
    <MainPopup title={"SwitchEtheriumNetPopup"}>
      <div className=" font-noto text-white rounded-lg p-4 bg-[#111111]">
        <div className="relative w-full py-3 border-b-2 border-[#666666]">
          SwitchEtheriumNetPopup
        </div>
      </div>
    </MainPopup>
  );
}

export default SwitchEtheriumNetPopup;
