export type TransactionType = "income" | "expense";
export type Recurrence = "once" | "weekly" | "monthly" | "yearly";
export type DebtStatus = "pending" | "paid" | "overdue" | "partial";
export interface Transaction { id:string;type:TransactionType;amount:number;description:string;categoryId:string;paymentMethod:string;date:string;time:string;notes:string;createdAt:string;updatedAt:string;debtId?:string;debtInstallmentNumber?:number;recurringItemId?:string }
export interface Category { id:string;name:string;type:TransactionType;icon:string;createdAt:string }
export interface Debt { id:string;name:string;description:string;totalAmount:number;installmentAmount:number;installments:number;paidInstallments:number;dueDate:string;recurrence:Recurrence;categoryId:string;status:DebtStatus;notes:string;createdAt:string;updatedAt:string }
export interface RecurringItem { id:string;name:string;type:TransactionType;amount:number;recurrence:Recurrence;nextDueDate:string;categoryId:string;paymentMethod?:string;notes?:string;active:boolean;createdAt:string;updatedAt?:string }
export interface Setting { id:string;key:string;value:string }
export interface BackupData { version:1;exportedAt:string;transactions:Transaction[];categories:Category[];debts:Debt[];recurringItems:RecurringItem[];settings:Setting[] }
