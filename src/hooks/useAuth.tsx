// Stub replacement for removed authentication functionality

export type UserRole = 'admin' | 'manager' | 'user';
export type UserCredits = { 
  id: string; 
  user_id: string; 
  credits: number; 
  created_at: string; 
  updated_at: string; 
};
export type ProfileUnlock = { 
  id: string; 
  user_id: string; 
  candidate_id: string; 
  credits_spent: number; 
  unlocked_at: string; 
};

// Mock hooks that return default values since auth is removed
export function useUserRole() {
  return { 
    data: 'admin' as UserRole, 
    isLoading: false 
  };
}

export function useUserCredits() {
  return { 
    data: { 
      id: '1', 
      user_id: '1', 
      credits: 1000, 
      created_at: new Date().toISOString(), 
      updated_at: new Date().toISOString() 
    } as UserCredits, 
    isLoading: false 
  };
}

export function useProfileUnlocks() {
  return { 
    data: [] as ProfileUnlock[], 
    isLoading: false 
  };
}

export function useUnlockProfile() {
  return {
    mutateAsync: async (data: { candidateId: string; creditsRequired?: number }) => Promise.resolve(true),
    isPending: false
  };
}