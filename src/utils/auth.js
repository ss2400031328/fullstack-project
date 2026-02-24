export const roles = ['Admin', 'Teacher', 'Student', 'Administrator']

export const getRole = () => localStorage.getItem('role')
export const setRole = (role) => localStorage.setItem('role', role)
export const clearRole = () => localStorage.removeItem('role')

export const isAuthenticated = () => !!getRole()
