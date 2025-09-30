import React,{useState} from 'react'

export default function TextForm(props) {
    const handleUpClick = ()=>{
        console.log("Uppercase was clicked " +Text)
        let newText = Text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to uppercase","success");
    }
     const handleLoClick = ()=>{
        console.log("Lowercase was clicked " +Text)
        let newText = Text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to lowercase","success");
    }
    const handleClearClick = ()=>{
        console.log("Clear text was clicked " +Text)
        let newText = " ";
        setText(newText);
         props.showAlert("Text Cleared!","success");
    }

    const handleCopy = () =>{
      var text = document.getElementById("myBox");
      text.select();
      navigator.clipboard.writeText(text.value);
       props.showAlert("Copied to Clipboared","success");
    }

    const handleExtraSpaces = ()=>{
      let newText = Text.split(/[ ]+/);
      setText(newText.join(" "))
       props.showAlert("Extra space reomved","success");
    }


     const handleOnChange = (event)=>{
        console.log("On change ")
        setText(event.target.value);
    }
    const [Text, setText] = useState('');

  return (
    <>
    <div className='container' style={{color:props.mode === 'dark' ? 'white' : '#042743'}}>
        <h1>{props.heading} </h1>
      <div className="mb-3">
    
    <textarea className="form-control" value={Text} onChange={handleOnChange} style={{backgroundColor:props.mode === 'dark' ? 'grey' : 'white',color:props.mode === 'dark' ? 'white' : '#042743'}} id="myBox" rows="10"></textarea>
    </div>
    <button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to Uppercase</button>
    <button className="btn btn-primary mx-2" onClick={handleLoClick}>Convert to Lowercase</button>
    <button className="btn btn-primary mx-2" onClick={handleClearClick}>Clear the text</button>
    <button className="btn btn-primary mx-2" onClick={handleCopy}>Copy the text</button>
    <button className="btn btn-primary mx-2" onClick={handleExtraSpaces}>Remove the extra spaces</button>
    </div>
    <div className="container my-3" style={{color:props.mode === 'dark' ? 'white' : '#042743'}}>
      <h2>Your text Summery</h2>
      <p>{Text.split(" ").length} and  {Text.length} characters </p>
      <p>{0.008*Text.split(" ").length}Minutes read</p>
      <h2>Privew</h2>
      <p>{Text.length>0?Text:"Enter somthing in the textbox above to prieview it here "}</p>
    </div>
    </>
  )
}
