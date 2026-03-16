import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, User, Lock, Check } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function SettingsPage() {
  const { profile, user, updateProfile } = useAuth()
  const [displayName, setDisplayName] = useState(profile?.display_name ?? '')
  const [profileSaved, setProfileSaved] = useState(false)
  const [profileLoading, setProfileLoading] = useState(false)
  const [profileError, setProfileError] = useState<string | null>(null)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [passwordSaved, setPasswordSaved] = useState(false)

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setProfileLoading(true)
    setProfileError(null)
    setProfileSaved(false)
    const { error } = await updateProfile({ display_name: displayName })
    if (error) setProfileError(error.message)
    else setProfileSaved(true)
    setProfileLoading(false)
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordLoading(true)
    setPasswordError(null)
    setPasswordSaved(false)

    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters.')
      setPasswordLoading(false)
      return
    }

    // Supabase re-auth: sign in with current password first
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: user?.email ?? '',
      password: currentPassword,
    })

    if (signInError) {
      setPasswordError('Current password is incorrect.')
      setPasswordLoading(false)
      return
    }

    const { error } = await supabase.auth.updateUser({ password: newPassword })
    if (error) setPasswordError(error.message)
    else {
      setPasswordSaved(true)
      setCurrentPassword('')
      setNewPassword('')
    }
    setPasswordLoading(false)
  }

  return (
    <div className="p-6 space-y-6 min-h-full bg-slate-950">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 text-sm mt-1">Manage your account preferences.</p>
      </div>

      {/* Profile Settings */}
      <Card className="border-slate-800 bg-slate-900">
        <CardHeader>
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-violet-400" />
            <CardTitle className="text-white text-base">Profile</CardTitle>
          </div>
          <CardDescription className="text-slate-400">Update your display name and account info.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-md">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Email</label>
              <Input
                value={user?.email ?? ''}
                disabled
                className="bg-slate-700/30 border-slate-700 text-slate-400 cursor-not-allowed"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Display Name</label>
              <Input
                id="display-name"
                value={displayName}
                onChange={e => setDisplayName(e.target.value)}
                placeholder="Your name"
                className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400"
              />
            </div>
            {profileError && (
              <p className="text-red-400 text-sm">{profileError}</p>
            )}
            {profileSaved && (
              <p className="text-emerald-400 text-sm flex items-center gap-1"><Check className="h-4 w-4" /> Profile saved!</p>
            )}
            <Button
              id="save-profile"
              type="submit"
              disabled={profileLoading}
              className="bg-violet-600 hover:bg-violet-700 text-white"
            >
              {profileLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : 'Save Changes'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Password Settings */}
      <Card className="border-slate-800 bg-slate-900">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-violet-400" />
            <CardTitle className="text-white text-base">Change Password</CardTitle>
          </div>
          <CardDescription className="text-slate-400">Update your account password.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Current Password</label>
              <Input
                id="current-password"
                type="password"
                value={currentPassword}
                onChange={e => setCurrentPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">New Password</label>
              <Input
                id="new-password"
                type="password"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                placeholder="Min. 6 characters"
                required
                className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400"
              />
            </div>
            {passwordError && (
              <p className="text-red-400 text-sm">{passwordError}</p>
            )}
            {passwordSaved && (
              <p className="text-emerald-400 text-sm flex items-center gap-1"><Check className="h-4 w-4" /> Password updated!</p>
            )}
            <Button
              id="change-password"
              type="submit"
              disabled={passwordLoading}
              className="bg-violet-600 hover:bg-violet-700 text-white"
            >
              {passwordLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Updating...</> : 'Update Password'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
