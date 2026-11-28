const RESET_FLAG = 'resetPasswordAllowed';

export const setResetPasswordAllowed = (value: boolean): void => {
  if (value) {
    localStorage.setItem(RESET_FLAG, 'true');
  } else {
    localStorage.removeItem(RESET_FLAG);
  }
};

export const isResetPasswordAllowed = (): boolean => localStorage.getItem(RESET_FLAG) === 'true';
