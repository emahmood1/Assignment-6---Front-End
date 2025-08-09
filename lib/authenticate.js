import jwtDecode from 'jwt-decode';

const TOKEN_KEY = 'token';

export function setToken(token){ localStorage.setItem(TOKEN_KEY, token); }
export function getToken(){ return localStorage.getItem(TOKEN_KEY); }
export function removeToken(){ localStorage.removeItem(TOKEN_KEY); }

export function readToken(){
  try { const t = getToken(); return t ? jwtDecode(t) : null; } 
  catch { return null; }
}

export function isAuthenticated(){
  const t = getToken(); if(!t) return false;
  try { const { exp } = jwtDecode(t); return !exp || Date.now() < exp * 1000; } 
  catch { return false; }
}

export async function authenticateUser(user, password){
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userName: user, password })
  });
  if(res.status === 200){
    const data = await res.json();
    setToken(data.token);
    return true;
  }
  const err = await res.json().catch(()=>({}));
  throw (err.message || 'Login failed');
}

export async function registerUser(user, password, password2){
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userName: user, password, password2 })
  });
  if(res.status === 200) return true;
  const err = await res.json().catch(()=>({}));
  throw (err.message || 'Registration failed');
}
