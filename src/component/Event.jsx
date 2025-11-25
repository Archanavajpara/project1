import React from 'react'

function Event() {
  return (
    <div>
        <h2>Handling Events in React</h2>
        <button onClick={
            () => {alert('Welcome to React')}//arrow function
            }>Click Me</button>
    </div>
  )
}

export default Event
