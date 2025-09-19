export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      menu_items: {
        Row: {
          id: string
          name: string
          description: string | null
          price: number | null
          category: 'drinks' | 'food' | 'snacks'
          image_url: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          price?: number | null
          category: 'drinks' | 'food' | 'snacks'
          image_url?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          price?: number | null
          category?: 'drinks' | 'food' | 'snacks'
          image_url?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      menu_variants: {
        Row: {
          id: string
          menu_item_id: string
          name: string
          price: number
          description: string | null
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          menu_item_id: string
          name: string
          price: number
          description?: string | null
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          menu_item_id?: string
          name?: string
          price?: number
          description?: string | null
          is_active?: boolean
          created_at?: string
        }
      }
      tables: {
        Row: {
          id: string
          number: number
          capacity: number
          location: string | null
          description: string | null
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          number: number
          capacity?: number
          location?: string | null
          description?: string | null
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          number?: number
          capacity?: number
          location?: string | null
          description?: string | null
          is_active?: boolean
          created_at?: string
        }
      }
      orders: {
        Row: {
          id: string
          table_number: number
          status: 'draft' | 'confirmed' | 'cooking' | 'ready' | 'completed'
          subtotal: number
          tax_amount: number
          total_amount: number
          notes: string | null
          created_at: string
          confirmed_at: string | null
          completed_at: string | null
          created_by: string | null
        }
        Insert: {
          id?: string
          table_number: number
          status?: 'draft' | 'confirmed' | 'cooking' | 'ready' | 'completed'
          subtotal?: number
          tax_amount?: number
          total_amount?: number
          notes?: string | null
          created_at?: string
          confirmed_at?: string | null
          completed_at?: string | null
          created_by?: string | null
        }
        Update: {
          id?: string
          table_number?: number
          status?: 'draft' | 'confirmed' | 'cooking' | 'ready' | 'completed'
          subtotal?: number
          tax_amount?: number
          total_amount?: number
          notes?: string | null
          created_at?: string
          confirmed_at?: string | null
          completed_at?: string | null
          created_by?: string | null
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          menu_item_id: string | null
          variant_id: string | null
          name: string
          price: number
          quantity: number
          subtotal: number
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          order_id: string
          menu_item_id?: string | null
          variant_id?: string | null
          name: string
          price: number
          quantity?: number
          subtotal: number
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          menu_item_id?: string | null
          variant_id?: string | null
          name?: string
          price?: number
          quantity?: number
          subtotal?: number
          notes?: string | null
          created_at?: string
        }
      }
      staff: {
        Row: {
          id: string
          user_id: string | null
          name: string
          role: 'admin' | 'cashier' | 'waiter'
          phone: string | null
          email: string | null
          salary: number
          start_date: string
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          name: string
          role: 'admin' | 'cashier' | 'waiter'
          phone?: string | null
          email?: string | null
          salary?: number
          start_date?: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          name?: string
          role?: 'admin' | 'cashier' | 'waiter'
          phone?: string | null
          email?: string | null
          salary?: number
          start_date?: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      sales_reports: {
        Row: {
          id: string
          report_date: string
          total_orders: number
          total_revenue: number
          created_at: string
        }
        Insert: {
          id?: string
          report_date: string
          total_orders?: number
          total_revenue?: number
          created_at?: string
        }
        Update: {
          id?: string
          report_date?: string
          total_orders?: number
          total_revenue?: number
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}