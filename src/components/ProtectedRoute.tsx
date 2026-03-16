import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

/**
 * ProtectedRoute - Wraps routes that require authentication.
 * Redirects to /login if the user is not authenticated.
 */
export function ProtectedRoute() {
  const { user, loading } = useAuth()

  // Show a loading spinner while we check for an existing session
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  // If not authenticated, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Render the nested route content
  return <Outlet />
}

/**
 * PublicRoute - Wraps routes that should not be accessible when logged in.
 * Redirects to /dashboard if the user is already authenticated.
 */
export function PublicRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}
