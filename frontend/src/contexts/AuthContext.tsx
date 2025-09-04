import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User as FirebaseUser,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';
import { User, AuthState, LoginCredentials, SignupCredentials } from '../types';
import toast from 'react-hot-toast';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (credentials: SignupCredentials) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data() as any;
            const userData: User = {
              id: data.id,
              email: data.email,
              name: data.name,
              role: data.role,
              createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : data.createdAt,
              lastLogin: data.lastLogin?.toDate ? data.lastLogin.toDate() : data.lastLogin,
            };
            setState({
              user: userData,
              loading: false,
              error: null,
            });
          } else {
            // Create user document if it doesn't exist
            const newUser: User = {
              id: firebaseUser.uid,
              email: firebaseUser.email!,
              name: firebaseUser.displayName || 'Unknown User',
              role: 'student',
              createdAt: new Date(),
            };
            await setDoc(doc(db, 'users', firebaseUser.uid), newUser);
            setState({
              user: newUser,
              loading: false,
              error: null,
            });
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
          setState({
            user: null,
            loading: false,
            error: 'Failed to fetch user data',
          });
        }
      } else {
        setState({
          user: null,
          loading: false,
          error: null,
        });
      }
    });

    return unsubscribe;
  }, []);

  const login = async (credentials: LoginCredentials) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      await signInWithEmailAndPassword(auth, credentials.email, credentials.password);
      toast.success('Login successful!');
    } catch (error: any) {
      const errorMessage = error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password'
        ? 'Invalid email or password'
        : 'Login failed. Please try again.';
      setState(prev => ({ ...prev, error: errorMessage }));
      toast.error(errorMessage);
      throw error;
    } finally {
      setState(prev => ({ ...prev, loading: false }));
    }
  };

  const signup = async (credentials: SignupCredentials) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const { user } = await createUserWithEmailAndPassword(auth, credentials.email, credentials.password);
      
      const newUser: User = {
        id: user.uid,
        email: credentials.email,
        name: credentials.name,
        role: credentials.role,
        createdAt: new Date(),
      };
      
      await setDoc(doc(db, 'users', user.uid), newUser);
      toast.success('Account created successfully!');
    } catch (error: any) {
      const errorMessage = error.code === 'auth/email-already-in-use'
        ? 'Email already in use'
        : 'Signup failed. Please try again.';
      setState(prev => ({ ...prev, error: errorMessage }));
      toast.error(errorMessage);
      throw error;
    } finally {
      setState(prev => ({ ...prev, loading: false }));
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully!');
    } catch (error) {
      toast.error('Logout failed. Please try again.');
      throw error;
    }
  };

  const value: AuthContextType = {
    ...state,
    login,
    signup,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
