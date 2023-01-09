import { ITask } from 'factory/taskFactory';
import { NextPage } from 'next'
import React from 'react'
const tasks:ITask[] = [
    {
        id: 1,
        title: "cooking dinner"
    },
    {
        id:2,
        title: "clean my room"
    },
    {
        id:3,
        title: "wash clothes"
    }
];
const FactoryPage:NextPage = () => {
  return (
    <div>
      
    </div>
  )
}

export default FactoryPage