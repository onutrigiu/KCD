export enum Category {
  ALIMENTACAO = "Alimentação",
  TRANSPORTE = "Transporte",
  MANUTENCAO = "Manutenção",
  REPARO = "Reparo",
  ESCRITORIO = "Material de Escritório",
  SAUDE = "Saúde",
  LAZER = "Lazer",
  OUTROS = "Outros"
}

export interface ReceiptItem {
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  category: Category;
}

export interface ReceiptData {
  storeName: string;
  date: string;
  totalAmount: number;
  items: ReceiptItem[];
  summaryText: string; // The "notepad" version
}

export interface ProcessingState {
  isLoading: boolean;
  error: string | null;
  data: ReceiptData | null;
}