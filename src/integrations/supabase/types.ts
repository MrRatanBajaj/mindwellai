export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.12"
  }
  public: {
    Tables: {
      agent_runs: {
        Row: {
          completed_at: string | null
          content_created: number | null
          drafts_created: number | null
          drafts_sent: number | null
          error: string | null
          id: string
          leads_scored: number | null
          run_kind: string
          started_at: string
          status: string
          summary: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          content_created?: number | null
          drafts_created?: number | null
          drafts_sent?: number | null
          error?: string | null
          id?: string
          leads_scored?: number | null
          run_kind: string
          started_at?: string
          status?: string
          summary?: string | null
        }
        Update: {
          completed_at?: string | null
          content_created?: number | null
          drafts_created?: number | null
          drafts_sent?: number | null
          error?: string | null
          id?: string
          leads_scored?: number | null
          run_kind?: string
          started_at?: string
          status?: string
          summary?: string | null
        }
        Relationships: []
      }
      agent_settings: {
        Row: {
          autonomy_level: string
          brand_voice: string | null
          daily_content_cap: number
          daily_outbound_cap: number
          id: number
          kill_switch: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          autonomy_level?: string
          brand_voice?: string | null
          daily_content_cap?: number
          daily_outbound_cap?: number
          id?: number
          kill_switch?: boolean
          updated_at?: string
        }
        Update: {
          autonomy_level?: string
          brand_voice?: string | null
          daily_content_cap?: number
          daily_outbound_cap?: number
          id?: number
          kill_switch?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      ai_counseling_messages: {
        Row: {
          created_at: string
          id: string
          message: string
          message_type: string | null
          metadata: Json | null
          sender: string
          session_id: string
          timestamp: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          message_type?: string | null
          metadata?: Json | null
          sender: string
          session_id: string
          timestamp?: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          message_type?: string | null
          metadata?: Json | null
          sender?: string
          session_id?: string
          timestamp?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_ai_counseling_messages_session"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ai_counseling_sessions"
            referencedColumns: ["session_id"]
          },
        ]
      }
      ai_counseling_sessions: {
        Row: {
          counselor_id: string
          created_at: string
          duration_seconds: number | null
          ended_at: string | null
          id: string
          metadata: Json | null
          session_id: string
          session_type: string
          started_at: string
          status: string
          updated_at: string
          urgency_level: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          counselor_id: string
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          metadata?: Json | null
          session_id: string
          session_type: string
          started_at?: string
          status?: string
          updated_at?: string
          urgency_level?: string | null
          user_id?: string | null
        }
        Update: {
          counselor_id?: string
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          metadata?: Json | null
          session_id?: string
          session_type?: string
          started_at?: string
          status?: string
          updated_at?: string
          urgency_level?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      analytics: {
        Row: {
          created_at: string
          event_data: Json | null
          event_type: string
          id: string
          ip_address: unknown
          page_url: string | null
          session_id: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_data?: Json | null
          event_type: string
          id?: string
          ip_address?: unknown
          page_url?: string | null
          session_id?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event_data?: Json | null
          event_type?: string
          id?: string
          ip_address?: unknown
          page_url?: string | null
          session_id?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          created_at: string
          id: string
          ip_address: unknown
          new_data: Json | null
          old_data: Json | null
          operation: string
          record_id: string | null
          table_name: string
          timestamp: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ip_address?: unknown
          new_data?: Json | null
          old_data?: Json | null
          operation: string
          record_id?: string | null
          table_name: string
          timestamp?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          ip_address?: unknown
          new_data?: Json | null
          old_data?: Json | null
          operation?: string
          record_id?: string | null
          table_name?: string
          timestamp?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      b2b_companies: {
        Row: {
          admin_email: string
          admin_user_id: string
          company_name: string
          created_at: string
          domain: string
          employee_tier: string
          id: string
          is_active: boolean
          monthly_price_inr: number
          plan: string
          seats: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_email: string
          admin_user_id: string
          company_name: string
          created_at?: string
          domain: string
          employee_tier: string
          id?: string
          is_active?: boolean
          monthly_price_inr?: number
          plan?: string
          seats?: number
          updated_at?: string
        }
        Update: {
          admin_email?: string
          admin_user_id?: string
          company_name?: string
          created_at?: string
          domain?: string
          employee_tier?: string
          id?: string
          is_active?: boolean
          monthly_price_inr?: number
          plan?: string
          seats?: number
          updated_at?: string
        }
        Relationships: []
      }
      b2b_invites: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          company_id: string
          created_at: string
          email: string
          id: string
          invited_by: string
          status: string
          token: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          company_id: string
          created_at?: string
          email: string
          id?: string
          invited_by: string
          status?: string
          token?: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          company_id?: string
          created_at?: string
          email?: string
          id?: string
          invited_by?: string
          status?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "b2b_invites_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "b2b_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      b2b_members: {
        Row: {
          company_id: string
          email: string
          id: string
          joined_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          email: string
          id?: string
          joined_at?: string
          user_id: string
        }
        Update: {
          company_id?: string
          email?: string
          id?: string
          joined_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "b2b_members_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "b2b_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_posts: {
        Row: {
          author_email: string | null
          body_markdown: string
          cover_image_url: string | null
          created_at: string
          excerpt: string | null
          id: string
          published: boolean
          published_at: string | null
          slug: string
          tags: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_email?: string | null
          body_markdown?: string
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          published?: boolean
          published_at?: string | null
          slug: string
          tags?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          author_email?: string | null
          body_markdown?: string
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          published?: boolean
          published_at?: string | null
          slug?: string
          tags?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      consultations: {
        Row: {
          concerns: string | null
          created_at: string
          duration_minutes: number | null
          email: string
          id: string
          name: string
          notes: string | null
          phone: string | null
          scheduled_date: string
          scheduled_time: string
          session_type: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          concerns?: string | null
          created_at?: string
          duration_minutes?: number | null
          email: string
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          scheduled_date: string
          scheduled_time: string
          session_type?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          concerns?: string | null
          created_at?: string
          duration_minutes?: number | null
          email?: string
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          scheduled_date?: string
          scheduled_time?: string
          session_type?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      content_drafts: {
        Row: {
          blog_post_id: string | null
          body: string
          created_at: string
          hashtags: string[] | null
          id: string
          kind: string
          published_at: string | null
          status: string
          title: string | null
          topic: string
        }
        ComputedFields: never
        Insert: {
          blog_post_id?: string | null
          body: string
          created_at?: string
          hashtags?: string[] | null
          id?: string
          kind: string
          published_at?: string | null
          status?: string
          title?: string | null
          topic: string
        }
        Update: {
          blog_post_id?: string | null
          body?: string
          created_at?: string
          hashtags?: string[] | null
          id?: string
          kind?: string
          published_at?: string | null
          status?: string
          title?: string | null
          topic?: string
        }
        Relationships: []
      }
      content_moderation_alerts: {
        Row: {
          ai_analysis: string | null
          alert_type: string
          created_at: string
          detected_words: string[] | null
          flagged_message: string
          id: string
          reviewed: boolean
          reviewed_at: string | null
          reviewed_by: string | null
          session_id: string
          severity: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: string | null
          alert_type?: string
          created_at?: string
          detected_words?: string[] | null
          flagged_message: string
          id?: string
          reviewed?: boolean
          reviewed_at?: string | null
          reviewed_by?: string | null
          session_id: string
          severity?: string
          user_id?: string | null
        }
        Update: {
          ai_analysis?: string | null
          alert_type?: string
          created_at?: string
          detected_words?: string[] | null
          flagged_message?: string
          id?: string
          reviewed?: boolean
          reviewed_at?: string | null
          reviewed_by?: string | null
          session_id?: string
          severity?: string
          user_id?: string | null
        }
        Relationships: []
      }
      feedback: {
        Row: {
          category: string
          created_at: string
          email: string | null
          feedback: string
          id: string
          name: string | null
          rating: number | null
          status: string
          suggestions: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          email?: string | null
          feedback: string
          id?: string
          name?: string | null
          rating?: number | null
          status?: string
          suggestions?: string | null
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          email?: string | null
          feedback?: string
          id?: string
          name?: string | null
          rating?: number | null
          status?: string
          suggestions?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      inbound_chat_sessions: {
        Row: {
          booked_trial: boolean | null
          created_at: string
          id: string
          intent: string | null
          messages: NonNullable<Json>
          qualified: boolean | null
          session_token: string
          updated_at: string
          visitor_email: string | null
          visitor_name: string | null
          visitor_phone: string | null
        }
        ComputedFields: never
        Insert: {
          booked_trial?: boolean | null
          created_at?: string
          id?: string
          intent?: string | null
          messages?: NonNullable<Json>
          qualified?: boolean | null
          session_token: string
          updated_at?: string
          visitor_email?: string | null
          visitor_name?: string | null
          visitor_phone?: string | null
        }
        Update: {
          booked_trial?: boolean | null
          created_at?: string
          id?: string
          intent?: string | null
          messages?: NonNullable<Json>
          qualified?: boolean | null
          session_token?: string
          updated_at?: string
          visitor_email?: string | null
          visitor_name?: string | null
          visitor_phone?: string | null
        }
        Relationships: []
      }
      job_applications: {
        Row: {
          availability: string | null
          cover_letter: string | null
          created_at: string
          current_company: string | null
          email: string
          experience_years: number | null
          full_name: string
          id: string
          linkedin_url: string | null
          location: string
          phone: string
          portfolio_url: string | null
          position: string
          referral_source: string | null
          resume_url: string | null
          salary_expectation: string | null
          skills: string[] | null
          status: string | null
          updated_at: string
          why_join: string | null
        }
        ComputedFields: never
        Insert: {
          availability?: string | null
          cover_letter?: string | null
          created_at?: string
          current_company?: string | null
          email: string
          experience_years?: number | null
          full_name: string
          id?: string
          linkedin_url?: string | null
          location: string
          phone: string
          portfolio_url?: string | null
          position: string
          referral_source?: string | null
          resume_url?: string | null
          salary_expectation?: string | null
          skills?: string[] | null
          status?: string | null
          updated_at?: string
          why_join?: string | null
        }
        Update: {
          availability?: string | null
          cover_letter?: string | null
          created_at?: string
          current_company?: string | null
          email?: string
          experience_years?: number | null
          full_name?: string
          id?: string
          linkedin_url?: string | null
          location?: string
          phone?: string
          portfolio_url?: string | null
          position?: string
          referral_source?: string | null
          resume_url?: string | null
          salary_expectation?: string | null
          skills?: string[] | null
          status?: string | null
          updated_at?: string
          why_join?: string | null
        }
        Relationships: []
      }
      lead_scores: {
        Row: {
          id: string
          lead_id: string
          next_action: string | null
          reasoning: string | null
          score: number
          scored_at: string
          temperature: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          lead_id: string
          next_action?: string | null
          reasoning?: string | null
          score?: number
          scored_at?: string
          temperature?: string
        }
        Update: {
          id?: string
          lead_id?: string
          next_action?: string | null
          reasoning?: string | null
          score?: number
          scored_at?: string
          temperature?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          created_at: string
          device_info: string | null
          email: string | null
          id: string
          ip_address: unknown
          landing_page: string | null
          location_city: string | null
          location_country: string | null
          location_region: string | null
          name: string | null
          notes: string | null
          phone: string | null
          referrer: string | null
          source: string | null
          status: string | null
          updated_at: string
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_info?: string | null
          email?: string | null
          id?: string
          ip_address?: unknown
          landing_page?: string | null
          location_city?: string | null
          location_country?: string | null
          location_region?: string | null
          name?: string | null
          notes?: string | null
          phone?: string | null
          referrer?: string | null
          source?: string | null
          status?: string | null
          updated_at?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          created_at?: string
          device_info?: string | null
          email?: string | null
          id?: string
          ip_address?: unknown
          landing_page?: string | null
          location_city?: string | null
          location_country?: string | null
          location_region?: string | null
          name?: string | null
          notes?: string | null
          phone?: string | null
          referrer?: string | null
          source?: string | null
          status?: string | null
          updated_at?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: []
      }
      marketing_drafts: {
        Row: {
          body: string
          channel: string
          created_at: string
          created_by: string
          error: string | null
          id: string
          lead_id: string | null
          recipient: string
          scheduled_for: string | null
          sent_at: string | null
          status: string
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          channel: string
          created_at?: string
          created_by?: string
          error?: string | null
          id?: string
          lead_id?: string | null
          recipient: string
          scheduled_for?: string | null
          sent_at?: string | null
          status?: string
          subject?: string | null
        }
        Update: {
          body?: string
          channel?: string
          created_at?: string
          created_by?: string
          error?: string | null
          id?: string
          lead_id?: string | null
          recipient?: string
          scheduled_for?: string | null
          sent_at?: string | null
          status?: string
          subject?: string | null
        }
        Relationships: []
      }
      MAU: {
        Row: {
          created_at: string
          id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
        }
        Update: {
          created_at?: string
          id?: number
        }
        Relationships: []
      }
      medication_orders: {
        Row: {
          created_at: string
          delivery_address: string | null
          id: string
          medication_id: string
          prescription_id: string | null
          quantity: number
          status: string
          total_price: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivery_address?: string | null
          id?: string
          medication_id: string
          prescription_id?: string | null
          quantity: number
          status?: string
          total_price: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          delivery_address?: string | null
          id?: string
          medication_id?: string
          prescription_id?: string | null
          quantity?: number
          status?: string
          total_price?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "medication_orders_medication_id_fkey"
            columns: ["medication_id"]
            isOneToOne: false
            referencedRelation: "medications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medication_orders_prescription_id_fkey"
            columns: ["prescription_id"]
            isOneToOne: false
            referencedRelation: "prescriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      medications: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          dosage: string | null
          id: string
          image_url: string | null
          manufacturer: string | null
          name: string
          price: number
          requires_prescription: boolean
          stock_quantity: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          dosage?: string | null
          id?: string
          image_url?: string | null
          manufacturer?: string | null
          name: string
          price: number
          requires_prescription?: boolean
          stock_quantity?: number
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          dosage?: string | null
          id?: string
          image_url?: string | null
          manufacturer?: string | null
          name?: string
          price?: number
          requires_prescription?: boolean
          stock_quantity?: number
          updated_at?: string
        }
        Relationships: []
      }
      memorial_chat_messages: {
        Row: {
          audio_url: string | null
          content: string
          created_at: string
          id: string
          sender_type: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          content: string
          created_at?: string
          id?: string
          sender_type: string
          session_id: string
        }
        Update: {
          audio_url?: string | null
          content?: string
          created_at?: string
          id?: string
          sender_type?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "memorial_chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "memorial_chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      memorial_chat_sessions: {
        Row: {
          created_at: string
          id: string
          memorial_id: string
          session_name: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          memorial_id: string
          session_name?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          memorial_id?: string
          session_name?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "memorial_chat_sessions_memorial_id_fkey"
            columns: ["memorial_id"]
            isOneToOne: false
            referencedRelation: "memorial_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      memorial_memories: {
        Row: {
          content: string | null
          created_at: string
          description: string | null
          file_url: string | null
          id: string
          memorial_id: string
          memory_type: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          description?: string | null
          file_url?: string | null
          id?: string
          memorial_id: string
          memory_type: string
          title?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string
          description?: string | null
          file_url?: string | null
          id?: string
          memorial_id?: string
          memory_type?: string
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "memorial_memories_memorial_id_fkey"
            columns: ["memorial_id"]
            isOneToOne: false
            referencedRelation: "memorial_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      memorial_profiles: {
        Row: {
          biography: string | null
          created_at: string
          id: string
          name: string
          personality_traits: string[] | null
          profile_image_url: string | null
          relationship: string
          updated_at: string
          user_id: string
          voice_id: string | null
        }
        ComputedFields: never
        Insert: {
          biography?: string | null
          created_at?: string
          id?: string
          name: string
          personality_traits?: string[] | null
          profile_image_url?: string | null
          relationship: string
          updated_at?: string
          user_id: string
          voice_id?: string | null
        }
        Update: {
          biography?: string | null
          created_at?: string
          id?: string
          name?: string
          personality_traits?: string[] | null
          profile_image_url?: string | null
          relationship?: string
          updated_at?: string
          user_id?: string
          voice_id?: string | null
        }
        Relationships: []
      }
      mindwellai: {
        Row: {
          created_at: string
          id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
        }
        Update: {
          created_at?: string
          id?: number
        }
        Relationships: []
      }
      partner_payout_requests: {
        Row: {
          amount: number
          created_at: string
          id: string
          note: string | null
          partner_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          note?: string | null
          partner_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          note?: string | null
          partner_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_payout_requests_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_sessions: {
        Row: {
          created_at: string
          gad7_score: number | null
          id: string
          partner_id: string
          phq9_score: number | null
          revenue_amount: number
          session_duration_minutes: number
          session_id: string
          session_type: string
          severity_band: string | null
          visitor_key: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gad7_score?: number | null
          id?: string
          partner_id: string
          phq9_score?: number | null
          revenue_amount?: number
          session_duration_minutes?: number
          session_id?: string
          session_type?: string
          severity_band?: string | null
          visitor_key?: string | null
        }
        Update: {
          created_at?: string
          gad7_score?: number | null
          id?: string
          partner_id?: string
          phq9_score?: number | null
          revenue_amount?: number
          session_duration_minutes?: number
          session_id?: string
          session_type?: string
          severity_band?: string | null
          visitor_key?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_sessions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partners: {
        Row: {
          commission_percentage: number
          contact_email: string
          created_at: string
          id: string
          is_active: boolean
          logo_url: string | null
          name: string
          payout_details: Json | null
          primary_color: string
          slug: string
          tagline: string | null
          total_earnings: number
          total_paid_out: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          commission_percentage?: number
          contact_email: string
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name: string
          payout_details?: Json | null
          primary_color?: string
          slug: string
          tagline?: string | null
          total_earnings?: number
          total_paid_out?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          commission_percentage?: number
          contact_email?: string
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name?: string
          payout_details?: Json | null
          primary_color?: string
          slug?: string
          tagline?: string | null
          total_earnings?: number
          total_paid_out?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          created_at: string
          currency: string
          id: string
          order_id: string
          payment_id: string | null
          payment_method: string | null
          plan_id: string
          receipt_url: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          id?: string
          order_id: string
          payment_id?: string | null
          payment_method?: string | null
          plan_id: string
          receipt_url?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          id?: string
          order_id?: string
          payment_id?: string | null
          payment_method?: string | null
          plan_id?: string
          receipt_url?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      prescriptions: {
        Row: {
          ai_verification_result: Json | null
          created_at: string
          doctor_license: string | null
          doctor_name: string | null
          expires_at: string | null
          id: string
          prescription_image_url: string
          updated_at: string
          user_id: string
          verification_status: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          ai_verification_result?: Json | null
          created_at?: string
          doctor_license?: string | null
          doctor_name?: string | null
          expires_at?: string | null
          id?: string
          prescription_image_url: string
          updated_at?: string
          user_id: string
          verification_status?: string
          verified_at?: string | null
        }
        Update: {
          ai_verification_result?: Json | null
          created_at?: string
          doctor_license?: string | null
          doctor_name?: string | null
          expires_at?: string | null
          id?: string
          prescription_image_url?: string
          updated_at?: string
          user_id?: string
          verification_status?: string
          verified_at?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          email: string | null
          free_trial_duration_seconds: number | null
          free_trial_used: boolean
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          free_trial_duration_seconds?: number | null
          free_trial_used?: boolean
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          free_trial_duration_seconds?: number | null
          free_trial_used?: boolean
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth_key: string
          created_at: string
          device_info: string | null
          endpoint: string
          id: string
          p256dh_key: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          auth_key: string
          created_at?: string
          device_info?: string | null
          endpoint: string
          id?: string
          p256dh_key: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          auth_key?: string
          created_at?: string
          device_info?: string | null
          endpoint?: string
          id?: string
          p256dh_key?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      referral_codes: {
        Row: {
          code: string
          created_at: string
          id: string
          total_converted: number
          total_invited: number
          total_reward_days: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          total_converted?: number
          total_invited?: number
          total_reward_days?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          total_converted?: number
          total_invited?: number
          total_reward_days?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      referrals: {
        Row: {
          code: string
          converted_at: string | null
          created_at: string
          id: string
          referred_email: string | null
          referred_user_id: string | null
          referrer_user_id: string
          reward_days: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          converted_at?: string | null
          created_at?: string
          id?: string
          referred_email?: string | null
          referred_user_id?: string | null
          referrer_user_id: string
          reward_days?: number
          status?: string
          updated_at?: string
        }
        Update: {
          code?: string
          converted_at?: string | null
          created_at?: string
          id?: string
          referred_email?: string | null
          referred_user_id?: string | null
          referrer_user_id?: string
          reward_days?: number
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      security_events: {
        Row: {
          created_at: string
          event_type: string
          id: string
          ip_address: unknown
          metadata: Json | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      session_messages: {
        Row: {
          audio_url: string | null
          content: string
          created_at: string
          id: string
          role: string
          session_id: string
          timestamp: string
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          content: string
          created_at?: string
          id?: string
          role: string
          session_id: string
          timestamp?: string
        }
        Update: {
          audio_url?: string | null
          content?: string
          created_at?: string
          id?: string
          role?: string
          session_id?: string
          timestamp?: string
        }
        Relationships: [
          {
            foreignKeyName: "session_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "therapy_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          created_at: string
          current_period_end: string
          current_period_start: string
          id: string
          plan_id: string
          sessions_remaining: number
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_period_end?: string
          current_period_start?: string
          id?: string
          plan_id: string
          sessions_remaining?: number
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_period_end?: string
          current_period_start?: string
          id?: string
          plan_id?: string
          sessions_remaining?: number
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      table_name: {
        Row: {
          data: Json | null
          id: number
          inserted_at: string
          name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          data?: Json | null
          id?: number
          inserted_at?: string
          name?: string | null
          updated_at?: string
        }
        Update: {
          data?: Json | null
          id?: number
          inserted_at?: string
          name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      therapy_sessions: {
        Row: {
          counselor_name: string
          created_at: string
          duration_seconds: number | null
          ended_at: string | null
          id: string
          session_type: string
          specialty: string | null
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          counselor_name: string
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          session_type: string
          specialty?: string | null
          started_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          counselor_name?: string
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          session_type?: string
          specialty?: string | null
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_sessions: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          ip_address: unknown
          is_active: boolean
          last_activity: string
          session_token: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          ip_address?: unknown
          is_active?: boolean
          last_activity?: string
          session_token: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          ip_address?: unknown
          is_active?: boolean
          last_activity?: string
          session_token?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      voice_chat_sessions: {
        Row: {
          duration_seconds: number | null
          ended_at: string | null
          id: string
          metadata: Json | null
          participants_count: number | null
          session_id: string
          started_at: string
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          metadata?: Json | null
          participants_count?: number | null
          session_id: string
          started_at?: string
          status?: string
          user_id?: string | null
        }
        Update: {
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          metadata?: Json | null
          participants_count?: number | null
          session_id?: string
          started_at?: string
          status?: string
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      approved_feedback_public: {
        Row: {
          category: string | null
          created_at: string | null
          feedback: string | null
          id: string | null
          name: string | null
          rating: number | null
          status: string | null
          suggestions: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          feedback?: string | null
          id?: string | null
          name?: string | null
          rating?: number | null
          status?: string | null
          suggestions?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          feedback?: string | null
          id?: string | null
          name?: string | null
          rating?: number | null
          status?: string | null
          suggestions?: string | null
        }
        Relationships: []
      }
      published_blog_posts: {
        Row: {
          body_markdown: string | null
          cover_image_url: string | null
          created_at: string | null
          excerpt: string | null
          id: string | null
          published: boolean | null
          published_at: string | null
          slug: string | null
          tags: string[] | null
          title: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          body_markdown?: string | null
          cover_image_url?: string | null
          created_at?: string | null
          excerpt?: string | null
          id?: string | null
          published?: boolean | null
          published_at?: string | null
          slug?: string | null
          tags?: string[] | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          body_markdown?: string | null
          cover_image_url?: string | null
          created_at?: string | null
          excerpt?: string | null
          id?: string | null
          published?: boolean | null
          published_at?: string | null
          slug?: string | null
          tags?: string[] | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      cleanup_expired_sessions: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_blog_admin: { Args: { _email: string }; Returns: boolean }
      is_super_admin: { Args: { _user_id?: string }; Returns: boolean }
      log_security_event: {
        Args: {
          p_event_type: string
          p_ip_address?: unknown
          p_metadata?: Json
          p_user_agent?: string
          p_user_id?: string
        }
        Returns: string
      }
      referral_code_exists: { Args: { _code: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "partner"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user", "partner"],
    },
  },
} as const
