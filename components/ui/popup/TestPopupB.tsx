import React from 'react'
import Flex from '../flex/Flex';
import MainPopup from './_MainPopup';
import usePopup from './_usePopup'

function TestPopupB() {
    const { hideModal, hideAllModals, handleShowModal, MODAL_TYPES } = usePopup();
  return (
    <MainPopup title={'TestPopupB'}>
      <Flex gap={10}>
        <button onClick={ ()=> hideAllModals!() } className="btn">ok</button>
        <button onClick={ ()=> hideModal!() } className="btn">cancel</button>
      </Flex>
    </MainPopup>
  )
}

export default TestPopupB