import '../styles.css';
function MarkDownEditor({inputText,onChange, previewText, isLoading}){
  return (
    <>
        <div className='textarea'>
           <input type="text" value={inputText} onChange={onChange}/> 
        </div>
        <div className='preview'>
            {
              !isLoading ?
              <p>{previewText}</p> : <p>Loading....</p>
            }
        </div>
    </>
  )
}

export default MarkDownEditor;