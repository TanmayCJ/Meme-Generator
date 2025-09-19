import { useState, useRef } from 'react'
import './App.css'
import MemeTemplates from './components/MemeTemplates'

function App() {
  const [topText, setTopText] = useState('')
  const [bottomText, setBottomText] = useState('')
  const [image, setImage] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImage(file)
      setPreviewUrl(URL.createObjectURL(file))
    }
  }
  
  // Handle template selection
  const handleTemplateSelect = (templateUrl: string) => {
    setPreviewUrl(templateUrl)
    setImage(null)
  }
  
  // Generate and download meme
  const generateMeme = () => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    
    img.onload = () => {
      // Set canvas dimensions to match image
      canvas.width = img.width
      canvas.height = img.height
      
      // Draw image
      ctx?.drawImage(img, 0, 0)
      
      // Configure text
      if (ctx) {
        ctx.fillStyle = 'white'
        ctx.strokeStyle = 'black'
        ctx.lineWidth = 2
        ctx.textAlign = 'center'
        
        // Draw top text
        const fontSize = Math.floor(canvas.width / 10)
        ctx.font = `bold ${fontSize}px Impact, Arial, sans-serif`
        ctx.fillText(topText.toUpperCase(), canvas.width / 2, fontSize + 10)
        ctx.strokeText(topText.toUpperCase(), canvas.width / 2, fontSize + 10)
        
        // Draw bottom text
        ctx.fillText(bottomText.toUpperCase(), canvas.width / 2, canvas.height - 20)
        ctx.strokeText(bottomText.toUpperCase(), canvas.width / 2, canvas.height - 20)
      }
      
      // Create download link
      const link = document.createElement('a')
      link.download = 'my-meme.png'
      link.href = canvas.toDataURL('image/png')
      link.click()
    }
    
    img.src = previewUrl
  }

  return (
    <div className="meme-generator">
      <h1>Meme Generator</h1>
      
      <div className="meme-form">
        <div className="input-group">
          <label htmlFor="top-text">Top Text:</label>
          <input 
            type="text" 
            id="top-text" 
            value={topText} 
            onChange={(e) => setTopText(e.target.value)}
            placeholder="Enter top text"
          />
        </div>
        
        <div className="input-group">
          <label htmlFor="bottom-text">Bottom Text:</label>
          <input 
            type="text" 
            id="bottom-text" 
            value={bottomText} 
            onChange={(e) => setBottomText(e.target.value)}
            placeholder="Enter bottom text"
          />
        </div>
        
        <div className="input-group">
          <label htmlFor="image-upload">Upload Image:</label>
          <input 
            type="file" 
            id="image-upload" 
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageUpload}
            className="file-input"
          />
          <button 
            className="upload-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            Choose File
          </button>
        </div>
        
        <button 
          className="generate-btn" 
          onClick={generateMeme}
          disabled={!previewUrl}
        >
          Generate Meme
        </button>
      </div>
      
      <div className="meme-preview">
        {previewUrl ? (
          <div className="preview-container">
            <div className="meme">
              <img src={previewUrl} alt="Meme preview" />
              <h2 className="top-text">{topText.toUpperCase()}</h2>
              <h2 className="bottom-text">{bottomText.toUpperCase()}</h2>
            </div>
          </div>
        ) : (
          <div className="placeholder">
            <p>Upload an image or select a template to create your meme</p>
          </div>
        )}
      </div>
      
      <MemeTemplates onSelectTemplate={handleTemplateSelect} />
    </div>
  )
}

export default App
