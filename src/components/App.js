import { useState,useEffect } from 'react'
import '../styles.css';
import MarkDownEditor from './MarkDownEditor'
function App() {
  const [inputText,setInputText] = useState("");
  const [previewText,setPreviewText] = useState("");
  const [isLoading,setLoading] = useState(true);
  function handleInput(e){
      setLoading(true);
      setInputText(e.target.value);
  }

  useEffect(()=>{
      let text = "";
      function convertedText(inputtedText){
          for(let ch of inputtedText){
            text+=ch;
          }
          setLoading(false);
          setPreviewText(text);
      }
      convertedText(inputText);
  },[inputText.length]);
  return(
    <>
      <div className='app'>
        <MarkDownEditor
           inputText = {inputText} 
           onChange = {handleInput}
           previewText = {previewText}
           isLoading = {isLoading}
        />
      </div>
    </>
  )
}

export default App;
