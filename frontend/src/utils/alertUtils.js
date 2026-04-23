export const showAlert = (setAlert, message, type = 'info', duration = 5000) => {
    setAlert({ message, type, show: true });
    setTimeout(() => {
        setAlert({ message: '', type: 'info', show: false });
    }, duration);
};

export const getErrorMessage = (error) => {
    const status = error.response?.status || 'Unknown';
    const message = error.response?.data?.message || error.message || 'An error occurred';
    return `${message} (Status: ${status})`;
};
