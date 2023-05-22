import React from 'react'
import Flex from '../flex/Flex';
import MainPopup from './_MainPopup';
import usePopup from './_usePopup'

function TestPopup() {
    const { hideModal, handleShowModal, MODAL_TYPES } = usePopup();
  return (
    <MainPopup title={'TestPopup'}>
        <Flex gap={10}>
            <button onClick={()=>handleShowModal(MODAL_TYPES.TESTPOPUPA)} className="btn">ok</button>
            <button onClick={()=>hideModal!()} className="btn">cancel</button>
        </Flex>
    </MainPopup>
  )
}

export default TestPopup