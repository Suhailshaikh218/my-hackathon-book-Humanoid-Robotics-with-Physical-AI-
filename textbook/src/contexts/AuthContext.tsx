import { createContext, useContext, ReactNode } from 'react';
import { useAuth } from 'better-auth/react';

interface AuthContextType {
  session: any;
  signIn: () => void;
  signOut: () => void;
  isPending: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const { data: session, signIn, signOut, isPending } = useAuth();

  return (
    <AuthContext.Provider value={{ session, signIn, signOut, isPending }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};