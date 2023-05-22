import React from 'react'
import { ITable } from './_interface'

function Table(props: ITable) : JSX.Element {
    const { children } = props
  return (
    <table className="custom-table">
       { children }
    </table>
  )
}

export default Table