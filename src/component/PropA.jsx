import React from 'react'
import PropB from './PropB'

const PropA = () => {
  const msg="A Prop String is Here!"
  return (
    <div>
      <PropB msg={msg}/>
    </div>
  )
}

export default PropA
