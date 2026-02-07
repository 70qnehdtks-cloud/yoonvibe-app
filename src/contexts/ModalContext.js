import React, { createContext, useState, useContext } from 'react';

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [alert, setAlert] = useState(null);
  const [modal, setModal] = useState(null);

  // 얼럿 표시
  const showAlert = (title, message, buttons = []) => {
    setAlert({
      title,
      message,
      buttons: buttons.length > 0 ? buttons : [{ text: '확인', onPress: () => hideAlert() }],
    });
  };

  // 얼럿 숨기기
  const hideAlert = () => {
    setAlert(null);
  };

  // 커스텀 모달 표시
  const showModal = (content, options = {}) => {
    setModal({
      content,
      ...options,
    });
  };

  // 모달 숨기기
  const hideModal = () => {
    setModal(null);
  };

  const value = {
    alert,
    showAlert,
    hideAlert,
    modal,
    showModal,
    hideModal,
  };

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within ModalProvider');
  }
  return context;
};
