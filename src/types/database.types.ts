export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      contact_inquiries: {
        Row: {
          id: string;
          inquiry_type:
            | 'general'
            | 'investor'
            | 'dealer'
            | 'bulk_feed'
            | 'molasafe_formulation';
          full_name: string;
          organization: string | null;
          email: string;
          phone: string;
          message: string;
          source_page: string;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          inquiry_type:
            | 'general'
            | 'investor'
            | 'dealer'
            | 'bulk_feed'
            | 'molasafe_formulation';
          full_name: string;
          organization?: string | null;
          email: string;
          phone: string;
          message: string;
          source_page?: string;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          inquiry_type?:
            | 'general'
            | 'investor'
            | 'dealer'
            | 'bulk_feed'
            | 'molasafe_formulation';
          full_name?: string;
          organization?: string | null;
          email?: string;
          phone?: string;
          message?: string;
          source_page?: string;
          status?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      quote_requests: {
        Row: {
          id: string;
          product_slug: string | null;
          product_name: string | null;
          by_product: string | null;
          quantity_kg: number | null;
          estimated_output_kg: number | null;
          estimated_value_min_inr: number | null;
          estimated_value_max_inr: number | null;
          full_name: string;
          company_name: string | null;
          email: string;
          phone: string;
          notes: string | null;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_slug?: string | null;
          product_name?: string | null;
          by_product?: string | null;
          quantity_kg?: number | null;
          estimated_output_kg?: number | null;
          estimated_value_min_inr?: number | null;
          estimated_value_max_inr?: number | null;
          full_name: string;
          company_name?: string | null;
          email: string;
          phone: string;
          notes?: string | null;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_slug?: string | null;
          product_name?: string | null;
          by_product?: string | null;
          quantity_kg?: number | null;
          estimated_output_kg?: number | null;
          estimated_value_min_inr?: number | null;
          estimated_value_max_inr?: number | null;
          full_name?: string;
          company_name?: string | null;
          email?: string;
          phone?: string;
          notes?: string | null;
          status?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      investor_inquiries: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          phone: string;
          organization: string | null;
          investor_type: string | null;
          focus_area: string | null;
          message: string | null;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          email: string;
          phone: string;
          organization?: string | null;
          investor_type?: string | null;
          focus_area?: string | null;
          message?: string | null;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          email?: string;
          phone?: string;
          organization?: string | null;
          investor_type?: string | null;
          focus_area?: string | null;
          message?: string | null;
          status?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      dealer_applications: {
        Row: {
          id: string;
          full_name: string;
          business_name: string | null;
          district: string;
          state: string | null;
          phone: string;
          email: string | null;
          expected_monthly_volume: string | null;
          notes: string | null;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          business_name?: string | null;
          district: string;
          state?: string | null;
          phone: string;
          email?: string | null;
          expected_monthly_volume?: string | null;
          notes?: string | null;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          business_name?: string | null;
          district?: string;
          state?: string | null;
          phone?: string;
          email?: string | null;
          expected_monthly_volume?: string | null;
          notes?: string | null;
          status?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      newsletter_subscribers: {
        Row: {
          id: string;
          email: string;
          subscribed_at: string;
          source_page: string;
        };
        Insert: {
          id?: string;
          email: string;
          subscribed_at?: string;
          source_page?: string;
        };
        Update: {
          id?: string;
          email?: string;
          subscribed_at?: string;
          source_page?: string;
        };
        Relationships: [];
      };
      calculator_submissions: {
        Row: {
          id: string;
          by_product: string;
          quantity_kg: number;
          estimated_output_kg: number;
          estimated_value_min_inr: number;
          estimated_value_max_inr: number;
          waste_diverted_kg: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          by_product: string;
          quantity_kg: number;
          estimated_output_kg: number;
          estimated_value_min_inr: number;
          estimated_value_max_inr: number;
          waste_diverted_kg: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          by_product?: string;
          quantity_kg?: number;
          estimated_output_kg?: number;
          estimated_value_min_inr?: number;
          estimated_value_max_inr?: number;
          waste_diverted_kg?: number;
          created_at?: string;
        };
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          slug: string;
          category: 'industrial' | 'consumer';
          name: string;
          short_description: string;
          use_case: string;
          image_url: string;
          target_buyer: string;
          sort_order: number;
          is_featured: boolean;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          category: 'industrial' | 'consumer';
          name: string;
          short_description: string;
          use_case: string;
          image_url: string;
          target_buyer: string;
          sort_order?: number;
          is_featured?: boolean;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          category?: 'industrial' | 'consumer';
          name?: string;
          short_description?: string;
          use_case?: string;
          image_url?: string;
          target_buyer?: string;
          sort_order?: number;
          is_featured?: boolean;
          is_active?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      videos: {
        Row: {
          id: string;
          title: string;
          category: 'molasafe' | 'factory' | 'farmer_stories';
          duration_label: string;
          thumbnail_url: string;
          video_url: string | null;
          summary: string;
          is_featured: boolean;
          sort_order: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          category: 'molasafe' | 'factory' | 'farmer_stories';
          duration_label: string;
          thumbnail_url: string;
          video_url?: string | null;
          summary: string;
          is_featured?: boolean;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          category?: 'molasafe' | 'factory' | 'farmer_stories';
          duration_label?: string;
          thumbnail_url?: string;
          video_url?: string | null;
          summary?: string;
          is_featured?: boolean;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      faqs: {
        Row: {
          id: string;
          question: string;
          answer: string;
          category: string;
          sort_order: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          question: string;
          answer: string;
          category: string;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          question?: string;
          answer?: string;
          category?: string;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
