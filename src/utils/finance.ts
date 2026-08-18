import type { Transaction } from "@/types/finance";
export const currency=(value:number)=>new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(value);
export const displayDate=(value:string)=>value.split("-").reverse().join("/");
export const summarize=(items:Transaction[])=>{const income=items.filter(x=>x.type==="income").reduce((s,x)=>s+x.amount,0);const expense=items.filter(x=>x.type==="expense").reduce((s,x)=>s+x.amount,0);return{income,expense,balance:income-expense}};
export const uid=()=>crypto.randomUUID();
