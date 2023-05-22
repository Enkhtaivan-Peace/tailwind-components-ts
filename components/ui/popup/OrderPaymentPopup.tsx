/**
 * @createdBy Phill Anderson 2022/12/16
 */
import React, { useState } from "react";
import Image from "next/image";
import MainPopup from "./_MainPopup";
import usePopup from "./_usePopup";
function OrderPaymentPopup() {
  const { handleShowModal, MODAL_TYPES, hideModal } = usePopup();

  return (
    <MainPopup title={"OrderPaymentPopup"}>
      <div className="flex flex-col w-[520px] bg-white rounded-xl overflow-hidden">
        OrderPaymentPopup
      </div>
    </MainPopup>
  );
}

interface IPreCausionBox {
  onChange: () => void;
  value: string;
}
function PreCausionBox({ onChange, value }: IPreCausionBox) {
  return (
    <div className=" text-center">
      <h1 className=" text-xl pb-4">구매 시 유의사항</h1>
      <div className="border-r-gray-500">
        <p
          className=" text-left text-sm p-4 border"
          style={{ backgroundColor: "rgb(245, 245, 245)" }}
        >
          NFT 작품 구매는 작품 소유권의 양도 거래이며, 저작권까지 양도 되는 것은
          아닙니다.
          <br /> 작품을 사용하는데 필요한 저작재산권은 저작권자에게 있으므로
          작품의 자유로운 이용을 위해서는 저작자의 허락이 필요합니다.
        </p>
      </div>

      <div className="flex justify-center gap-4 pt-4">
        <input
          type={"checkbox"}
          id="rightCheck"
          onChange={onChange}
          value={value}
        />
        <p>해당 내용을 확인하였음을 동의합니다. (필수)​</p>
      </div>
    </div>
  );
}

export default OrderPaymentPopup;
