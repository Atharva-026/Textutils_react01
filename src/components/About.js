import React, { useState } from 'react'

export default function About() {
  const [myStyle, setMyStyle] = useState({
    color: 'white',
    backgroundColor: 'black',
  })
  const [btntext, setBtnText] = useState("Enable Light Mode")

  const toggleStyle = () => {
    if (myStyle.color === 'white') {
      setMyStyle({
        color: 'black',
        backgroundColor: 'white',
      })
      setBtnText("Enable Dark Mode")
    } else {
      setMyStyle({
        color: 'white',
        backgroundColor: 'black',
      })
      setBtnText("Enable Light Mode")
    }
  }

  return (
    <div className="container" style={myStyle}>
      <h2 className="my-2">About Us</h2>

      <div
        className="accordion accordion-flush"
        id="accordionFlushExample"
        style={myStyle}
      >
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#flush-collapseOne"
              aria-expanded="false"
              aria-controls="flush-collapseOne"
              style={myStyle}
            >
              Accordion Item #1
            </button>
          </h2>
          <div
            id="flush-collapseOne"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionFlushExample"
          >
            <div className="accordion-body">
              This is the first item’s accordion body.
            </div>
          </div>
        </div>
        {/* Repeat for other accordion items */}
      </div>

      <div className="container my-3">
        <button onClick={toggleStyle} type="button" className="btn btn-primary">
          {btntext}
        </button>
      </div>
    </div>
  )
}
