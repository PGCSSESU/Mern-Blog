import { Alert, Button, FileInput, Select, TextInput } from 'flowbite-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useState, useRef } from 'react';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { useNavigate } from 'react-router-dom';

export default function CreatePost() {
  const [file, setFile] = useState(null);
  const [imageProcessing, setImageProcessing] = useState(false);
  const [imageProcessError, setImageProcessError] = useState(null);
  const [conversionProgress, setConversionProgress] = useState(null);
  const [formData, setFormData] = useState({});
  const [publishError, setPublishError] = useState(null);

  const navigate = useNavigate();
  const filePickerRef = useRef();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      processAndConvertImage(selectedFile);
    }
  };

  const processAndConvertImage = (file) => {
    setImageProcessing(true);
    setImageProcessError(null);
    setConversionProgress(10);

    // Create a FileReader to read the file
    const reader = new FileReader();
    
    reader.onload = (readerEvent) => {
      setConversionProgress(30);
      
      // Create an image object to use for resizing
      const img = new Image();
      img.onload = () => {
        setConversionProgress(50);
        
        // Calculate new dimensions while maintaining aspect ratio
        let width = img.width;
        let height = img.height;
        const maxDimension = 1200; // Maximum dimension for resizing
        
        if (width > height && width > maxDimension) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else if (height > maxDimension) {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
        
        // Create canvas for resizing
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        
        // Draw the resized image on the canvas
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        
        setConversionProgress(70);
        
        // Convert to compressed JPEG data URL (quality: 0.7 or 70%)
        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.7);
        
        // Check final size
        const base64Size = Math.round((compressedDataUrl.length * 3) / 4);
        const sizeInMB = base64Size / (1024 * 1024);
        
        if (sizeInMB > 2) {
          // If still too large, try higher compression
          const furtherCompressedDataUrl = canvas.toDataURL('image/jpeg', 0.5);
          const newBase64Size = Math.round((furtherCompressedDataUrl.length * 3) / 4);
          const newSizeInMB = newBase64Size / (1024 * 1024);
          
          if (newSizeInMB > 2) {
            setImageProcessError('Image is too large even after compression. Please use a smaller image.');
            setConversionProgress(null);
            setImageProcessing(false);
            return;
          }
          
          setFormData({ ...formData, image: furtherCompressedDataUrl });
        } else {
          setFormData({ ...formData, image: compressedDataUrl });
        }
        
        setConversionProgress(100);
        setTimeout(() => {
          setConversionProgress(null);
          setImageProcessing(false);
        }, 500);
      };
      
      img.onerror = () => {
        setImageProcessError('Failed to process the image');
        setConversionProgress(null);
        setImageProcessing(false);
      };
      
      // Set the source of the image object to the result of the FileReader
      img.src = readerEvent.target.result;
    };
    
    reader.onerror = () => {
      setImageProcessError('Error reading the image file');
      setConversionProgress(null);
      setImageProcessing(false);
    };
    
    // Read the file as a data URL
    reader.readAsDataURL(file);
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (imageProcessing) {
      setPublishError('Please wait for image processing to complete');
      return;
    }
    
    try {
      const res = await fetch('/api/post/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        setPublishError(data.message);
        return;
      }

      if (res.ok) {
        setPublishError(null);
        navigate(`/post/${data.slug}`);
      }
    } catch (error) {
      setPublishError('Something went wrong');
    }
  };

  return (
    <div className='p-3 max-w-3xl mx-auto min-h-screen'>
      <h1 className='text-center text-3xl my-7 font-semibold'>Create a post</h1>
      <form className='flex flex-col gap-4' onSubmit={handleSubmit}>
        <div className='flex flex-col gap-4 sm:flex-row justify-between'>
          <TextInput
            type='text'
            placeholder='Title'
            required
            id='title'
            className='flex-1'
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />
          <Select
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
          >
            <option value='uncategorized'>Select a category</option>
            <option value='html'>HTML</option>
            <option value='css'>CSS</option>
            <option value='javascript'>JavaScript</option>
            <option value='reactjs'>React.js</option>
            <option value='nextjs'>Next.js</option>
          </Select>
        </div>
        <div className='flex gap-4 items-center justify-between border-4 border-teal-500 border-dotted p-3'>
          <FileInput
            type='file'
            accept='image/*'
            onChange={handleFileChange}
            ref={filePickerRef}
          />
          {imageProcessing && (
            <div className='w-16 h-16'>
              <CircularProgressbar
                value={conversionProgress || 0}
                text={`${conversionProgress || 0}%`}
                strokeWidth={5}
                styles={{
                  path: {
                    stroke: `rgba(62, 152, 199, ${conversionProgress / 100})`,
                  },
                }}
              />
            </div>
          )}
        </div>
        {imageProcessError && <Alert color='failure'>{imageProcessError}</Alert>}
        {formData.image && (
          <img
            src={formData.image}
            alt='upload'
            className='w-full h-72 object-cover'
          />
        )}
        <ReactQuill
          theme='snow'
          placeholder='Write something...'
          className='h-72 mb-12'
          required
          onChange={(value) => {
            setFormData({ ...formData, content: value });
          }}
        />
        <Button type='submit' gradientDuoTone='purpleToPink' disabled={imageProcessing}>
          Publish
        </Button>
        {publishError && (
          <Alert className='mt-5' color='failure'>
            {publishError}
          </Alert>
        )}
      </form>
    </div>
  );
}