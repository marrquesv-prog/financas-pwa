import type { Category } from "@/types/finance";
const now = new Date().toISOString();
const make = (type: "income" | "expense", names: string[], icon: string): Category[] => names.map((name) => ({ id: `${type}-${name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s/g, "-")}`, name, type, icon, createdAt: now }));
export const DEFAULT_CATEGORIES = [
  ...make("income", ["Trabalho", "Empresa", "Venda", "Pagamento recebido", "Reembolso", "Extra", "Outros"], "↗"),
  ...make("expense", ["Alimentação", "Casa", "Carro", "Combustível", "Contas", "Compras", "Lazer", "Saúde", "Educação", "Família", "Empresa", "Transporte", "Assinaturas", "Dívidas", "Outros"], "↙"),
];
export const PAYMENT_METHODS = ["Pix", "Dinheiro", "Débito", "Crédito", "Transferência", "Outro"];
