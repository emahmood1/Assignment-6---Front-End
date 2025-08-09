import { getToken } from './authenticate';

function authHeader(){
  const t = getToken();
  return t ? { Authorization: `JWT ${t}` } : {};
}
async function handle(res){ if(res.status===200) return res.json(); return []; }

export async function addToFavourites(id){
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`, { method:'PUT', headers:{ ...authHeader() } });
  return handle(res);
}
export async function removeFromFavourites(id){
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`, { method:'DELETE', headers:{ ...authHeader() } });
  return handle(res);
}
export async function getFavourites(){
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites`, { headers:{ ...authHeader() } });
  return handle(res);
}
export async function addToHistory(q){
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/history/${encodeURIComponent(q)}`, { method:'PUT', headers:{ ...authHeader() } });
  return handle(res);
}
export async function removeFromHistory(q){
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/history/${encodeURIComponent(q)}`, { method:'DELETE', headers:{ ...authHeader() } });
  return handle(res);
}
export async function getHistory(){
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/history`, { headers:{ ...authHeader() } });
  return handle(res);
}
