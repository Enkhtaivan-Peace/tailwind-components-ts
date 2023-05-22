import React from 'react'
import Flex from '../flex/Flex';
import MainPopup from './_MainPopup';
import usePopup from './_usePopup'

function TestPopupA() {
    const { hideModal, handleShowModal, MODAL_TYPES } = usePopup();
  return (
    <MainPopup title={'TestPopupA'}>
      <Flex gap={10}>
        <button onClick={()=>handleShowModal(MODAL_TYPES.TESTPOPUPB)} className="btn">ok</button>
        <button onClick={()=>hideModal!()} className="btn">cancel</button>
      </Flex>
    </MainPopup>
  )
}

export default TestPopupA