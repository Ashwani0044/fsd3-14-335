import React from 'react'

import { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)} style={{borderRadius: '5px', padding: '10px', marginRight: '10px'}}>
        +
      </button>
      <button onClick={() => {
        if(count == 0) return;
        setCount(count - 1)
       }} style={{borderRadius: '5px', padding: '10px'}}>
        -
      </button>
    </div>
  )
}

export default Counter