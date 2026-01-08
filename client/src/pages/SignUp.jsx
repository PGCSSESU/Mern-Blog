import { Alert, Button, Label, Spinner, TextInput } from 'flowbite-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import OAuth from '../components/OAuth';
import signupImage from '../assets/hi.png'; // Add your image path

export default function SignUp() {
  const [formData, setFormData] = useState({});
  const [errorMessage, setErrorMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value.trim() });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.email || !formData.password) {
      return setErrorMessage('Please fill out all fields.');
    }
    try {
      setLoading(true);
      setErrorMessage(null);
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success === false) {
        return setErrorMessage(data.message);
      }
      setLoading(false);
      if (res.ok) {
        navigate('/sign-in');
      }
    } catch (error) {
      setErrorMessage(error.message);
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100 px-4'>
      <div className='max-w-4xl w-full bg-white rounded-lg shadow-lg p-6 md:p-10 flex flex-col md:flex-row items-center gap-8'>
        {/* Left - Sign Up Form */}
        <div className='w-full md:w-1/2'>
          <h2 className='text-3xl font-semibold text-gray-900'>Create Account</h2>
          <p className='text-gray-600 mt-2'>Join our creative network for free.</p>

          <div className='flex flex-col gap-3 mt-5'>
            <OAuth />
          </div>

          <div className='flex items-center my-4'>
            <div className='border-t flex-grow'></div>
            <span className='mx-4 text-gray-500'>OR</span>
            <div className='border-t flex-grow'></div>
          </div>

          <form className='flex flex-col gap-4' onSubmit={handleSubmit}>
            <div>
              <Label value='Your Name' />
              <TextInput type='text' id='username' placeholder='John Doe' onChange={handleChange} />
            </div>
            <div>
              <Label value='Your Email' />
              <TextInput type='email' id='email' placeholder='example@email.com' onChange={handleChange} />
            </div>
            <div>
              <Label value='Your Password' />
              <TextInput type='password' id='password' placeholder='********' onChange={handleChange} />
            </div>
            <Button gradientDuoTone='purpleToPink' type='submit' disabled={loading} className='w-full'>
              {loading ? <Spinner size='sm' /> : 'Sign Up'}
            </Button>
          </form>

          <p className='text-sm mt-5 text-gray-600'>
            Already have an account? <Link to='/sign-in' className='text-blue-500'>Log in</Link>
          </p>

          {errorMessage && <Alert className='mt-5' color='failure'>{errorMessage}</Alert>}
        </div>

        {/* Right - Image Section */}
        <div className='w-full md:w-1/2 hidden md:block'>
          <img src={signupImage} alt='Sign Up' className='rounded-lg shadow-md' />
        </div>
      </div>
    </div>
  );
}