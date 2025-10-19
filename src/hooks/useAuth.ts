import { useState, useEffect } from 'react';

interface User {
  nombre: string;
  rut: string;
  email: string;
  tel: string;
  pass: string;
}

interface AuthHook {
  user: User | null;
  login: (email: string, password: string) => { success: boolean; message: string };
  register: (userData: Omit<User, 'id'>) => { success: boolean; message: string };
  logout: () => void;
  updateProfile: (data: Partial<User>) => { success: boolean; message: string };
}

export function useAuth(): AuthHook {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const session = localStorage.getItem('session');
    if (session) {
      const { email } = JSON.parse(session);
      const users = JSON.parse(localStorage.getItem('users') || '{}');
      if (users[email]) {
        setUser(users[email]);
      }
    }
  }, []);

  const validarEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validarTel = (tel: string) => /^\+?\d[\d\s-]{6,}$/.test(tel);
  const validarRut = (rut: string) => /^\d{7,8}[\dkK]$/.test(rut);

  const login = (email: string, password: string) => {
    if (!validarEmail(email)) {
      return { success: false, message: 'Correo inválido' };
    }

    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (!users[email] || users[email].pass !== password) {
      return { success: false, message: 'Credenciales incorrectas' };
    }

    setUser(users[email]);
    localStorage.setItem('session', JSON.stringify({ email }));
    return { success: true, message: 'Login exitoso' };
  };

  const register = (userData: Omit<User, 'id'>) => {
    if (!userData.nombre.trim()) {
      return { success: false, message: 'El nombre es obligatorio' };
    }
    if (!validarRut(userData.rut)) {
      return { success: false, message: 'RUT inválido. Debe ser solo números y dígito verificador, sin puntos ni guion.' };
    }
    if (!validarEmail(userData.email)) {
      return { success: false, message: 'Ingresa un correo válido' };
    }
    if (!validarTel(userData.tel)) {
      return { success: false, message: 'Ingresa un teléfono válido' };
    }
    if (userData.pass.length < 6) {
      return { success: false, message: 'La contraseña debe tener 6+ caracteres' };
    }

    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[userData.email]) {
      return { success: false, message: 'Ya existe una cuenta con este correo' };
    }

    users[userData.email] = userData;
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('session', JSON.stringify({ email: userData.email }));
    setUser(userData);

    return { success: true, message: 'Registro exitoso' };
  };

  const logout = () => {
    localStorage.removeItem('session');
    setUser(null);
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) {
      return { success: false, message: 'No hay sesión activa' };
    }

    if (data.nombre && !data.nombre.trim()) {
      return { success: false, message: 'El nombre es obligatorio' };
    }
    if (data.tel && !validarTel(data.tel)) {
      return { success: false, message: 'Teléfono inválido' };
    }

    const users = JSON.parse(localStorage.getItem('users') || '{}');
    const updatedUser = { ...user, ...data };
    users[user.email] = updatedUser;
    localStorage.setItem('users', JSON.stringify(users));
    setUser(updatedUser);

    return { success: true, message: 'Perfil actualizado' };
  };

  return { user, login, register, logout, updateProfile };
}