/**
 * @createdBy Phill Anderson 2022/12/16
 */
import React from "react";
import { GrClose } from "react-icons/gr";
import Backdrop from "./_BackDrop";
import { IMainPopup } from "./_interface";
import usePopup from "./_usePopup";
function MainPopup(props: IMainPopup): JSX.Element {
  const { children, title } = props;
  const { hideModal } = usePopup();
  return (
    <Backdrop>
      <div className=" p-4 bg-[#111111] rounded-lg">
        <div className="flex relative text-white pb-3 border-b">
          <div className=" w-full">
            <h3 className="text-center">{title}</h3>
          </div>
          <span
            className="popup-close-btn absolute right-0"
            onClick={hideModal}
          >
            <GrClose />
          </span>
        </div>
        <div className="">{children}</div>
      </div>
    </Backdrop>
  );
}

export default MainPopup;
