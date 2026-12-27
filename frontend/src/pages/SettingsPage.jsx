import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Building2, Clock, Save, Mail, Lock, ShieldCheck } from 'lucide-react';
import api from '../utils/api';
import { updateProfile } from '../redux/slices/authSlice';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const SettingsPage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);

  const [settings, setSettings] = useState({
    hospitalName: '', address: '', phone: '', email: '',
    workingHours: { start: '', end: '' }, currency: 'USD',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const [accountEmail, setAccountEmail] = useState(user?.email || '');
  const [savingEmail, setSavingEmail] = useState(false);
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [savingPw, setSavingPw] = useState(false);

  useEffect(() => {
    if (user?.email) setAccountEmail(user.email);
  }, [user?.email]);

  useEffect(() => {
    api.get('/settings')
      .then((r) => setSettings(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const { data } = await api.put('/settings', settings);
      setSettings(data);
      setFeedback({ type: 'success', text: 'Hospital settings updated successfully' });
    } catch (err) {
      setFeedback({ type: 'error', text: err.response?.data?.message || 'Failed to update settings' });
    } finally {
      setSaving(false);
    }
  };

  const handleEmailUpdate = async (e) => {
    e.preventDefault();
    if (!accountEmail.trim()) return;
    setSavingEmail(true);
    setFeedback(null);
    const result = await dispatch(updateProfile({ email: accountEmail.trim().toLowerCase() }));
    if (updateProfile.fulfilled.match(result)) {
      setFeedback({ type: 'success', text: 'Account email updated successfully' });
    } else {
      setFeedback({ type: 'error', text: result.payload || 'Failed to update email' });
    }
    setSavingEmail(false);
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setFeedback(null);
    if (pwForm.newPassword.length < 6) {
      setFeedback({ type: 'error', text: 'New password must be at least 6 characters' });
      return;
    }
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setFeedback({ type: 'error', text: 'New passwords do not match' });
      return;
    }
    setSavingPw(true);
    const result = await dispatch(updateProfile({
      currentPassword: pwForm.currentPassword,
      password: pwForm.newPassword,
    }));
    if (updateProfile.fulfilled.match(result)) {
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setFeedback({ type: 'success', text: 'Password updated successfully' });
    } else {
      setFeedback({ type: 'error', text: result.payload || 'Failed to update password' });
    }
    setSavingPw(false);
  };

  if (loading) return <div className="text-center py-16 text-gray-400">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="page-header">
        <h2 className="page-title">Hospital Settings</h2>
        <p className="page-subtitle">Manage global configuration and account security</p>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-xl border text-sm font-medium ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
              : 'bg-red-50 border-red-200 text-red-600'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <motion.form initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSubmit} className="space-y-6">
        {/* General Info */}
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
            <Building2 size={18} className="text-emerald-500" />
            <h3 className="text-base font-semibold text-gray-900">General Information</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input id="s-name" label="Hospital Name" value={settings.hospitalName} onChange={(e) => setSettings({ ...settings, hospitalName: e.target.value })} className="col-span-2" />
            <Input id="s-phone" label="Phone Number" value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} />
            <Input id="s-email" label="Contact Email" type="email" value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} />
            <Input id="s-address" label="Address" value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })} className="col-span-2" />
          </div>
        </div>

        {/* Operational */}
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
            <Clock size={18} className="text-blue-500" />
            <h3 className="text-base font-semibold text-gray-900">Operational Hours &amp; Finance</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <Input id="s-start" label="Opening Time" type="time" value={settings.workingHours?.start} onChange={(e) => setSettings({ ...settings, workingHours: { ...settings.workingHours, start: e.target.value } })} />
            <Input id="s-end" label="Closing Time" type="time" value={settings.workingHours?.end} onChange={(e) => setSettings({ ...settings, workingHours: { ...settings.workingHours, end: e.target.value } })} />
            <Input id="s-cur" label="Currency" value={settings.currency} onChange={(e) => setSettings({ ...settings, currency: e.target.value })} placeholder="USD, EUR..." />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button type="submit" loading={saving} size="lg"><Save size={18} /> Save Settings</Button>
        </div>
      </motion.form>

      {/* Account Email */}
      <form onSubmit={handleEmailUpdate} className="card p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
          <Mail size={18} className="text-emerald-600" />
          <h3 className="text-base font-semibold text-gray-900">Account Email</h3>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 sm:items-end">
          <div className="flex-1">
            <Input
              id="account-email"
              label="Admin Login Email"
              type="email"
              value={accountEmail}
              onChange={(e) => setAccountEmail(e.target.value)}
              placeholder="admin@example.com"
              required
            />
          </div>
          <Button type="submit" loading={savingEmail}><Save size={16} /> Update Email</Button>
        </div>
      </form>

      {/* Change Password */}
      <form onSubmit={handlePasswordUpdate} className="card p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
          <Lock size={18} className="text-emerald-600" />
          <h3 className="text-base font-semibold text-gray-900">Change Password</h3>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <Input
            id="cur-pw"
            label="Current Password"
            type="password"
            value={pwForm.currentPassword}
            onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
            placeholder="••••••••"
            required
          />
          <Input
            id="new-pw"
            label="New Password"
            type="password"
            value={pwForm.newPassword}
            onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
            placeholder="Minimum 6 characters"
            required
          />
          <Input
            id="confirm-pw"
            label="Confirm New Password"
            type="password"
            value={pwForm.confirmPassword}
            onChange={(e) => setPwForm({ ...pwForm, confirmPassword: e.target.value })}
            placeholder="Re-enter new password"
            required
          />
        </div>
        <div className="flex justify-end">
          <Button type="submit" loading={savingPw}><ShieldCheck size={16} /> Update Password</Button>
        </div>
      </form>
    </div>
  );
};

export default SettingsPage;
