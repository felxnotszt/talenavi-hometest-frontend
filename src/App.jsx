import { useState } from 'react';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = () => {
    let newErrors = { email: '', password: '' };
    let isValid = true;

    if (!formData.email) {
      newErrors.email = 'Email wajib diisi';
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Penulisan email tidak valid';
      isValid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Password wajib diisi';
      isValid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter';
      isValid = false;
    }

    setErrors(newErrors);

    if (isValid) {
      const userData = { email: formData.email, loggedIn: true, timestamp: new Date().toISOString() };
      console.log('Login berhasil!', userData);
      alert('Login berhasil!');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* tampilan desktop kiri */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden" style={{ backgroundColor: '#B91C1C' }}>
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
          {/* banner talenavi */}
          <div className="relative w-full">
            <img 
              src="/public/talenavi.jpg" 
              alt="PT Dynamic Talenta Navigator Team" 
              className="w-full h-auto rounded-lg shadow-lg object-cover"
            />
          </div>
        </div>
      </div>

      {/* login */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative min-h-screen lg:min-h-0 lg:bg-white">
        {/* banner gelap */}
        <div 
          className="lg:hidden absolute inset-0 bg-center" 
          style={{ 
            backgroundImage: 'url(/public/talenavi.jpg)',
            backgroundSize: '200%',
            filter: 'brightness(0.4)'
          }}>
        </div>
        
        <div className="w-full max-w-sm relative z-10">
          {/* logo T */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 flex items-center justify-center bg-white rounded-lg">
              <img 
                src="/public/talenavi-logo.jpg" 
                alt="Logo Talenavi" 
                className="w-full h-full rounded-lg object-cover"
              />
            </div>
          </div>

          {/* one spirit one freedom */}
          <div className="lg:hidden text-center mb-4">
            <p className="text-white text-sm font-medium italic">"One Spirit, One Freedom!"</p>
          </div>

          <h1 className="text-2xl font-semibold text-center text-gray-800 lg:text-gray-800 text-white mb-8">
            Selamat Datang Kembali!
          </h1>

          {/* input emaill */}
          <div className="space-y-5">
            {/* email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 lg:text-gray-700 text-white mb-1.5">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onKeyPress={handleKeyPress}
                placeholder="Enter your email"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all bg-white ${
                  errors.email ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-red-200 focus:border-red-400'
                }`}
              />
              {errors.email && <p className="mt-1.5 text-sm text-red-500">{errors.email}</p>}
            </div>

            {/* password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 lg:text-gray-700 text-white mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter your password"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all pr-12 bg-white ${
                    errors.password ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-red-200 focus:border-red-400'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && <p className="mt-1.5 text-sm text-red-500">{errors.password}</p>}
            </div>

            {/* lupa password */}
            <div className="text-right">
              <a href="#" className="text-sm text-black lg:text-black text-white hover:text-red-600 lg:hover:text-red-600 hover:text-red-300 transition-colors underline">
                Lupa Password?
              </a>
            </div>

            {/* submit button */}
            <button
              onClick={handleSubmit}
              className="w-full py-3 px-4 text-white font-medium rounded-lg transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{ backgroundColor: '#B91C1C' }}
            >
              Sign In
            </button>
          </div>

          {/* register */}
          <p className="mt-6 text-center text-sm">
            <span className="text-blue-600 lg:text-blue-600 text-white">Belum punya akun?</span>{' '}
            <a href="#" className="text-black lg:text-black text-white font-medium underline hover:text-red-600 lg:hover:text-red-600 hover:text-red-300">
              Daftar di sini
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}