import './components.css';
import { useRef } from 'react';

export function Welcome() {
  const fileInputRef = useRef(null);

  return (
    // min-h-screen and flex center the box on the page
    <main className="bg-img flex items-center justify-center p-6">
      
      {/* The Glass Container: w-full max-w-md makes it a responsive "square-ish" shape */}
      <div className='bg-[#00163c]/60 backdrop-blur-xl p-10  rounded-2xl flex flex-col text-white shadow-2xl w-full h-full m-10 items-center justify-center border border-white/10'>
        
        <h1 className="text-3xl font-bold text-center mb-10">Sign Up</h1>
        
        <form className='flex flex-col gap-5 max-w-lg w-full'>
          <div className="flex flex-col gap-4">
            <input 
              type="text" 
              placeholder='Full Name' 
              className='bg-white/5 border-b border-gray-500 py-3 px-4 outline-none focus:border-sky-400 focus:bg-white/10 transition-all' 
            />
            <input 
              type="email" 
              placeholder='Email Address' 
              className='bg-white/5 border-b border-gray-500 py-3 px-4 outline-none focus:border-sky-400 focus:bg-white/10 transition-all' 
            />
            <input 
              type="password" 
              placeholder='Password' 
              className='bg-white/5 border-b border-gray-500 py-3 px-4 outline-none focus:border-sky-400 focus:bg-white/10 transition-all' 
            />
          </div>

          <div className='mt-4 flex flex-col gap-3'>
            {/* Custom File Upload Logic */}
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
            />
            <button 
              type="button" 
              onClick={() => fileInputRef.current.click()}
              className='w-full py-3 bg-white/10 border border-white/20 hover:bg-white/20 rounded-lg transition-all text-sm'
            >
              Upload Profile Picture
            </button>

            <input 
              type="submit" 
              value="Sign Up" 
              className='w-full py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-lg font-bold shadow-lg cursor-pointer transition-all active:scale-[0.98]' 
            />
          </div>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          By signing up, you agree to our Terms & Privacy.
        </p>
      </div>
    </main>
  );
}
