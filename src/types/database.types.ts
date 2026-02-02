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
      profiles: {
        Row: {
          id: string;
          email: string;
          role: 'client' | 'admin';
          full_name: string | null;
          brokerage_name: string | null;
          brokerage_logo_path: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          role?: 'client' | 'admin';
          full_name?: string | null;
          brokerage_name?: string | null;
          brokerage_logo_path?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          role?: 'client' | 'admin';
          full_name?: string | null;
          brokerage_name?: string | null;
          brokerage_logo_path?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      listings: {
        Row: {
          id: string;
          user_id: string;
          address: string;
          listing_url: string | null;
          budget: string | null;
          target_cities: string | null;
          description: string | null;
          photo_paths: string[] | null;
          status: 'new_request' | 'processing' | 'live' | 'report_ready' | 'completed';
          fb_ad_preview_url: string | null;
          report_pdf_path: string | null;
          stat_impressions: number;
          stat_clicks: number;
          stat_spend: number;
          stat_ctr: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          address: string;
          listing_url?: string | null;
          budget?: string | null;
          target_cities?: string | null;
          description?: string | null;
          photo_paths?: string[] | null;
          status?: 'new_request' | 'processing' | 'live' | 'report_ready' | 'completed';
          fb_ad_preview_url?: string | null;
          report_pdf_path?: string | null;
          stat_impressions?: number;
          stat_clicks?: number;
          stat_spend?: number;
          stat_ctr?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          address?: string;
          listing_url?: string | null;
          budget?: string | null;
          target_cities?: string | null;
          description?: string | null;
          photo_paths?: string[] | null;
          status?: 'new_request' | 'processing' | 'live' | 'report_ready' | 'completed';
          fb_ad_preview_url?: string | null;
          report_pdf_path?: string | null;
          stat_impressions?: number;
          stat_clicks?: number;
          stat_spend?: number;
          stat_ctr?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Enums: {
      listing_status: 'new_request' | 'processing' | 'live' | 'report_ready' | 'completed';
    };
  };
}
