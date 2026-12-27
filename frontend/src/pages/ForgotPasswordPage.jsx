import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Mail, ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { forgotPassword, clearError } from '../redux/slices/authSlice';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const ForgotPasswordPage = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((s) => s.auth);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());
    const result = await dispatch(forgotPassword(email));
    if (forgotPassword.fulfilled.match(result)) setSent(true);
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
            <p className="text-emerald-200 text-xs">Account Recovery</p>
          </div>
        </Link>

        <div className="max-w-md space-y-6">
          <div className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center">
            <ShieldCheck size={24} className="text-white" />
          </div>
          <h2 className="text-4xl font-bold leading-tight">
            Secure password recovery
          </h2>
          <p className="text-emerald-100 text-base leading-relaxed">
            Enter your registered email address and we&apos;ll send a secure, time-limited link to reset your SmartClinic password.
          </p>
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
            to="/login"
            className="ml-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:text-emerald-700 hover:border-emerald-200 transition-colors"
          >
            <ArrowLeft size={15} />
            Back to Sign In
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 sm:px-12 pb-12">
          <div className="w-full max-w-md">
            {sent ? (
              <div className="text-center py-4">
                <div className="w-14 h-14 mx-auto bg-emerald-50 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 size={26} className="text-emerald-600" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Check your email</h1>
                <p className="text-sm text-gray-500 mb-6">
                  If an account exists for <span className="font-medium text-gray-700">{email}</span>, we&apos;ve sent a link to reset your password. The link expires in 30 minutes.
                </p>
                <Link to="/login" className="inline-flex items-center gap-1.5 text-sm text-emerald-600 font-semibold hover:underline">
                  <ArrowLeft size={14} /> Back to Sign In
                </Link>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Forgot password?</h1>
                  <p className="text-sm text-gray-500">Enter your account email and we&apos;ll send you a reset link.</p>
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium"
                  >
                    {error}
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <Input
                    id="email"
                    label="Email address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                  <Button type="submit" loading={loading} className="w-full justify-center py-3 text-base mt-2">
                    <Mail size={18} />
                    Send Reset Link
                  </Button>
                  <p className="text-center text-sm text-gray-500 pt-2">
                    <Link to="/login" className="text-emerald-600 font-semibold hover:underline inline-flex items-center gap-1">
                      <ArrowLeft size={14} /> Back to Sign In
                    </Link>
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
