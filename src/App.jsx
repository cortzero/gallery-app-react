import { useState } from 'react';
import './App.css';

function App() {
  const [images, setImages] = useState([]);
  const [url, setUrl] = useState('');
  const [caption, setCaption] = useState('');

  const addImage = () => {
    if (url && caption) {
      setImages([...images, { src: url, alt: `Image ${images.length + 1}`, caption }]);
      setUrl('');
      setCaption('');
    } else {
      alert('Please, type the URL of an image and its caption.');
    }
  };

  const setImageUrl = (event) => setUrl(event.target.value);
  const setImageCaption = (event) => setCaption(event.target.value);

  return (
    <div>
      <h1 id='h1-title'>Image Gallery</h1>
      <div id='input-container'>
        <div id='inputs'>
          <input type="text" value={url} onChange={setImageUrl} placeholder="Image URL" />
          <input type="text" value={caption} onChange={setImageCaption} placeholder="Caption" />
        </div>
        <div id='button-container'>
          <button onClick={addImage}>Add Image</button>
        </div>
      </div>
      <div id="gallery-container">
        {images.map((img, index) => (
          <div key={index}>
            <img src={img.src} alt={img.alt} width="300" height="250" />
            <p>{img.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
