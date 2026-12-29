import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");

  const hadleUpClick = () => {
    const newText = text.toUpperCase();
    setText(newText);
    if (text === ""){
      props.showAlert("Text is Empty", "warning");
    }else{
      props.showAlert("Converted to Upper Case!", "success");
    }
  };
  
  const hadleLoClick = () => {
    const newText = text.toLowerCase();
    setText(newText);
    if (text === ""){
      props.showAlert("Text is Empty", "warning");
    }else{
      props.showAlert("Converted to Lower Case!", "success");
    }
  };
  
  const removeSpace = () => {
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "));
    if (text === ""){
      props.showAlert("Text is Empty", "warning");
    }else{
      props.showAlert("Spaces are Removed", "success");
    }
  };
  
  const clearText = () => {
    if (text === ""){
      props.showAlert("Text is Empty", "warning");
    }else{
      let newText = "";
      setText(newText);
      props.showAlert("Text are Cleared", "success");
    }
  };
  
  const handleCopy = () => {
    // if (text === ""){
    //   props.showAlert("Text is Empty", "warning");
    // }else{
      var text = document.getElementById("mybox");
      text.select();
      navigator.clipboard.writeText(text.value);
      document.getSelection().removeAllRanges();
      props.showAlert("Text is Copied", "success");
    // }
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };
  return (
    <>
      <div className="container">
        <h1 className="mb-2" id="myheading">{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            style={{backgroundColor: props.mode==='dark'?'#3659f5':'white', color: props.mode==='dark'?'white':'black',
              border:"2px solid black"
            }}
            onChange={handleOnChange}
            id="mybox"
            rows="10"
          ></textarea>
        </div>
        <div id="func">
            <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={hadleUpClick}>Convert to UpperCase</button>
            <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={hadleLoClick}>Convert to LowerCase</button>
            <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleCopy}>Copy Text</button>
            <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={clearText}>Clear Text</button>
            <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={removeSpace}>Remove Extra Space</button>
          </div>
      </div>
      <div className="container my-2" style={{color: props.mode==='dark'?'white':'black'}}>
        <h2>Your text Summary</h2>
        <p>{text.split(/\s+/).filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").filter((element)=>{return element.length!==0}).length} Minutes required</p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Nothing to Preview"}</p>
      </div>
    </>
  );
}
