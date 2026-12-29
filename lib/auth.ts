import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import { db } from '@/lib/db';
const key = new TextEncoder().encode(process.env.AUTH_SECRET || 'dev-only-change-this-secret-32chars');
const cookieName = 'emudec_session';
export async function createSession(userId:string) {
 const token = await new SignJWT({sub:userId}).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('7d').sign(key);
 (await cookies()).set(cookieName, token, {httpOnly:true, sameSite:'lax', secure:process.env.NODE_ENV==='production', path:'/', maxAge:60*60*24*7});
}
export async function currentUser() {
 const token=(await cookies()).get(cookieName)?.value; if(!token) return null;
 try { const {payload}=await jwtVerify(token,key); if(!payload.sub) return null; return await db.user.findUnique({where:{id:String(payload.sub)},select:{id:true,name:true,email:true,role:true}}); } catch { return null; }
}
export async function requireAdmin(){ const user=await currentUser(); if(!user || user.role!=='ADMIN') return null; return user; }
export async function clearSession(){(await cookies()).delete(cookieName);}
