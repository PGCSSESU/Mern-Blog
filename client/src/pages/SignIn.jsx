import { Alert, Button, Label, Spinner, TextInput } from 'flowbite-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { signInStart, signInSuccess, signInFailure } from '../redux/user/userSlice';
import OAuth from '../components/OAuth';
import loginImage from '../assets/hi2.png';

export default function SignIn() {
  const [formData, setFormData] = useState({});
  const { loading, error: errorMessage } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value.trim() });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      return dispatch(signInFailure('Please fill all the fields'));
    }
    try {
      dispatch(signInStart());
      const res = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success === false) {
        dispatch(signInFailure(data.message));
      }

      if (res.ok) {
        dispatch(signInSuccess(data));
        navigate('/');
      }
    } catch (error) {
      dispatch(signInFailure(error.message));
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100 p-5'>
      <div className='bg-white rounded-lg shadow-lg max-w-4xl w-full grid grid-cols-1 md:grid-cols-2'>
        {/* Left Section */}
        <div className='p-8 flex flex-col justify-center '>
          <h2 className='text-2xl font-bold text-gray-900 '>Sign In</h2>
          <p className='text-sm text-gray-600 mt-2'>Join the world’s largest network of designers and digital creatives.</p>
          <div className='mt-5 items-center' >
            <OAuth />
          </div>
          <div className='mt-3 flex items-center justify-center text-gray-500'>
            <span className='w-full border-b ite'></span>
            <span className='px-3 text-sm'>OR</span>
            <span className='w-full border-b'></span>
          </div>
          <form className='flex flex-col gap-4 mt-5' onSubmit={handleSubmit}>
            <div>
              <Label value='Your email' />
              <TextInput type='email' placeholder='name@company.com' id='email' onChange={handleChange} />
            </div>
            <div>
              <Label value='Your password' />
              <TextInput type='password' placeholder='**********' id='password' onChange={handleChange} />
            </div>
            <Button gradientDuoTone='purpleToPink' type='submit' disabled={loading}>
              {loading ? <><Spinner size='sm' /><span className='pl-3'>Loading...</span></> : 'Sign In'}
            </Button>
          </form>
          <div className='text-sm mt-5 flex justify-center '>
            <span>Don’t have an account?</span>
            <Link to='/sign-up' className='text-blue-500 pl-1'>Sign Up</Link>
          </div>
          {errorMessage && <Alert className='mt-5' color='failure'>{errorMessage}</Alert>}
        </div>

        {/* Right Section - Image */}
        <div className='hidden md:block'>
          <img src={loginImage} alt='Sign In' className='w-full h-full object-cover rounded-r-lg' />
        </div>
      </div>
    </div>
  );
}