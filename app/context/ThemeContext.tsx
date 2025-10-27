<<<<<<< HEAD
// app/context/ThemeContext.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';

interface ThemeContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

// Cria o contexto
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Provedor de tema definido como constante para exportar nomeado
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [darkMode, setDarkMode] = useState(false);

  // Carrega o tema salvo
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const stored = await AsyncStorage.getItem('darkMode');
        if (stored !== null) setDarkMode(stored === 'true');
      } catch (e) {
        console.error('Erro ao carregar tema:', e);
      }
    };
    loadTheme();
  }, []);

  // Persiste o tema ao mudar
  useEffect(() => {
    AsyncStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Também exporta como default para suportar importação sem chaves
export default ThemeProvider;

// Hook de acesso
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de ThemeProvider');
  }
  return context;
};
=======
// app/context/ThemeContext.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';

interface ThemeContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

// Cria o contexto
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Provedor de tema definido como constante para exportar nomeado
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [darkMode, setDarkMode] = useState(false);

  // Carrega o tema salvo
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const stored = await AsyncStorage.getItem('darkMode');
        if (stored !== null) setDarkMode(stored === 'true');
      } catch (e) {
        console.error('Erro ao carregar tema:', e);
      }
    };
    loadTheme();
  }, []);

  // Persiste o tema ao mudar
  useEffect(() => {
    AsyncStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Também exporta como default para suportar importação sem chaves
export default ThemeProvider;

// Hook de acesso
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de ThemeProvider');
  }
  return context;
};
>>>>>>> Home
