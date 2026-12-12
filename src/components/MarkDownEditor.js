import Markdown from "react-markdown"
import remarkGfm from "remark-gfm"
import './style.css';
function MarkDownEditor({inputText,onChange, previewText, isLoading}){
  return (
    <>
        <div className='textarea'>
           <textarea type="text" value={inputText} onChange={onChange} placeholder="Write markdown here...."/> 
        </div>
        <div className='preview'>
            {isLoading && <p>Updating...</p> }
          <Markdown remarkPlugins = {[remarkGfm]}>{previewText}</Markdown>
        </div>
    </>
  )
}

export default MarkDownEditor;