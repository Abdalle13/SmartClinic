import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Eye, EyeOff, UserPlus, ArrowLeft, CalendarCheck, FileText, ShieldCheck } from 'lucide-react';
import { register, clearError } from '../redux/slices/authSlice';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const RegisterPage = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((s) => s.auth);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: 'patient',
  });
  const [showPass, setShowPass] = useState(false);
  const [passError, setPassError] = useState('');

  useEffect(() => { dispatch(clearError()); }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setPassError('');

    if (form.password !== form.confirmPassword) {
      setPassError('Passwords do not match');
      return;
    }

    const { confirmPassword, ...registerData } = form;
    dispatch(register(registerData));
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      {/* Left Brand Showcase (50% Desktop) */}
      <div className="hidden lg:flex flex-col justify-between bg-emerald-700 text-white p-12 xl:p-16">
        <Link to="/" className="inline-flex items-center gap-3 w-fit">
          <div className="w-10 h-10 bg-emerald-600 border border-white/25 rounded-xl flex items-center justify-center">
            <Activity size={22} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-xl leading-tight">SmartClinic</p>
            <p className="text-emerald-200 text-xs">Patient Portal</p>
          </div>
        </Link>

        <div className="max-w-md space-y-8">
          <div>
            <h2 className="text-4xl font-bold leading-tight mb-4">
              Join SmartClinic Today
            </h2>
            <p className="text-emerald-100 text-base leading-relaxed">
              Access your medical records, book doctor appointments online, and manage your prescriptions &amp; invoices.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { icon: CalendarCheck, title: 'Book Online 24/7', desc: 'Choose your specialist and preferred time slot' },
              { icon: FileText, title: 'Digital Health Records', desc: 'View lab results and visit summaries anytime' },
              { icon: ShieldCheck, title: 'Private & Secure', desc: 'Encrypted patient data with role-based access' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5 bg-emerald-800/45 border border-white/10 rounded-xl p-4">
                  <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-white">{item.title}</p>
                    <p className="text-xs text-emerald-100 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-emerald-200 border-t border-white/15 pt-6">
          <span>© 2026 SmartClinic</span>
          <span>
            Built by{' '}
            <a
              href="https://github.com/Abdalle13"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-semibold hover:underline"
            >
              Abdalle Hussein
            </a>
          </span>
        </div>
      </div>

      {/* Right Form Canvas (50% Desktop, 100% Mobile) */}
      <div className="flex flex-col min-h-screen bg-white">
        <div className="flex items-center justify-between px-6 sm:px-12 py-6">
          <Link to="/" className="flex items-center gap-2 lg:hidden">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Activity size={18} className="text-white" />
            </div>
            <span className="font-bold text-gray-900 text-base">SmartClinic</span>
          </Link>

          <Link
            to="/"
            className="ml-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:text-emerald-700 hover:border-emerald-200 transition-colors"
          >
            <ArrowLeft size={15} />
            Back to Home
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 sm:px-12 pb-12">
          <div className="w-full max-w-md">
            <div className="mb-7">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Create an Account</h1>
              <p className="text-sm text-gray-500">Sign up to access the SmartClinic patient portal</p>
            </div>

            {(error || passError) && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium"
              >
                {error || passError}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                id="name"
                label="Full Name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                required
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  id="email"
                  label="Email address"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  required
                />
                <Input
                  id="phone"
                  label="Phone Number"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+252 61 000 0000"
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="password" className="text-sm font-medium text-gray-700">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPass ? 'text' : 'password'}
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="••••••••"
                      className="input-field pr-10"
                      minLength={6}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      aria-label={showPass ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="confirmPassword"
                    type={showPass ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    placeholder="••••••••"
                    className="input-field"
                    minLength={6}
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                loading={loading}
                className="w-full justify-center py-3 text-base mt-2"
              >
                <UserPlus size={18} />
                Create Account
              </Button>

              <p className="text-center text-sm text-gray-500 pt-2">
                Already have an account?{' '}
                <Link to="/login" className="text-emerald-600 font-semibold hover:underline">
                  Sign in here
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
