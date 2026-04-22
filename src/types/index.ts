export interface User {
  id: string;
  name: string;
  email: string;
  weight: number;
  height: number;
  goal: string;
  joinDate: string;
  subscription: SubscriptionStatus;
  workoutsCompleted: number;
  currentStreak: number;
  avatarUrl?: string;
  isAdmin?: boolean;
}

export interface SubscriptionStatus {
  status: 'active' | 'inactive' | 'expired';
  plan: 'monthly' | 'annual' | 'none';
  renewsAt?: string;
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  restTime: string;
  instructions: string;
  thumbnailUrl: string;
  videoUrl?: string;
}

export interface Workout {
  id: string;
  title: string;
  category: string;
  duration: number; // in minutes
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  imageUrl: string;
  exercises: Exercise[];
  isPremium: boolean;
}

export interface NutritionMeal {
  id: string;
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  title: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  prepTime: number;
  trainerNote: string;
  imageUrl: string;
}

export interface NutritionPlan {
  id: string;
  date: string;
  hydrationGoal: number; // in liters
  meals: NutritionMeal[];
}

export interface TrainerProfile {
  name: string;
  title: string;
  location: string;
  bio: string;
  imageUrl: string;
}