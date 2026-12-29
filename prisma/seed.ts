import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const db=new PrismaClient();
async function main(){
 const email=process.env.ADMIN_EMAIL||'admin@emudec.local';
 await db.user.upsert({where:{email},update:{},create:{name:'Administrateur EMUDEC',email,passwordHash:await bcrypt.hash(process.env.ADMIN_PASSWORD||'EmudecTest2026!',12),role:'ADMIN'}});
 const count=await db.workshop.count();
 if(!count){
  await db.workshop.createMany({data:[
   {title:'Atelier de lecture – Yaoundé',slug:'atelier-lecture-yaounde',description:'Un moment de lecture, de découverte et de partage pour les enfants.',city:'Yaoundé',venue:'Centre partenaire – Yaoundé',startsAt:new Date('2027-01-17T09:00:00+01:00'),endsAt:new Date('2027-01-17T12:00:00+01:00'),capacity:30,status:'PUBLISHED'},
   {title:'Atelier de lecture – Douala',slug:'atelier-lecture-douala',description:'Développer le goût de lire et la confiance en soi.',city:'Douala',venue:'Espace partenaire – Douala',startsAt:new Date('2027-01-24T09:00:00+01:00'),endsAt:new Date('2027-01-24T12:00:00+01:00'),capacity:30,status:'PUBLISHED'}
  ]});
 }
 if(!(await db.product.count())) await db.product.createMany({data:[
  {title:'Le plaisir de lire',slug:'le-plaisir-de-lire',description:'Livre physique – sélection jeunesse.',type:'PHYSICAL',price:5000,stock:25},
  {title:'Guide de lecture PDF',slug:'guide-lecture-pdf',description:'Guide numérique téléchargeable après validation.',type:'PDF',price:2500,stock:999}
 ]});
}
main().finally(()=>db.$disconnect());
