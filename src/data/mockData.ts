import { Workout, NutritionPlan, TrainerProfile, User } from '../types';

export const trainerProfile: TrainerProfile = {
  name: 'Sophie Laurent',
  title: 'Certified Personal Trainer & Wellness Coach',
  location: 'London, UK',
  bio: 'Helping women feel strong, confident, and empowered through movement.',
  imageUrl:
  'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800&q=80'
};

export const currentUser: User = {
  id: 'u_123',
  name: 'Emma Thompson',
  email: 'emma@example.com',
  weight: 62,
  height: 165,
  goal: 'Tone & Strengthen',
  joinDate: '2025-11-01',
  subscription: {
    status: 'active',
    plan: 'monthly',
    renewsAt: '2026-05-15'
  },
  workoutsCompleted: 47,
  currentStreak: 12,
  avatarUrl:
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80'
};

export const mockExercises = [
{
  id: 'e_1',
  name: 'Goblet Squats',
  sets: 3,
  reps: '12-15',
  restTime: '60s',
  instructions:
  'Keep your chest up and core tight. Push your knees out as you descend.',
  thumbnailUrl:
  'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=80'
},
{
  id: 'e_2',
  name: 'Romanian Deadlifts',
  sets: 3,
  reps: '10-12',
  restTime: '60s',
  instructions:
  'Hinge at the hips, keeping your back straight and dumbbells close to your legs.',
  thumbnailUrl:
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80'
},
{
  id: 'e_3',
  name: 'Walking Lunges',
  sets: 3,
  reps: '10 per leg',
  restTime: '45s',
  instructions:
  'Take a big step forward, dropping your back knee straight down.',
  thumbnailUrl:
  'https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=600&q=80'
},
{
  id: 'e_4',
  name: 'Glute Bridges',
  sets: 4,
  reps: '15',
  restTime: '45s',
  instructions: 'Squeeze your glutes at the top and hold for 2 seconds.',
  thumbnailUrl:
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80'
}];


export const mockWorkouts: Workout[] = [
{
  id: 'w_1',
  title: 'Lower Body Burn',
  category: 'Lower Body',
  duration: 35,
  difficulty: 'Intermediate',
  imageUrl:
  'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
  exercises: mockExercises,
  isPremium: true
},
{
  id: 'w_2',
  title: 'Full Body Sculpt',
  category: 'Full Body',
  duration: 45,
  difficulty: 'Advanced',
  imageUrl:
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
  exercises: mockExercises.slice(0, 3),
  isPremium: true
},
{
  id: 'w_3',
  title: 'Core Power Flow',
  category: 'Core & Abs',
  duration: 25,
  difficulty: 'Intermediate',
  imageUrl:
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
  exercises: mockExercises.slice(1, 3),
  isPremium: false
},
{
  id: 'w_4',
  title: 'Morning Yoga Flow',
  category: 'Yoga & Stretch',
  duration: 30,
  difficulty: 'Beginner',
  imageUrl:
  'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
  exercises: mockExercises.slice(2, 4),
  isPremium: false
}];


export const mockNutritionPlan: NutritionPlan = {
  id: 'n_1',
  date: new Date().toISOString(),
  hydrationGoal: 2.5,
  meals: [
  {
    id: 'm_1',
    type: 'Breakfast',
    title: 'Overnight Oats with Berries',
    calories: 350,
    protein: 15,
    carbs: 45,
    fat: 12,
    prepTime: 5,
    trainerNote: 'Great for sustained morning energy!',
    imageUrl:
    'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=600&q=80'
  },
  {
    id: 'm_2',
    type: 'Lunch',
    title: 'Grilled Chicken Quinoa Bowl',
    calories: 450,
    protein: 35,
    carbs: 40,
    fat: 15,
    prepTime: 15,
    trainerNote: 'Perfect post-workout meal for recovery.',
    imageUrl:
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80'
  },
  {
    id: 'm_3',
    type: 'Dinner',
    title: 'Salmon with Sweet Potato',
    calories: 520,
    protein: 38,
    carbs: 35,
    fat: 22,
    prepTime: 25,
    trainerNote: 'Rich in Omega-3s for joint health.',
    imageUrl:
    'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80'
  },
  {
    id: 'm_4',
    type: 'Snack',
    title: 'Greek Yogurt & Walnuts',
    calories: 200,
    protein: 12,
    carbs: 10,
    fat: 14,
    prepTime: 2,
    trainerNote: 'Keeps you full between meals.',
    imageUrl:
    'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80'
  }]

};

export const mockUsers: User[] = [
currentUser,
{
  id: 'u_124',
  name: 'Sarah Jenkins',
  email: 'sarah.j@example.com',
  weight: 68,
  height: 170,
  goal: 'Weight Loss',
  joinDate: '2026-01-10',
  subscription: { status: 'active', plan: 'annual', renewsAt: '2027-01-10' },
  workoutsCompleted: 12,
  currentStreak: 3
},
{
  id: 'u_125',
  name: 'Chloe Davis',
  email: 'chloe.d@example.com',
  weight: 59,
  height: 162,
  goal: 'Maintain',
  joinDate: '2025-08-22',
  subscription: { status: 'expired', plan: 'monthly' },
  workoutsCompleted: 89,
  currentStreak: 0
}];