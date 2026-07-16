import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState('home'); // 'home' or 'lab'
  const [selectedProject, setSelectedProject] = useState(null);
  const [cursorType, setCursorType] = useState('default'); // 'default', 'hover', 'drag', 'pointer'

  // Read URL on mount to check if user wants to enter the Lab directly
  useEffect(() => {
    const handleUrlChange = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path === '/lab' || hash === '#lab') {
        setActiveTab('lab');
      } else {
        setActiveTab('home');
      }
    };

    handleUrlChange();
    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);
    
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, []);

  // Update URL depending on active tab changes
  const navigateTo = (tab) => {
    setActiveTab(tab);
    if (tab === 'lab') {
      window.history.pushState({}, '', '#lab');
    } else {
      window.history.pushState({}, '', '#');
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <AppContext.Provider value={{
      activeTab,
      navigateTo,
      selectedProject,
      setSelectedProject,
      cursorType,
      setCursorType
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
