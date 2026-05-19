import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function CustomerRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Get existing users
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if email already exists
    // Check if passwords match
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match.');
      return;
    }
    
    // Check if email already exists
    if (existingUsers.some((u: { email: string }) => u.email === formData.email)) {
      alert('Email already registered.');
      return;
    }

    // Save new user (excluding confirmPassword)
    const newUser = { name: formData.name, email: formData.email, password: formData.password };
    existingUsers.push(newUser);
    localStorage.setItem('users', JSON.stringify(existingUsers));
    
    // Auto-login
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    // Redirect
    navigate('/menu');
  };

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

  return (
    <div className="min-h-screen flex justify-center px-6 py-12 bg-brand-bg text-brand-text md:bg-[#F3E9DC]">
      <div className="w-full max-w-[420px] flex flex-col pt-8">
        
        {/* Logo */}
        <div className="flex items-center gap-2 mb-10">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15 8C15 8 19 8 20 12C21 16 17 21 12 22C7 21 3 16 4 12C5 8 9 8 9 8L12 2Z" stroke="#8D6346" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 22V12" stroke="#8D6346" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 12C12 12 9 10 7 12" stroke="#8D6346" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 12C12 12 15 10 17 12" stroke="#8D6346" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="font-serif text-2xl text-brand-brown font-semibold tracking-wide">Dasnae Caffe</span>
        </div>

        {/* Header */}
        <h1 className="font-serif text-[38px] leading-tight text-stone-900 mb-4">
          Join Our Circle.
        </h1>
        <p className="text-[15px] leading-relaxed text-stone-600 mb-10">
          Step into a sanctuary of roasted beans and quiet mornings. Create your profile to begin your journey with us.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block text-[11px] font-semibold tracking-[0.15em] text-stone-600 uppercase mb-2" htmlFor="name">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              className="block w-full py-2 bg-transparent border-b border-brand-border focus:border-brand-brown focus:ring-0 outline-none transition-colors text-stone-800 placeholder-brand-placeholder text-base"
              placeholder="Elias Thorne"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold tracking-[0.15em] text-stone-600 uppercase mb-2" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="block w-full py-2 bg-transparent border-b border-brand-border focus:border-brand-brown focus:ring-0 outline-none transition-colors text-stone-800 placeholder-brand-placeholder text-base"
              placeholder="elias@morning.com"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold tracking-[0.15em] text-stone-600 uppercase mb-2" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
              className="block w-full py-2 bg-transparent border-b border-brand-border focus:border-brand-brown focus:ring-0 outline-none transition-colors text-stone-800 placeholder-brand-placeholder text-base tracking-widest"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold tracking-[0.15em] text-stone-600 uppercase mb-2" htmlFor="confirmPassword">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              className="block w-full py-2 bg-transparent border-b border-brand-border focus:border-brand-brown focus:ring-0 outline-none transition-colors text-stone-800 placeholder-brand-placeholder text-base tracking-widest"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-brand-brown hover:bg-brand-brown-dark text-white text-[15px] font-medium py-[18px] px-6 rounded-full transition-colors mt-8"
          >
            <span>Begin the Journey</span>
            <ArrowRight size={18} strokeWidth={2} />
          </button>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-brand-border"></div>
            <span className="flex-shrink mx-4 text-stone-400 text-xs uppercase tracking-wider">or</span>
            <div className="flex-grow border-t border-brand-border"></div>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-3 bg-white border border-[#E8DCCB] hover:bg-[#FAF4EB]/30 text-stone-700 text-[15px] font-medium py-[14px] px-6 rounded-full transition-colors shadow-sm"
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
        </form>

        {/* Info Box */}
        <div className="mt-8 bg-[#FDF2E3] rounded-xl p-6 flex gap-4">
          <div className="text-brand-brown mt-0.5">
            <Sparkles size={20} strokeWidth={2} />
          </div>
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.15em] text-brand-brown uppercase mb-2">
              Scent of Dasnae
            </h3>
            <p className="text-[13px] leading-relaxed text-stone-700">
              By joining, you'll be enrolled in our loyalty circle. Every order earns you aromatic points toward artisanal blends and quiet retreats.
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-12 mb-8 text-center text-[14px] text-stone-600">
          Already have a space here?{' '}
          <Link to="/login" className="font-medium text-brand-brown hover:text-brand-brown-dark transition-colors">
            Sign in
          </Link>
        </p>

      </div>
    </div>
  );
}
