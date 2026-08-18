import type { Recurrence } from "@/types/finance";
export const isoDate=(date:Date)=>date.toLocaleDateString("sv-SE");
export const today=()=>isoDate(new Date());
export const monthKey=(date=new Date())=>isoDate(date).slice(0,7);
export function addRecurrence(dateValue:string,recurrence:Recurrence):string{if(recurrence==="once")return dateValue;const[year,month,day]=dateValue.split("-").map(Number);if(recurrence==="weekly"){const d=new Date(year,month-1,day);d.setDate(d.getDate()+7);return isoDate(d)}if(recurrence==="yearly"){const targetYear=year+1;const lastDay=new Date(targetYear,month,0).getDate();return `${targetYear}-${String(month).padStart(2,"0")}-${String(Math.min(day,lastDay)).padStart(2,"0")}`}const targetMonthIndex=month;const targetYear=year+Math.floor(targetMonthIndex/12);const targetMonthZero=targetMonthIndex%12;const lastDay=new Date(targetYear,targetMonthZero+1,0).getDate();return `${targetYear}-${String(targetMonthZero+1).padStart(2,"0")}-${String(Math.min(day,lastDay)).padStart(2,"0")}`}
export function previousMonth(value:string):string{const[year,month]=value.split("-").map(Number);const d=new Date(year,month-2,1);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`}
export function startOfLast7Days():string{const d=new Date();d.setDate(d.getDate()-6);return isoDate(d)}
