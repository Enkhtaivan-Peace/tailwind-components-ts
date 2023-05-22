import React, { createContext, useState, useContext, useCallback,  FC } from "react";
import { IDummyContext } from "./_interface";
const DummyContext = createContext<Partial<IDummyContext>>({});

const DummyProvider: FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isActive, setIsActive] = useState<boolean>(false);

  const updateIsActive = useCallback(() =>{
    setIsActive( prev => !prev )
  },[])
  return (
    <DummyContext.Provider
      value={{
        isActive,
        updateIsActive
      }}
    >
      {children}
    </DummyContext.Provider>
  );
};

const useDummyContext = () => useContext(DummyContext);

export { DummyContext, DummyProvider, useDummyContext };
