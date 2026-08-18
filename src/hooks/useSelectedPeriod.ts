import{useState}from"react";import{monthKey}from"@/utils/dates";export function useSelectedPeriod(){const[selectedMonth,setSelectedMonth]=useState(monthKey());return{selectedMonth,setSelectedMonth}}
