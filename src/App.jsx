import React from 'react'

const Odummensah = () => {

  const name = "Odummensah";
  const age = "20";

  const increase= () => {
    const num = document.getElementsByTagName("button").innerHTML;
    num++;

    return num++;
  }

  return (
    <div>
      <h2>My name is {name}. I am {age} years old. </h2>
      <h2>I am male.</h2>
      <button onClick={increase}>{age}</button>
    </div>
  )
}

export default Odummensah