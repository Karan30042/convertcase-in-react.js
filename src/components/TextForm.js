import React, {useState} from 'react'

export default function TextForm(props) {
    const handleUpClick = ()=>{
        //console.log("Uppercase was clicked" + text);
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to uppercase", "success");
    }
    const handleClearClick = ()=>{
        let newText = ' ';
        setText(newText);
         props.showAlert("Converted to Clearclick", "success");
    }
    const handleToCopy = ()=>{
        navigator.clipboard.writeText(text)
            // .then(() => {
            //     alert("Text copied to clipboard");
            // })
            .catch((err) => {
                console.log("Failed to copy: ", err);
            });
    }
    const handleToCapitlize = ()=>{
        let newText = text
            .split(" ")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
        setText(newText);
        props.showAlert("Converted to Capiatlize", "success");
    }
    const handleToTitle = ()=>{
        let newText = text
            .split(" ")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
        setText(newText);
        props.showAlert("Converted to Title", "success");
    }
    const handleLoClick = ()=>{
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to Lowercase", "success");
    }
    const handleOnChange = (event)=>{
        //console.log("on change");
        setText(event.target.value);
        props.showAlert("Converted to Change", "success");
    }


    const [text, setText] = useState('');
   // text = "new text"; //Wrong way to change the state
    //setText("new text"); //correct way to change the state 
    return (
        <>
        <div className="container" style={{color: props.mode==='dark'?'white':'black'}}>
            <h1>{props.heading}</h1>
            <div className="mb-3">
                <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'grey':'white', color: props.mode==='dark'?'white':'black'}} id="myBox" rows="8"></textarea>
            </div>
            <button className="btn btn-danger mx-3" onClick={handleUpClick}>Convert to Uppercase</button>
            <button className="btn btn-danger mx-3" onClick={handleLoClick}>Convert to Lowercase</button>
            <button className="btn btn-danger mx-3" onClick={handleToCapitlize}>Capitlize Case</button>
            <button className="btn btn-danger mx-3" onClick={handleToTitle}>Title Case</button>
            <button className="btn btn-danger mx-3" onClick={handleToCopy}>Copy to clipboard</button>
            <button className="btn btn-danger mx-3" onClick={handleClearClick}>Clear Text</button>
        </div>
        <div className="container my-3"  style={{color: props.mode==='dark'?'white':'black'}}>
            <h1>Your Text summary</h1>
            <p>{text.split(" ").length} words and {text.length} characters</p>
            <p>{0.008 * text.split(" ").length} Minutes read</p>
            <h3>Preview</h3>
            <p>{text.length>0?text:"Enter something in the textbox above to preview it here"}</p>
        </div>
        </>
    )
}