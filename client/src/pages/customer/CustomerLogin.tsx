import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function CustomerLogin() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleGoogleSignIn = () => {
    const googleUser = {
      name: 'Google Companion',
      email: 'companion@gmail.com',
      password: 'google-oauth-placeholder'
    };
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    if (!existingUsers.some((u: { email: string }) => u.email === googleUser.email)) {
      existingUsers.push(googleUser);
      localStorage.setItem('users', JSON.stringify(existingUsers));
    }
    localStorage.setItem('currentUser', JSON.stringify(googleUser));
    navigate('/menu');
  };

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // Clear error on typing
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Get existing users
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');

    // Find matching user
    const user = existingUsers.find((u: { email: string; password: string }) => u.email === formData.email && u.password === formData.password);
    
    if (user) {
      // Login success
      localStorage.setItem('currentUser', JSON.stringify(user));
      navigate('/menu');
    } else {
      // Login failed
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-brand-bg text-brand-text md:bg-[#F3E9DC]">
      
      {/* Top Header */}
      <div className="flex flex-col items-center mb-8">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-4">
          <path d="M12 2L15 8C15 8 19 8 20 12C21 16 17 21 12 22C7 21 3 16 4 12C5 8 9 8 9 8L12 2Z" stroke="#7A583E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 22V12" stroke="#7A583E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 12C12 12 9 10 7 12" stroke="#7A583E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 12C12 12 15 10 17 12" stroke="#7A583E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <h1 className="font-serif text-[34px] text-[#7A583E] font-medium tracking-wide mb-2">
          Dasnae Caffe
        </h1>
        <p className="font-serif italic text-[19px] text-stone-600">
          Welcome back to your quiet corner.
        </p>
      </div>

      {/* Card */}
      <div className="w-full max-w-[440px] bg-[#FCF0E1] rounded-[24px] p-9 mb-12 shadow-[0_4px_32px_rgb(0,0,0,0.08)] border border-[#F3E2CF]">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block text-[14px] font-medium text-[#4A3E38] mb-2.5 tracking-wide" htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="block w-full py-3.5 px-4 bg-white/90 rounded-xl border-none focus:ring-2 focus:ring-[#7A583E]/40 outline-none transition-all text-[#4A3E38] placeholder-[#D1C7C0] text-[15.5px]"
              placeholder="your@quietemail.com"
            />
          </div>

          <div>
            <label className="block text-[14px] font-medium text-[#4A3E38] mb-2.5 tracking-wide" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
              className="block w-full py-3.5 px-4 bg-white/90 rounded-xl border-none focus:ring-2 focus:ring-[#7A583E]/40 outline-none transition-all text-[#4A3E38] placeholder-[#D1C7C0] text-[15.5px] tracking-widest"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2.5 bg-[#7A583E] hover:bg-[#684931] text-white text-[12.5px] font-medium py-[19px] px-6 rounded-full transition-colors mt-8 tracking-[0.12em] uppercase"
          >
            <span>Enter the Space</span>
            <ArrowRight size={17} strokeWidth={2.5} />
          </button>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-[#E3D1C0]/60"></div>
            <span className="flex-shrink mx-4 text-stone-400 text-xs uppercase tracking-wider">or</span>
            <div className="flex-grow border-t border-[#E3D1C0]/60"></div>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-3 bg-white border border-[#F3E2CF] hover:bg-[#FAF4EB]/30 text-stone-700 text-[15px] font-medium py-[14px] px-6 rounded-full transition-colors shadow-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69a5.74 5.74 0 0 1-2.49 3.77v3.12h4.02c2.34-2.16 3.69-5.32 3.69-9.15z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-4.02-3.12c-1.12.75-2.54 1.19-3.94 1.19-3.04 0-5.61-2.05-6.53-4.82H1.31v3.22A12 12 0 0 0 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.47 14.34a7.22 7.22 0 0 1 0-4.68V6.44H1.31a12 12 0 0 0 0 11.12l4.16-3.22z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42A12 12 0 0 0 1.31 6.44l4.16 3.22c.92-2.77 3.49-4.82 6.53-4.82z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>
          
          {error && (
            <p className="text-center text-[#D94F4F] text-[13px] mt-4 font-medium">
              {error}
            </p>
          )}
        </form>

        <div className="mt-8 text-center flex flex-col items-center">
          <a href="#" className="font-serif italic text-[17px] text-[#7A583E] hover:text-[#684931] transition-colors">
            Forgot Password
          </a>
          <div className="w-10 h-[1px] bg-[#E3D1C0] my-5"></div>
          <p className="text-[15.5px] text-[#4A3E38]">
            New here?{' '}
            <Link to="/register" className="font-serif italic text-[#7A583E] hover:text-[#684931] transition-colors text-[17px]">
              Create an Account
            </Link>
          </p>
        </div>
      </div>

      {/* Footer */}
      <p className="text-[9.5px] tracking-[0.22em] text-[#C0B4AB] uppercase pb-8 text-center">
        Handcrafted in the quiet hours © 2024 Dasnae Caffe
      </p>

    </div>
  );
}
