import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { MobileLayout } from './components/MobileLayout';
import { AdminSidebar } from './components/AdminSidebar';
// Client Pages
import { SplashScreen } from './pages/SplashScreen';
import { OnboardingScreen } from './pages/OnboardingScreen';
import { LoginScreen } from './pages/LoginScreen';
import { SignupScreen } from './pages/SignupScreen';
import { SubscriptionScreen } from './pages/SubscriptionScreen';
import { HomeScreen } from './pages/HomeScreen';
import { WorkoutsScreen } from './pages/WorkoutsScreen';
import { WorkoutDetailScreen } from './pages/WorkoutDetailScreen';
import { ExerciseVideoScreen } from './pages/ExerciseVideoScreen';
import { NutritionScreen } from './pages/NutritionScreen';
import { ProfileScreen } from './pages/ProfileScreen';
import { SettingsScreen } from './pages/SettingsScreen';
// Admin Pages
import { AdminDashboardScreen } from './pages/admin/AdminDashboardScreen';
import { AdminWorkoutsScreen } from './pages/admin/AdminWorkoutsScreen';
import { AdminUsersScreen } from './pages/admin/AdminUsersScreen';
function AppRoutes() {
  const { isAdminMode } = useApp();
  if (isAdminMode) {
    return (
      <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
        <AdminSidebar />
        <div className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/admin" element={<AdminDashboardScreen />} />
            <Route path="/admin/workouts" element={<AdminWorkoutsScreen />} />
            <Route path="/admin/users" element={<AdminUsersScreen />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </div>
      </div>);

  }
  return (
    <MobileLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/splash" replace />} />
        <Route path="/splash" element={<SplashScreen />} />
        <Route path="/onboarding" element={<OnboardingScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/signup" element={<SignupScreen />} />
        <Route path="/forgot-password" element={<LoginScreen />} />{' '}
        {/* Reuse login UI for demo */}
        <Route path="/subscribe" element={<SubscriptionScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/workouts" element={<WorkoutsScreen />} />
        <Route path="/workouts/:id" element={<WorkoutDetailScreen />} />
        <Route path="/exercise/:id" element={<ExerciseVideoScreen />} />
        <Route path="/nutrition" element={<NutritionScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </MobileLayout>);

}
export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>);

}