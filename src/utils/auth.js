// Vulnerability 4: Storing sensitive tokens in localStorage
export const saveToken = (token) => {
  localStorage.setItem('authToken', token);
  localStorage.setItem('apiKey', 'api_key_1234567890');
};

export const getToken = () => {
  return localStorage.getItem('authToken');
};

// Vulnerability 5: Prototype pollution
export const merge = (target, source) => {
  for (let key in source) {
    target[key] = source[key];
  }
  return target;
};
