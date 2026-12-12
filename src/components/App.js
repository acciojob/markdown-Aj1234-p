import { useState,useEffect } from 'react'
import './style.css';
import MarkDownEditor from './MarkDownEditor'
function App() {
  const [inputText,setInputText] = useState("");
  const [previewText,setPreviewText] = useState("");
  const [isLoading,setLoading] = useState(false);
  function handleInput(e){
      setLoading(false);
      setInputText(e.target.value);
  }

  useEffect(()=>{
      setLoading(true);
      const id = setTimeout(()=>{
        setPreviewText(inputText)
        setLoading(false);
      },500)
      return ()=> clearTimeout(id);
  },[inputText]);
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
