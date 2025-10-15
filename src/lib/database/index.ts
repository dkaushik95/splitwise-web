import { Database, Tables, TablesInsert, TablesUpdate } from './types';

// Re-export the Database type for typing the Supabase client
export type { Database };

// Specific table types
export type Receipt = Tables<'receipts'>;
export type ReceiptInsert = TablesInsert<'receipts'>;
export type ReceiptUpdate = TablesUpdate<'receipts'>;

export type Participant = Tables<'participants'>;
export type ParticipantInsert = TablesInsert<'participants'>;
export type ParticipantUpdate = TablesUpdate<'participants'>;

export type ReceiptItem = Tables<'receipt_items'>;
export type ReceiptItemInsert = TablesInsert<'receipt_items'>;
export type ReceiptItemUpdate = TablesUpdate<'receipt_items'>;

export type Assignment = Tables<'assignments'>;
export type AssignmentInsert = TablesInsert<'assignments'>;
export type AssignmentUpdate = TablesUpdate<'assignments'>;

export type ReceiptMeta = Tables<'receipt_meta'>;
export type ReceiptMetaInsert = TablesInsert<'receipt_meta'>;
export type ReceiptMetaUpdate = TablesUpdate<'receipt_meta'>;

export type Profile = Tables<'profiles'>;
export type ProfileInsert = TablesInsert<'profiles'>;
export type ProfileUpdate = TablesUpdate<'profiles'>;
