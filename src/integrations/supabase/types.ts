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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_messages: {
        Row: {
          created_at: string
          id: string
          is_read: boolean
          kind: string
          message: string
          owner_reply: string | null
          replied_at: string | null
          reply_to_email: string | null
          sender_name: string | null
          subject: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean
          kind?: string
          message: string
          owner_reply?: string | null
          replied_at?: string | null
          reply_to_email?: string | null
          sender_name?: string | null
          subject?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean
          kind?: string
          message?: string
          owner_reply?: string | null
          replied_at?: string | null
          reply_to_email?: string | null
          sender_name?: string | null
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      advertiser_inquiries: {
        Row: {
          ad_type: string | null
          ai_notes: string | null
          budget: string | null
          company: string
          contact_name: string
          created_at: string
          email: string
          id: string
          message: string
          phone: string | null
          status: string
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          ad_type?: string | null
          ai_notes?: string | null
          budget?: string | null
          company: string
          contact_name: string
          created_at?: string
          email: string
          id?: string
          message: string
          phone?: string | null
          status?: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          ad_type?: string | null
          ai_notes?: string | null
          budget?: string | null
          company?: string
          contact_name?: string
          created_at?: string
          email?: string
          id?: string
          message?: string
          phone?: string | null
          status?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      affiliate_clicks: {
        Row: {
          clicked_at: string
          created_at: string
          id: string
          partner: string
          placement: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          clicked_at?: string
          created_at?: string
          id?: string
          partner: string
          placement: string
          user_id?: string | null
        }
        Update: {
          clicked_at?: string
          created_at?: string
          id?: string
          partner?: string
          placement?: string
          user_id?: string | null
        }
        Relationships: []
      }
      agent_chats: {
        Row: {
          messages: NonNullable<Json>
          scope: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          messages?: NonNullable<Json>
          scope: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          messages?: NonNullable<Json>
          scope?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      agent_controls: {
        Row: {
          agents_enabled: boolean
          autonomous_actions_enabled: boolean
          id: boolean
          max_actions_per_invocation: number
          max_spend_per_invocation_cents: number
          paused_reason: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agents_enabled?: boolean
          autonomous_actions_enabled?: boolean
          id?: boolean
          max_actions_per_invocation?: number
          max_spend_per_invocation_cents?: number
          paused_reason?: string | null
          updated_at?: string
        }
        Update: {
          agents_enabled?: boolean
          autonomous_actions_enabled?: boolean
          id?: boolean
          max_actions_per_invocation?: number
          max_spend_per_invocation_cents?: number
          paused_reason?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      agent_stats: {
        Row: {
          agent_key: string
          cents_est: number
          replies: number
          updated_at: string
          user_id: string
          words: number
        }
        ComputedFields: never
        Insert: {
          agent_key: string
          cents_est?: number
          replies?: number
          updated_at?: string
          user_id?: string
          words?: number
        }
        Update: {
          agent_key?: string
          cents_est?: number
          replies?: number
          updated_at?: string
          user_id?: string
          words?: number
        }
        Relationships: []
      }
      ai_charges: {
        Row: {
          created_at: string
          id: string
          metadata: NonNullable<Json>
          platform_fee_cents: number
          provider_cost_cents: number
          service: string
          total_cents: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          platform_fee_cents?: number
          provider_cost_cents?: number
          service: string
          total_cents: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          platform_fee_cents?: number
          provider_cost_cents?: number
          service?: string
          total_cents?: number
          user_id?: string
        }
        Relationships: []
      }
      ai_discovery_events: {
        Row: {
          amount_cents: number | null
          bot: string | null
          created_at: string
          engine: string | null
          event_type: string
          id: string
          path: string | null
          query_hint: string | null
          referrer: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number | null
          bot?: string | null
          created_at?: string
          engine?: string | null
          event_type: string
          id?: string
          path?: string | null
          query_hint?: string | null
          referrer?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          amount_cents?: number | null
          bot?: string | null
          created_at?: string
          engine?: string | null
          event_type?: string
          id?: string
          path?: string | null
          query_hint?: string | null
          referrer?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ai_key_consents: {
        Row: {
          consent_version: string
          created_at: string
          id: string
          method: string
          notice_text: string
          spoken_words: string | null
          step: string
          user_agent: string | null
          user_email: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consent_version: string
          created_at?: string
          id?: string
          method: string
          notice_text: string
          spoken_words?: string | null
          step: string
          user_agent?: string | null
          user_email?: string | null
          user_id: string
        }
        Update: {
          consent_version?: string
          created_at?: string
          id?: string
          method?: string
          notice_text?: string
          spoken_words?: string | null
          step?: string
          user_agent?: string | null
          user_email?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ai_request_log: {
        Row: {
          created_at: string
          endpoint: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          endpoint: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          endpoint?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_usage_counters: {
        Row: {
          created_at: string
          est_cost_cents: number
          id: string
          last_request_at: string | null
          request_count: number
          service: string
          updated_at: string
          usage_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          est_cost_cents?: number
          id?: string
          last_request_at?: string | null
          request_count?: number
          service: string
          updated_at?: string
          usage_date?: string
          user_id: string
        }
        Update: {
          created_at?: string
          est_cost_cents?: number
          id?: string
          last_request_at?: string | null
          request_count?: number
          service?: string
          updated_at?: string
          usage_date?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_usage_limits: {
        Row: {
          cooldown_seconds: number
          created_at: string
          enabled: boolean
          id: string
          max_cost_cents_day: number | null
          max_cost_cents_month: number | null
          max_requests_day: number | null
          max_requests_month: number | null
          service: string
          tier: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cooldown_seconds?: number
          created_at?: string
          enabled?: boolean
          id?: string
          max_cost_cents_day?: number | null
          max_cost_cents_month?: number | null
          max_requests_day?: number | null
          max_requests_month?: number | null
          service: string
          tier: string
          updated_at?: string
        }
        Update: {
          cooldown_seconds?: number
          created_at?: string
          enabled?: boolean
          id?: string
          max_cost_cents_day?: number | null
          max_cost_cents_month?: number | null
          max_requests_day?: number | null
          max_requests_month?: number | null
          service?: string
          tier?: string
          updated_at?: string
        }
        Relationships: []
      }
      app_unlocks: {
        Row: {
          amount_cents: number
          app_key: string
          created_at: string
          currency: string
          id: string
          stripe_payment_intent: string | null
          stripe_session_id: string | null
          unlocked_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number
          app_key: string
          created_at?: string
          currency?: string
          id?: string
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          unlocked_at?: string
          user_id: string
        }
        Update: {
          amount_cents?: number
          app_key?: string
          created_at?: string
          currency?: string
          id?: string
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          unlocked_at?: string
          user_id?: string
        }
        Relationships: []
      }
      auth_audit_log: {
        Row: {
          created_at: string
          email: string | null
          event_type: string
          id: string
          ip: string | null
          metadata: NonNullable<Json>
          path: string | null
          reason: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          event_type: string
          id?: string
          ip?: string | null
          metadata?: NonNullable<Json>
          path?: string | null
          reason?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          event_type?: string
          id?: string
          ip?: string | null
          metadata?: NonNullable<Json>
          path?: string | null
          reason?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      billing_budgets: {
        Row: {
          auto_topup_enabled: boolean
          auto_topup_pack_cents: number
          auto_topup_threshold_cents: number
          created_at: string
          daily_limit_cents: number
          hard_stop: boolean
          low_balance_alert_cents: number
          max_daily_limit_cents: number
          max_monthly_limit_cents: number
          monthly_limit_cents: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_topup_enabled?: boolean
          auto_topup_pack_cents?: number
          auto_topup_threshold_cents?: number
          created_at?: string
          daily_limit_cents?: number
          hard_stop?: boolean
          low_balance_alert_cents?: number
          max_daily_limit_cents?: number
          max_monthly_limit_cents?: number
          monthly_limit_cents?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          auto_topup_enabled?: boolean
          auto_topup_pack_cents?: number
          auto_topup_threshold_cents?: number
          created_at?: string
          daily_limit_cents?: number
          hard_stop?: boolean
          low_balance_alert_cents?: number
          max_daily_limit_cents?: number
          max_monthly_limit_cents?: number
          monthly_limit_cents?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      billing_holds: {
        Row: {
          created_at: string
          estimated_fee_micros: number
          estimated_provider_cost_micros: number
          expires_at: string
          held_total_micros: number
          id: string
          model: string | null
          provider: string | null
          released_at: string | null
          service: string
          status: string
          transaction_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          estimated_fee_micros: number
          estimated_provider_cost_micros: number
          expires_at?: string
          held_total_micros: number
          id?: string
          model?: string | null
          provider?: string | null
          released_at?: string | null
          service: string
          status?: string
          transaction_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          estimated_fee_micros?: number
          estimated_provider_cost_micros?: number
          expires_at?: string
          held_total_micros?: number
          id?: string
          model?: string | null
          provider?: string | null
          released_at?: string | null
          service?: string
          status?: string
          transaction_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "billing_holds_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: true
            referencedRelation: "billing_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_ledger_entries: {
        Row: {
          account_type: string
          amount_micros: number
          created_at: string
          currency: string
          id: string
          metadata: NonNullable<Json>
          transaction_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_type: string
          amount_micros: number
          created_at?: string
          currency?: string
          id?: string
          metadata?: NonNullable<Json>
          transaction_id: string
          user_id: string
        }
        Update: {
          account_type?: string
          amount_micros?: number
          created_at?: string
          currency?: string
          id?: string
          metadata?: NonNullable<Json>
          transaction_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "billing_ledger_entries_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "billing_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_transactions: {
        Row: {
          created_at: string
          currency: string
          id: string
          metadata: NonNullable<Json>
          model: string | null
          original_transaction_id: string | null
          platform_fee_micros: number
          provider: string | null
          provider_cost_micros: number
          provider_request_id: string | null
          request_key: string
          service: string | null
          settled_at: string | null
          status: string
          stripe_event_id: string | null
          stripe_payment_intent: string | null
          stripe_session_id: string | null
          total_micros: number
          transaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          id?: string
          metadata?: NonNullable<Json>
          model?: string | null
          original_transaction_id?: string | null
          platform_fee_micros?: number
          provider?: string | null
          provider_cost_micros?: number
          provider_request_id?: string | null
          request_key: string
          service?: string | null
          settled_at?: string | null
          status: string
          stripe_event_id?: string | null
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          total_micros?: number
          transaction_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          currency?: string
          id?: string
          metadata?: NonNullable<Json>
          model?: string | null
          original_transaction_id?: string | null
          platform_fee_micros?: number
          provider?: string | null
          provider_cost_micros?: number
          provider_request_id?: string | null
          request_key?: string
          service?: string | null
          settled_at?: string | null
          status?: string
          stripe_event_id?: string | null
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          total_micros?: number
          transaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "billing_transactions_original_transaction_id_fkey"
            columns: ["original_transaction_id"]
            isOneToOne: false
            referencedRelation: "billing_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      book_amazon_links: {
        Row: {
          amazon_url: string | null
          asin: string | null
          created_at: string
          id: string
          isbn: string | null
          marketplace: string | null
          story_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amazon_url?: string | null
          asin?: string | null
          created_at?: string
          id?: string
          isbn?: string | null
          marketplace?: string | null
          story_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amazon_url?: string | null
          asin?: string | null
          created_at?: string
          id?: string
          isbn?: string | null
          marketplace?: string | null
          story_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      book_goals: {
        Row: {
          current_score: number | null
          notes: string
          story_id: string
          target_score: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          current_score?: number | null
          notes?: string
          story_id: string
          target_score?: number
          updated_at?: string
          user_id?: string
        }
        Update: {
          current_score?: number | null
          notes?: string
          story_id?: string
          target_score?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      calendar_events: {
        Row: {
          category: string | null
          color: string | null
          created_at: string
          description: string | null
          end_time: string | null
          event_date: string
          id: string
          remind_days_before: number | null
          start_time: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          color?: string | null
          created_at?: string
          description?: string | null
          end_time?: string | null
          event_date: string
          id?: string
          remind_days_before?: number | null
          start_time?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          color?: string | null
          created_at?: string
          description?: string | null
          end_time?: string | null
          event_date?: string
          id?: string
          remind_days_before?: number | null
          start_time?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      call_charges: {
        Row: {
          created_at: string
          destination: string
          duration_seconds: number
          id: string
          rate_per_minute_cents: number
          service_fee_cents: number
          status: string
          total_billed_cents: number
          twilio_call_sid: string | null
          twilio_cost_cents: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          destination: string
          duration_seconds?: number
          id?: string
          rate_per_minute_cents?: number
          service_fee_cents?: number
          status?: string
          total_billed_cents?: number
          twilio_call_sid?: string | null
          twilio_cost_cents?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          destination?: string
          duration_seconds?: number
          id?: string
          rate_per_minute_cents?: number
          service_fee_cents?: number
          status?: string
          total_billed_cents?: number
          twilio_call_sid?: string | null
          twilio_cost_cents?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      call_sessions: {
        Row: {
          caller_name: string | null
          caller_number: string | null
          created_at: string
          direction: string
          ended_at: string | null
          hold_started_at: string | null
          id: string
          intent: string | null
          last_caller_message: string | null
          pending_user_reply: string | null
          status: string
          transcript: NonNullable<Json>
          twilio_call_sid: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          caller_name?: string | null
          caller_number?: string | null
          created_at?: string
          direction: string
          ended_at?: string | null
          hold_started_at?: string | null
          id?: string
          intent?: string | null
          last_caller_message?: string | null
          pending_user_reply?: string | null
          status?: string
          transcript?: NonNullable<Json>
          twilio_call_sid?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          caller_name?: string | null
          caller_number?: string | null
          created_at?: string
          direction?: string
          ended_at?: string | null
          hold_started_at?: string | null
          id?: string
          intent?: string | null
          last_caller_message?: string | null
          pending_user_reply?: string | null
          status?: string
          transcript?: NonNullable<Json>
          twilio_call_sid?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      client_crash_reports: {
        Row: {
          app_kind: string | null
          created_at: string
          id: string
          message: string
          page: string
          path: string | null
          stack: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          app_kind?: string | null
          created_at?: string
          id?: string
          message: string
          page: string
          path?: string | null
          stack?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          app_kind?: string | null
          created_at?: string
          id?: string
          message?: string
          page?: string
          path?: string | null
          stack?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      connect_accounts: {
        Row: {
          contact_email: string | null
          created_at: string
          display_name: string | null
          id: string
          stripe_account_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_email?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          stripe_account_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          contact_email?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          stripe_account_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      creator_comments: {
        Row: {
          ai_moderation_notes: string | null
          commenter_email: string | null
          commenter_name: string
          created_at: string
          id: string
          message: string
          moderation_status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_moderation_notes?: string | null
          commenter_email?: string | null
          commenter_name: string
          created_at?: string
          id?: string
          message: string
          moderation_status?: string
          updated_at?: string
        }
        Update: {
          ai_moderation_notes?: string | null
          commenter_email?: string | null
          commenter_name?: string
          created_at?: string
          id?: string
          message?: string
          moderation_status?: string
          updated_at?: string
        }
        Relationships: []
      }
      creator_modules: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          description: string
          download_count: number
          id: string
          is_public: boolean
          kind: string
          shop_enabled: boolean
          shop_price_cents: number
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          created_at?: string
          description?: string
          download_count?: number
          id?: string
          is_public?: boolean
          kind: string
          shop_enabled?: boolean
          shop_price_cents?: number
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          description?: string
          download_count?: number
          id?: string
          is_public?: boolean
          kind?: string
          shop_enabled?: boolean
          shop_price_cents?: number
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      crm_activities: {
        Row: {
          activity_type: string
          body: string | null
          channel: string | null
          contact_id: string
          created_at: string
          id: string
          occurs_at: string
          payload: NonNullable<Json>
          status: string
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity_type: string
          body?: string | null
          channel?: string | null
          contact_id: string
          created_at?: string
          id?: string
          occurs_at?: string
          payload?: NonNullable<Json>
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          activity_type?: string
          body?: string | null
          channel?: string | null
          contact_id?: string
          created_at?: string
          id?: string
          occurs_at?: string
          payload?: NonNullable<Json>
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_activities_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "crm_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_contacts: {
        Row: {
          created_at: string
          email: string | null
          id: string
          last_contact_at: string | null
          metadata: NonNullable<Json>
          name: string | null
          notes: string | null
          phone: string | null
          source: string | null
          stage_id: string | null
          tags: string[] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          last_contact_at?: string | null
          metadata?: NonNullable<Json>
          name?: string | null
          notes?: string | null
          phone?: string | null
          source?: string | null
          stage_id?: string | null
          tags?: string[] | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          last_contact_at?: string | null
          metadata?: NonNullable<Json>
          name?: string | null
          notes?: string | null
          phone?: string | null
          source?: string | null
          stage_id?: string | null
          tags?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_contacts_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "crm_pipeline_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_followups: {
        Row: {
          attempts: number
          body: string
          channel: string
          contact_id: string
          created_at: string
          error: string | null
          id: string
          metadata: NonNullable<Json>
          send_at: string
          sent_at: string | null
          status: string
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          body: string
          channel: string
          contact_id: string
          created_at?: string
          error?: string | null
          id?: string
          metadata?: NonNullable<Json>
          send_at: string
          sent_at?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          attempts?: number
          body?: string
          channel?: string
          contact_id?: string
          created_at?: string
          error?: string | null
          id?: string
          metadata?: NonNullable<Json>
          send_at?: string
          sent_at?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_followups_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "crm_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_pipeline_stages: {
        Row: {
          color: string
          created_at: string
          id: string
          is_lost: boolean
          is_won: boolean
          name: string
          position: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          id?: string
          is_lost?: boolean
          is_won?: boolean
          name: string
          position?: number
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          is_lost?: boolean
          is_won?: boolean
          name?: string
          position?: number
          updated_at?: string
        }
        Relationships: []
      }
      diary_entries: {
        Row: {
          category: string | null
          content: string
          created_at: string
          entry_date: string
          id: string
          mood: string | null
          tags: string[] | null
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content: string
          created_at?: string
          entry_date: string
          id?: string
          mood?: string | null
          tags?: string[] | null
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          content?: string
          created_at?: string
          entry_date?: string
          id?: string
          mood?: string | null
          tags?: string[] | null
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      featured_photos: {
        Row: {
          active: boolean
          category: string
          created_at: string
          created_by: string | null
          creator_name: string | null
          featured_until: string | null
          id: string
          image_url: string
          media_id: string | null
          rank: number
          source_kind: string
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category?: string
          created_at?: string
          created_by?: string | null
          creator_name?: string | null
          featured_until?: string | null
          id?: string
          image_url: string
          media_id?: string | null
          rank?: number
          source_kind?: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          category?: string
          created_at?: string
          created_by?: string | null
          creator_name?: string | null
          featured_until?: string | null
          id?: string
          image_url?: string
          media_id?: string | null
          rank?: number
          source_kind?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      fitness_video_templates: {
        Row: {
          channel_title: string
          commentary: NonNullable<Json>
          description: string
          exercise_key: string
          expires_at: string
          fetched_at: string
          title: string
          video_id: string
        }
        ComputedFields: never
        Insert: {
          channel_title: string
          commentary?: NonNullable<Json>
          description?: string
          exercise_key: string
          expires_at?: string
          fetched_at?: string
          title: string
          video_id: string
        }
        Update: {
          channel_title?: string
          commentary?: NonNullable<Json>
          description?: string
          exercise_key?: string
          expires_at?: string
          fetched_at?: string
          title?: string
          video_id?: string
        }
        Relationships: []
      }
      founder_payment_fulfillments: {
        Row: {
          created_at: string
          founder_number: number | null
          stripe_session_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          founder_number?: number | null
          stripe_session_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          founder_number?: number | null
          stripe_session_id?: string
          user_id?: string
        }
        Relationships: []
      }
      founder_seat_listings: {
        Row: {
          buyer_id: string | null
          created_at: string
          founder_number: number
          id: string
          price_cents: number
          seller_id: string
          sold_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          buyer_id?: string | null
          created_at?: string
          founder_number: number
          id?: string
          price_cents: number
          seller_id: string
          sold_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          buyer_id?: string | null
          created_at?: string
          founder_number?: number
          id?: string
          price_cents?: number
          seller_id?: string
          sold_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      founder_transfers: {
        Row: {
          completed_at: string | null
          created_at: string
          founder_number: number
          from_user: string
          id: string
          status: string
          to_user: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          founder_number: number
          from_user: string
          id?: string
          status?: string
          to_user: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          founder_number?: number
          from_user?: string
          id?: string
          status?: string
          to_user?: string
        }
        Relationships: []
      }
      free_trial_starts: {
        Row: {
          blocked: boolean
          blocked_by: string | null
          created_at: string
          trial_ends_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blocked?: boolean
          blocked_by?: string | null
          created_at?: string
          trial_ends_at: string
          user_id: string
        }
        Update: {
          blocked?: boolean
          blocked_by?: string | null
          created_at?: string
          trial_ends_at?: string
          user_id?: string
        }
        Relationships: []
      }
      free_trial_usage: {
        Row: {
          images_used: number
          updated_at: string
          user_id: string
          videos_used: number
        }
        ComputedFields: never
        Insert: {
          images_used?: number
          updated_at?: string
          user_id: string
          videos_used?: number
        }
        Update: {
          images_used?: number
          updated_at?: string
          user_id?: string
          videos_used?: number
        }
        Relationships: []
      }
      global_sound_signatures: {
        Row: {
          action: string
          bandwidth_hz: number | null
          category: string
          centroid_hz: number | null
          contributors: number
          created_at: string
          description: string | null
          duration_ms: number | null
          fingerprint: NonNullable<Json>
          id: string
          is_continuous: boolean
          is_transient: boolean
          label: string
          peak_hz: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action?: string
          bandwidth_hz?: number | null
          category?: string
          centroid_hz?: number | null
          contributors?: number
          created_at?: string
          description?: string | null
          duration_ms?: number | null
          fingerprint?: NonNullable<Json>
          id?: string
          is_continuous?: boolean
          is_transient?: boolean
          label: string
          peak_hz?: number | null
          updated_at?: string
        }
        Update: {
          action?: string
          bandwidth_hz?: number | null
          category?: string
          centroid_hz?: number | null
          contributors?: number
          created_at?: string
          description?: string | null
          duration_ms?: number | null
          fingerprint?: NonNullable<Json>
          id?: string
          is_continuous?: boolean
          is_transient?: boolean
          label?: string
          peak_hz?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      host_lipsync_jobs: {
        Row: {
          aud_per_usd: number
          created_at: string
          error: string | null
          id: string
          output_seconds: number | null
          prediction_id: string | null
          provider_cost_cents: number | null
          request_key: string
          requested_seconds: number
          resolution: string
          script_hash: string | null
          status: string
          storage_path: string | null
          total_billed_cents: number | null
          transaction_id: string | null
          updated_at: string
          usd_per_second: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aud_per_usd: number
          created_at?: string
          error?: string | null
          id?: string
          output_seconds?: number | null
          prediction_id?: string | null
          provider_cost_cents?: number | null
          request_key: string
          requested_seconds: number
          resolution?: string
          script_hash?: string | null
          status?: string
          storage_path?: string | null
          total_billed_cents?: number | null
          transaction_id?: string | null
          updated_at?: string
          usd_per_second: number
          user_id: string
        }
        Update: {
          aud_per_usd?: number
          created_at?: string
          error?: string | null
          id?: string
          output_seconds?: number | null
          prediction_id?: string | null
          provider_cost_cents?: number | null
          request_key?: string
          requested_seconds?: number
          resolution?: string
          script_hash?: string | null
          status?: string
          storage_path?: string | null
          total_billed_cents?: number | null
          transaction_id?: string | null
          updated_at?: string
          usd_per_second?: number
          user_id?: string
        }
        Relationships: []
      }
      image_generation_jobs: {
        Row: {
          attempts: number
          completed_at: string | null
          created_at: string
          error: string | null
          fallback_used: boolean
          id: string
          last_model: string | null
          max_attempts: number
          model_chain: NonNullable<Json>
          prompt: string
          prompt_hash: string
          result_url: string | null
          status: string
          tier: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          completed_at?: string | null
          created_at?: string
          error?: string | null
          fallback_used?: boolean
          id?: string
          last_model?: string | null
          max_attempts?: number
          model_chain?: NonNullable<Json>
          prompt: string
          prompt_hash: string
          result_url?: string | null
          status?: string
          tier?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          attempts?: number
          completed_at?: string | null
          created_at?: string
          error?: string | null
          fallback_used?: boolean
          id?: string
          last_model?: string | null
          max_attempts?: number
          model_chain?: NonNullable<Json>
          prompt?: string
          prompt_hash?: string
          result_url?: string | null
          status?: string
          tier?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      immersive_movie_projects: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      imported_chat_messages: {
        Row: {
          content: string
          conversation_id: string
          conversation_title: string | null
          created_at: string
          fts: unknown
          id: string
          msg_index: number
          role: string
          sent_at: string | null
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          conversation_title?: string | null
          created_at?: string
          fts?: never
          id?: string
          msg_index: number
          role: string
          sent_at?: string | null
          source: string
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          conversation_title?: string | null
          created_at?: string
          fts?: never
          id?: string
          msg_index?: number
          role?: string
          sent_at?: string | null
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      inquiry_leads: {
        Row: {
          ai_summary: string | null
          created_at: string
          email: string | null
          id: string
          interest: string | null
          message: string
          name: string | null
          phone: string | null
          source: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_summary?: string | null
          created_at?: string
          email?: string | null
          id?: string
          interest?: string | null
          message: string
          name?: string | null
          phone?: string | null
          source?: string
          status?: string
          updated_at?: string
        }
        Update: {
          ai_summary?: string | null
          created_at?: string
          email?: string | null
          id?: string
          interest?: string | null
          message?: string
          name?: string | null
          phone?: string | null
          source?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      install_events: {
        Row: {
          created_at: string
          event_type: string
          id: string
          platform: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          platform: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          platform?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      internal_job_tokens: {
        Row: {
          created_at: string
          name: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          name: string
          token?: string
        }
        Update: {
          created_at?: string
          name?: string
          token?: string
        }
        Relationships: []
      }
      investment_offers: {
        Row: {
          ai_notes: string | null
          ai_score: number | null
          created_at: string
          id: string
          investor_email: string
          investor_name: string
          message: string
          offer_amount: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_notes?: string | null
          ai_score?: number | null
          created_at?: string
          id?: string
          investor_email: string
          investor_name: string
          message: string
          offer_amount?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_notes?: string | null
          ai_score?: number | null
          created_at?: string
          id?: string
          investor_email?: string
          investor_name?: string
          message?: string
          offer_amount?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      kindle_deliveries: {
        Row: {
          created_at: string
          failure_reason: string | null
          file_size_bytes: number
          filename: string
          id: string
          kindle_email: string
          provider_message_id: string | null
          request_key: string | null
          sender_email: string
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          failure_reason?: string | null
          file_size_bytes: number
          filename: string
          id?: string
          kindle_email: string
          provider_message_id?: string | null
          request_key?: string | null
          sender_email: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          failure_reason?: string | null
          file_size_bytes?: number
          filename?: string
          id?: string
          kindle_email?: string
          provider_message_id?: string | null
          request_key?: string | null
          sender_email?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      lead_magnet_uses: {
        Row: {
          converted_to_signup: boolean | null
          created_at: string
          id: string
          prompt: string | null
          result_preview: string | null
          tool: string
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          converted_to_signup?: boolean | null
          created_at?: string
          id?: string
          prompt?: string | null
          result_preview?: string | null
          tool: string
          visitor_id?: string | null
        }
        Update: {
          converted_to_signup?: boolean | null
          created_at?: string
          id?: string
          prompt?: string | null
          result_preview?: string | null
          tool?: string
          visitor_id?: string | null
        }
        Relationships: []
      }
      living_gifs: {
        Row: {
          amount_paid_cents: number
          attempts: number
          created_at: string
          creator_display_name: string | null
          currency: string
          download_count: number
          duration_seconds: number
          error_message: string | null
          generated_at: string | null
          gif_url: string | null
          id: string
          is_active_oracle: boolean
          is_public: boolean
          last_progress_at: string | null
          locked_at: string | null
          locked_by: string | null
          max_attempts: number
          pipeline_stage: string | null
          preview_mp4_url: string | null
          prompt: string
          replicate_prediction_id: string | null
          resolution: string
          runway_task_id: string | null
          shop_enabled: boolean
          shop_price_cents: number
          source_avatar_id: string | null
          source_image_url: string
          status: string
          stripe_payment_intent: string | null
          stripe_session_id: string | null
          thumbnail_url: string | null
          title: string | null
          updated_at: string
          user_id: string
          view_count: number
          living_gifs_privileged_unchanged: boolean | null
        }
        ComputedFields: "living_gifs_privileged_unchanged"
        Insert: {
          amount_paid_cents?: number
          attempts?: number
          created_at?: string
          creator_display_name?: string | null
          currency?: string
          download_count?: number
          duration_seconds?: number
          error_message?: string | null
          generated_at?: string | null
          gif_url?: string | null
          id?: string
          is_active_oracle?: boolean
          is_public?: boolean
          last_progress_at?: string | null
          locked_at?: string | null
          locked_by?: string | null
          max_attempts?: number
          pipeline_stage?: string | null
          preview_mp4_url?: string | null
          prompt: string
          replicate_prediction_id?: string | null
          resolution?: string
          runway_task_id?: string | null
          shop_enabled?: boolean
          shop_price_cents?: number
          source_avatar_id?: string | null
          source_image_url: string
          status?: string
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          user_id: string
          view_count?: number
        }
        Update: {
          amount_paid_cents?: number
          attempts?: number
          created_at?: string
          creator_display_name?: string | null
          currency?: string
          download_count?: number
          duration_seconds?: number
          error_message?: string | null
          generated_at?: string | null
          gif_url?: string | null
          id?: string
          is_active_oracle?: boolean
          is_public?: boolean
          last_progress_at?: string | null
          locked_at?: string | null
          locked_by?: string | null
          max_attempts?: number
          pipeline_stage?: string | null
          preview_mp4_url?: string | null
          prompt?: string
          replicate_prediction_id?: string | null
          resolution?: string
          runway_task_id?: string | null
          shop_enabled?: boolean
          shop_price_cents?: number
          source_avatar_id?: string | null
          source_image_url?: string
          status?: string
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "living_gifs_source_avatar_id_fkey"
            columns: ["source_avatar_id"]
            isOneToOne: false
            referencedRelation: "user_avatars"
            referencedColumns: ["id"]
          },
        ]
      }
      margin_alerts: {
        Row: {
          acknowledged_at: string | null
          created_at: string
          est_provider_cost_cents: number
          id: string
          margin_pct: number
          period_end: string
          period_start: string
          revenue_cents: number
          severity: string
          threshold_pct: number
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          created_at?: string
          est_provider_cost_cents: number
          id?: string
          margin_pct: number
          period_end: string
          period_start: string
          revenue_cents: number
          severity?: string
          threshold_pct: number
        }
        Update: {
          acknowledged_at?: string | null
          created_at?: string
          est_provider_cost_cents?: number
          id?: string
          margin_pct?: number
          period_end?: string
          period_start?: string
          revenue_cents?: number
          severity?: string
          threshold_pct?: number
        }
        Relationships: []
      }
      member_ai_setup: {
        Row: {
          consent_version: string | null
          gemini_verified_at: string | null
          key_problem: string | null
          key_problem_at: string | null
          key_status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consent_version?: string | null
          gemini_verified_at?: string | null
          key_problem?: string | null
          key_problem_at?: string | null
          key_status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          consent_version?: string | null
          gemini_verified_at?: string | null
          key_problem?: string | null
          key_problem_at?: string | null
          key_status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      member_call_contacts: {
        Row: {
          created_at: string
          id: string
          name: string
          phone: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name?: string
          phone: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          phone?: string
          user_id?: string
        }
        Relationships: []
      }
      member_kindle_settings: {
        Row: {
          kindle_email: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          kindle_email: string
          updated_at?: string
          user_id: string
        }
        Update: {
          kindle_email?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      member_video_jobs: {
        Row: {
          billing_transaction_id: string | null
          created_at: string
          error_code: string | null
          estimated_provider_cents: number
          gateway_job_id: string | null
          id: string
          media_id: string | null
          request_key: string
          source: string
          status: string
          updated_at: string
          user_id: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          billing_transaction_id?: string | null
          created_at?: string
          error_code?: string | null
          estimated_provider_cents?: number
          gateway_job_id?: string | null
          id?: string
          media_id?: string | null
          request_key: string
          source: string
          status?: string
          updated_at?: string
          user_id: string
          video_url?: string | null
        }
        Update: {
          billing_transaction_id?: string | null
          created_at?: string
          error_code?: string | null
          estimated_provider_cents?: number
          gateway_job_id?: string | null
          id?: string
          media_id?: string | null
          request_key?: string
          source?: string
          status?: string
          updated_at?: string
          user_id?: string
          video_url?: string | null
        }
        Relationships: []
      }
      memberships: {
        Row: {
          created_at: string
          founder_number: number | null
          kind: string
          monthly_active_until: string | null
          plan: string
          plan_active_until: string | null
          plan_cancel_at_period_end: boolean
          plan_interval: string | null
          plan_period_start: string | null
          plan_status: string | null
          plan_subscription_id: string | null
          stripe_customer_id: string | null
          stripe_founder_session_id: string | null
          stripe_subscription_id: string | null
          trial_ends_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          founder_number?: number | null
          kind?: string
          monthly_active_until?: string | null
          plan?: string
          plan_active_until?: string | null
          plan_cancel_at_period_end?: boolean
          plan_interval?: string | null
          plan_period_start?: string | null
          plan_status?: string | null
          plan_subscription_id?: string | null
          stripe_customer_id?: string | null
          stripe_founder_session_id?: string | null
          stripe_subscription_id?: string | null
          trial_ends_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          founder_number?: number | null
          kind?: string
          monthly_active_until?: string | null
          plan?: string
          plan_active_until?: string | null
          plan_cancel_at_period_end?: boolean
          plan_interval?: string | null
          plan_period_start?: string | null
          plan_status?: string | null
          plan_subscription_id?: string | null
          stripe_customer_id?: string | null
          stripe_founder_session_id?: string | null
          stripe_subscription_id?: string | null
          trial_ends_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      module_publish_prefs: {
        Row: {
          auto_publish: boolean
          created_at: string
          default_shop_enabled: boolean
          default_shop_price_cents: number
          id: string
          module_key: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_publish?: boolean
          created_at?: string
          default_shop_enabled?: boolean
          default_shop_price_cents?: number
          id?: string
          module_key: string
          updated_at?: string
          user_id: string
        }
        Update: {
          auto_publish?: boolean
          created_at?: string
          default_shop_enabled?: boolean
          default_shop_price_cents?: number
          id?: string
          module_key?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      movie_block_payments: {
        Row: {
          amount_cents: number
          block_number: number
          created_at: string | null
          currency: string
          id: string
          paid_at: string | null
          stripe_payment_intent: string | null
          stripe_session_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          block_number: number
          created_at?: string | null
          currency?: string
          id?: string
          paid_at?: string | null
          stripe_payment_intent?: string | null
          stripe_session_id: string
          user_id: string
        }
        Update: {
          amount_cents?: number
          block_number?: number
          created_at?: string | null
          currency?: string
          id?: string
          paid_at?: string | null
          stripe_payment_intent?: string | null
          stripe_session_id?: string
          user_id?: string
        }
        Relationships: []
      }
      movie_character_bible: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          personality: string | null
          project_id: string
          reference_image_url: string | null
          updated_at: string
          user_id: string
          visual_seed: string | null
          voice_id: string | null
          voice_name: string | null
          wardrobe: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          personality?: string | null
          project_id: string
          reference_image_url?: string | null
          updated_at?: string
          user_id: string
          visual_seed?: string | null
          voice_id?: string | null
          voice_name?: string | null
          wardrobe?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          personality?: string | null
          project_id?: string
          reference_image_url?: string | null
          updated_at?: string
          user_id?: string
          visual_seed?: string | null
          voice_id?: string | null
          voice_name?: string | null
          wardrobe?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "movie_character_bible_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "movie_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "movie_character_bible_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "public_movie_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      movie_projects: {
        Row: {
          brief: NonNullable<Json>
          completed_at: string | null
          completed_scenes: number | null
          created_at: string
          creator_display_name: string | null
          director_intent: string | null
          download_count: number
          error_count: number | null
          estimated_cost_cents: number | null
          failed_scenes: number | null
          final_video_url: string | null
          full_script: string | null
          genre: string | null
          id: string
          is_public: boolean
          last_error: string | null
          logline: string | null
          paid_at: string | null
          payment_status: string
          quality_tier: Database["public"]["Enums"]["movie_quality_tier"]
          shop_enabled: boolean
          shop_price_cents: number
          shotstack_render_id: string | null
          shotstack_status: string | null
          spent_cost_cents: number | null
          started_at: string | null
          status: Database["public"]["Enums"]["movie_project_status"]
          stripe_payment_intent: string | null
          stripe_session_id: string | null
          target_duration_minutes: number
          thumbnail_status: string | null
          thumbnail_url: string | null
          title: string
          total_scenes: number | null
          trailer_status: string | null
          trailer_url: string | null
          updated_at: string
          user_id: string
          user_paid_cents: number | null
          view_count: number
          youtube_metadata: Json | null
          youtube_video_id: string | null
          movie_projects_privileged_unchanged: boolean | null
        }
        ComputedFields: "movie_projects_privileged_unchanged"
        Insert: {
          brief?: NonNullable<Json>
          completed_at?: string | null
          completed_scenes?: number | null
          created_at?: string
          creator_display_name?: string | null
          director_intent?: string | null
          download_count?: number
          error_count?: number | null
          estimated_cost_cents?: number | null
          failed_scenes?: number | null
          final_video_url?: string | null
          full_script?: string | null
          genre?: string | null
          id?: string
          is_public?: boolean
          last_error?: string | null
          logline?: string | null
          paid_at?: string | null
          payment_status?: string
          quality_tier?: Database["public"]["Enums"]["movie_quality_tier"]
          shop_enabled?: boolean
          shop_price_cents?: number
          shotstack_render_id?: string | null
          shotstack_status?: string | null
          spent_cost_cents?: number | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["movie_project_status"]
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          target_duration_minutes?: number
          thumbnail_status?: string | null
          thumbnail_url?: string | null
          title?: string
          total_scenes?: number | null
          trailer_status?: string | null
          trailer_url?: string | null
          updated_at?: string
          user_id: string
          user_paid_cents?: number | null
          view_count?: number
          youtube_metadata?: Json | null
          youtube_video_id?: string | null
        }
        Update: {
          brief?: NonNullable<Json>
          completed_at?: string | null
          completed_scenes?: number | null
          created_at?: string
          creator_display_name?: string | null
          director_intent?: string | null
          download_count?: number
          error_count?: number | null
          estimated_cost_cents?: number | null
          failed_scenes?: number | null
          final_video_url?: string | null
          full_script?: string | null
          genre?: string | null
          id?: string
          is_public?: boolean
          last_error?: string | null
          logline?: string | null
          paid_at?: string | null
          payment_status?: string
          quality_tier?: Database["public"]["Enums"]["movie_quality_tier"]
          shop_enabled?: boolean
          shop_price_cents?: number
          shotstack_render_id?: string | null
          shotstack_status?: string | null
          spent_cost_cents?: number | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["movie_project_status"]
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          target_duration_minutes?: number
          thumbnail_status?: string | null
          thumbnail_url?: string | null
          title?: string
          total_scenes?: number | null
          trailer_status?: string | null
          trailer_url?: string | null
          updated_at?: string
          user_id?: string
          user_paid_cents?: number | null
          view_count?: number
          youtube_metadata?: Json | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      movie_render_jobs: {
        Row: {
          attempts: number | null
          completed_at: string | null
          created_at: string
          error_message: string | null
          id: string
          job_type: string
          locked_at: string | null
          locked_by: string | null
          max_attempts: number | null
          payload: Json | null
          priority: number | null
          project_id: string
          provider_state: NonNullable<Json>
          result: Json | null
          scene_id: string | null
          scheduled_for: string
          started_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number | null
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          job_type: string
          locked_at?: string | null
          locked_by?: string | null
          max_attempts?: number | null
          payload?: Json | null
          priority?: number | null
          project_id: string
          provider_state?: NonNullable<Json>
          result?: Json | null
          scene_id?: string | null
          scheduled_for?: string
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attempts?: number | null
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          job_type?: string
          locked_at?: string | null
          locked_by?: string | null
          max_attempts?: number | null
          payload?: Json | null
          priority?: number | null
          project_id?: string
          provider_state?: NonNullable<Json>
          result?: Json | null
          scene_id?: string | null
          scheduled_for?: string
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "movie_render_jobs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "movie_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "movie_render_jobs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "public_movie_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "movie_render_jobs_scene_id_fkey"
            columns: ["scene_id"]
            isOneToOne: false
            referencedRelation: "movie_scenes"
            referencedColumns: ["id"]
          },
        ]
      }
      movie_scenes: {
        Row: {
          audio_url: string | null
          characters: string[] | null
          completed_at: string | null
          created_at: string
          dialogue: Json | null
          duration_seconds: number
          final_scene_url: string | null
          id: string
          last_error: string | null
          lipsync_url: string | null
          location: string | null
          mood: string | null
          music_url: string | null
          project_id: string
          provider_cost_cents: number | null
          retry_count: number | null
          scene_number: number
          script_text: string
          sfx_url: string | null
          started_at: string | null
          status: Database["public"]["Enums"]["movie_scene_status"]
          time_of_day: string | null
          updated_at: string
          user_id: string
          video_1080p_url: string | null
          video_4k_url: string | null
          video_8k_url: string | null
          visual_prompt: string | null
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          characters?: string[] | null
          completed_at?: string | null
          created_at?: string
          dialogue?: Json | null
          duration_seconds?: number
          final_scene_url?: string | null
          id?: string
          last_error?: string | null
          lipsync_url?: string | null
          location?: string | null
          mood?: string | null
          music_url?: string | null
          project_id: string
          provider_cost_cents?: number | null
          retry_count?: number | null
          scene_number: number
          script_text: string
          sfx_url?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["movie_scene_status"]
          time_of_day?: string | null
          updated_at?: string
          user_id: string
          video_1080p_url?: string | null
          video_4k_url?: string | null
          video_8k_url?: string | null
          visual_prompt?: string | null
        }
        Update: {
          audio_url?: string | null
          characters?: string[] | null
          completed_at?: string | null
          created_at?: string
          dialogue?: Json | null
          duration_seconds?: number
          final_scene_url?: string | null
          id?: string
          last_error?: string | null
          lipsync_url?: string | null
          location?: string | null
          mood?: string | null
          music_url?: string | null
          project_id?: string
          provider_cost_cents?: number | null
          retry_count?: number | null
          scene_number?: number
          script_text?: string
          sfx_url?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["movie_scene_status"]
          time_of_day?: string | null
          updated_at?: string
          user_id?: string
          video_1080p_url?: string | null
          video_4k_url?: string | null
          video_8k_url?: string | null
          visual_prompt?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "movie_scenes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "movie_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "movie_scenes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "public_movie_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      movie_story_handoffs: {
        Row: {
          brief: NonNullable<Json>
          created_at: string
          id: string
          opened: boolean
          opened_at: string | null
          source: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brief?: NonNullable<Json>
          created_at?: string
          id?: string
          opened?: boolean
          opened_at?: string | null
          source?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          brief?: NonNullable<Json>
          created_at?: string
          id?: string
          opened?: boolean
          opened_at?: string | null
          source?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      news_alerts: {
        Row: {
          confirmed_at: string
          created_at: string
          expires_at: string
          headline: string
          id: string
          kind: string
          sources: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string
          created_at?: string
          expires_at?: string
          headline: string
          id?: string
          kind: string
          sources?: NonNullable<Json>
        }
        Update: {
          confirmed_at?: string
          created_at?: string
          expires_at?: string
          headline?: string
          id?: string
          kind?: string
          sources?: NonNullable<Json>
        }
        Relationships: []
      }
      news_broadcasts: {
        Row: {
          approved_at: string | null
          created_at: string
          duration_seconds: number | null
          edition_date: string
          error: string | null
          footage_ids: string[]
          id: string
          kind: string
          library_id: string | null
          produced_at: string | null
          published_at: string | null
          script: string
          sources: NonNullable<Json>
          status: string
          story_ids: string[]
          thumbnail_url: string | null
          title: string
          video_path: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          created_at?: string
          duration_seconds?: number | null
          edition_date: string
          error?: string | null
          footage_ids?: string[]
          id?: string
          kind?: string
          library_id?: string | null
          produced_at?: string | null
          published_at?: string | null
          script?: string
          sources?: NonNullable<Json>
          status?: string
          story_ids?: string[]
          thumbnail_url?: string | null
          title: string
          video_path?: string | null
        }
        Update: {
          approved_at?: string | null
          created_at?: string
          duration_seconds?: number | null
          edition_date?: string
          error?: string | null
          footage_ids?: string[]
          id?: string
          kind?: string
          library_id?: string | null
          produced_at?: string | null
          published_at?: string | null
          script?: string
          sources?: NonNullable<Json>
          status?: string
          story_ids?: string[]
          thumbnail_url?: string | null
          title?: string
          video_path?: string | null
        }
        Relationships: []
      }
      news_footage: {
        Row: {
          approval_status: string
          attribution: string | null
          commercial_use: boolean
          copyright_owner: string | null
          created_at: string
          creator: string | null
          editing_allowed: boolean
          embed_url: string | null
          file_path: string | null
          id: string
          licence: string | null
          media_type: string
          media_url: string | null
          notes: string | null
          permission_expiry: string | null
          playback_status: string
          rating: string
          section: string | null
          source_kind: string
          source_org: string | null
          story_id: string | null
          thumbnail_url: string | null
          title: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          approval_status?: string
          attribution?: string | null
          commercial_use?: boolean
          copyright_owner?: string | null
          created_at?: string
          creator?: string | null
          editing_allowed?: boolean
          embed_url?: string | null
          file_path?: string | null
          id?: string
          licence?: string | null
          media_type?: string
          media_url?: string | null
          notes?: string | null
          permission_expiry?: string | null
          playback_status?: string
          rating?: string
          section?: string | null
          source_kind: string
          source_org?: string | null
          story_id?: string | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          url: string
        }
        Update: {
          approval_status?: string
          attribution?: string | null
          commercial_use?: boolean
          copyright_owner?: string | null
          created_at?: string
          creator?: string | null
          editing_allowed?: boolean
          embed_url?: string | null
          file_path?: string | null
          id?: string
          licence?: string | null
          media_type?: string
          media_url?: string | null
          notes?: string | null
          permission_expiry?: string | null
          playback_status?: string
          rating?: string
          section?: string | null
          source_kind?: string
          source_org?: string | null
          story_id?: string | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_footage_story_id_fkey"
            columns: ["story_id"]
            isOneToOne: false
            referencedRelation: "news_stories"
            referencedColumns: ["id"]
          },
        ]
      }
      news_items: {
        Row: {
          extract: string | null
          fetched_at: string
          guid_hash: string
          id: string
          published_at: string | null
          source_id: string
          story_id: string | null
          summary: string | null
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          extract?: string | null
          fetched_at?: string
          guid_hash: string
          id?: string
          published_at?: string | null
          source_id: string
          story_id?: string | null
          summary?: string | null
          title: string
          url: string
        }
        Update: {
          extract?: string | null
          fetched_at?: string
          guid_hash?: string
          id?: string
          published_at?: string | null
          source_id?: string
          story_id?: string | null
          summary?: string | null
          title?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_items_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "news_sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_items_story_id_fkey"
            columns: ["story_id"]
            isOneToOne: false
            referencedRelation: "news_stories"
            referencedColumns: ["id"]
          },
        ]
      }
      news_runs: {
        Row: {
          detail: NonNullable<Json>
          error: string | null
          finished_at: string | null
          id: string
          started_at: string
          status: string
          step: string
          trigger: string
        }
        ComputedFields: never
        Insert: {
          detail?: NonNullable<Json>
          error?: string | null
          finished_at?: string | null
          id?: string
          started_at?: string
          status?: string
          step: string
          trigger?: string
        }
        Update: {
          detail?: NonNullable<Json>
          error?: string | null
          finished_at?: string | null
          id?: string
          started_at?: string
          status?: string
          step?: string
          trigger?: string
        }
        Relationships: []
      }
      news_settings: {
        Row: {
          au_share: number
          auto_pipeline: boolean
          breaking_priority: boolean
          categories: string[]
          duration_minutes: number
          id: number
          last_daily_steps: NonNullable<Json>
          lock_until: string | null
          mode: string
          pipeline_daily_cap: number
          story_count: number
          timezone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          au_share?: number
          auto_pipeline?: boolean
          breaking_priority?: boolean
          categories?: string[]
          duration_minutes?: number
          id?: number
          last_daily_steps?: NonNullable<Json>
          lock_until?: string | null
          mode?: string
          pipeline_daily_cap?: number
          story_count?: number
          timezone?: string
          updated_at?: string
        }
        Update: {
          au_share?: number
          auto_pipeline?: boolean
          breaking_priority?: boolean
          categories?: string[]
          duration_minutes?: number
          id?: number
          last_daily_steps?: NonNullable<Json>
          lock_until?: string | null
          mode?: string
          pipeline_daily_cap?: number
          story_count?: number
          timezone?: string
          updated_at?: string
        }
        Relationships: []
      }
      news_sources: {
        Row: {
          category: string
          created_at: string
          enabled: boolean
          id: string
          items_last: number
          kind: string
          last_error: string | null
          last_ok_at: string | null
          last_scan_at: string | null
          last_status: string
          name: string
          publisher_type: string
          region: string
          url: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          enabled?: boolean
          id?: string
          items_last?: number
          kind?: string
          last_error?: string | null
          last_ok_at?: string | null
          last_scan_at?: string | null
          last_status?: string
          name: string
          publisher_type?: string
          region?: string
          url: string
        }
        Update: {
          category?: string
          created_at?: string
          enabled?: boolean
          id?: string
          items_last?: number
          kind?: string
          last_error?: string | null
          last_ok_at?: string | null
          last_scan_at?: string | null
          last_status?: string
          name?: string
          publisher_type?: string
          region?: string
          url?: string
        }
        Relationships: []
      }
      news_stories: {
        Row: {
          analysed_at: string | null
          broadcast_count: number
          category: string
          cluster_key: string
          conflicts: string | null
          content_checked: Json | null
          first_seen: string
          footage_terms: string | null
          headline: string
          id: string
          importance: number
          is_breaking: boolean
          last_broadcast_at: string | null
          last_updated: string
          official_count: number
          production_attempts: number
          production_error: string | null
          production_status: string
          production_updated_at: string | null
          public_at: string | null
          region: string
          script_sections: Json | null
          source_count: number
          status: string
          summary: string | null
          update_count: number
          verification: string
        }
        ComputedFields: never
        Insert: {
          analysed_at?: string | null
          broadcast_count?: number
          category?: string
          cluster_key: string
          conflicts?: string | null
          content_checked?: Json | null
          first_seen?: string
          footage_terms?: string | null
          headline: string
          id?: string
          importance?: number
          is_breaking?: boolean
          last_broadcast_at?: string | null
          last_updated?: string
          official_count?: number
          production_attempts?: number
          production_error?: string | null
          production_status?: string
          production_updated_at?: string | null
          public_at?: string | null
          region?: string
          script_sections?: Json | null
          source_count?: number
          status?: string
          summary?: string | null
          update_count?: number
          verification?: string
        }
        Update: {
          analysed_at?: string | null
          broadcast_count?: number
          category?: string
          cluster_key?: string
          conflicts?: string | null
          content_checked?: Json | null
          first_seen?: string
          footage_terms?: string | null
          headline?: string
          id?: string
          importance?: number
          is_breaking?: boolean
          last_broadcast_at?: string | null
          last_updated?: string
          official_count?: number
          production_attempts?: number
          production_error?: string | null
          production_status?: string
          production_updated_at?: string | null
          public_at?: string | null
          region?: string
          script_sections?: Json | null
          source_count?: number
          status?: string
          summary?: string | null
          update_count?: number
          verification?: string
        }
        Relationships: []
      }
      operation_claims: {
        Row: {
          created_at: string
          id: string
          request_key: string
          result: NonNullable<Json>
          service: string
          state: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          request_key: string
          result?: NonNullable<Json>
          service: string
          state?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          request_key?: string
          result?: NonNullable<Json>
          service?: string
          state?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      oracle_chat_usage: {
        Row: {
          created_at: string
          id: string
          message_count: number
          updated_at: string
          usage_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message_count?: number
          updated_at?: string
          usage_date?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message_count?: number
          updated_at?: string
          usage_date?: string
          user_id?: string
        }
        Relationships: []
      }
      oracle_clips: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          duration_seconds: number | null
          id: string
          is_published: boolean
          poster_url: string | null
          published_at: string
          title: string
          updated_at: string
          video_url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          duration_seconds?: number | null
          id?: string
          is_published?: boolean
          poster_url?: string | null
          published_at?: string
          title: string
          updated_at?: string
          video_url: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          duration_seconds?: number | null
          id?: string
          is_published?: boolean
          poster_url?: string | null
          published_at?: string
          title?: string
          updated_at?: string
          video_url?: string
        }
        Relationships: []
      }
      oracle_memories: {
        Row: {
          content: string
          context: string | null
          created_at: string
          id: string
          importance: number
          memory_type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          context?: string | null
          created_at?: string
          id?: string
          importance?: number
          memory_type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          context?: string | null
          created_at?: string
          id?: string
          importance?: number
          memory_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      page_views: {
        Row: {
          created_at: string
          id: string
          page: string
          referrer: string | null
          user_agent: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          page?: string
          referrer?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          page?: string
          referrer?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: []
      }
      payout_requests: {
        Row: {
          admin_note: string | null
          amount_cents: number
          created_at: string
          destination: string
          id: string
          method: string
          processed_at: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          amount_cents: number
          created_at?: string
          destination: string
          id?: string
          method?: string
          processed_at?: string | null
          status?: string
          user_id: string
        }
        Update: {
          admin_note?: string | null
          amount_cents?: number
          created_at?: string
          destination?: string
          id?: string
          method?: string
          processed_at?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      personal_plugin_runs: {
        Row: {
          created_at: string
          id: string
          plugin_id: string
          result: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          plugin_id: string
          result?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          plugin_id?: string
          result?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "personal_plugin_runs_plugin_id_fkey"
            columns: ["plugin_id"]
            isOneToOne: false
            referencedRelation: "personal_plugins"
            referencedColumns: ["id"]
          },
        ]
      }
      personal_plugins: {
        Row: {
          auth_header: string
          auth_method: string
          created_at: string
          description: string
          enabled: boolean
          endpoint_ciphertext: string
          id: string
          key_ciphertext: string | null
          kind: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth_header?: string
          auth_method?: string
          created_at?: string
          description?: string
          enabled?: boolean
          endpoint_ciphertext: string
          id?: string
          key_ciphertext?: string | null
          kind: string
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          auth_header?: string
          auth_method?: string
          created_at?: string
          description?: string
          enabled?: boolean
          endpoint_ciphertext?: string
          id?: string
          key_ciphertext?: string | null
          kind?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      photography_templates: {
        Row: {
          created_at: string
          filter: string | null
          id: string
          mode: string
          name: string
          prompt: string
          social_platform: string | null
          thumbnail_url: string | null
          updated_at: string
          user_id: string
          watermark_config: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filter?: string | null
          id?: string
          mode?: string
          name: string
          prompt: string
          social_platform?: string | null
          thumbnail_url?: string | null
          updated_at?: string
          user_id: string
          watermark_config?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          filter?: string | null
          id?: string
          mode?: string
          name?: string
          prompt?: string
          social_platform?: string | null
          thumbnail_url?: string | null
          updated_at?: string
          user_id?: string
          watermark_config?: NonNullable<Json>
        }
        Relationships: []
      }
      pitch_projects: {
        Row: {
          audit: Json | null
          business_name: string | null
          business_url: string
          contacts: Json | null
          created_at: string
          deck: Json | null
          demo_enabled: boolean
          demo_expires_at: string | null
          demo_html: string | null
          demo_last_viewed_at: string | null
          demo_token: string | null
          demo_views: number
          email: Json | null
          id: string
          offer_price: string | null
          owner_id: string
          reviews: Json | null
          snapshot: Json | null
          status: string
          step: string | null
          step_error: string | null
          step_started_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audit?: Json | null
          business_name?: string | null
          business_url: string
          contacts?: Json | null
          created_at?: string
          deck?: Json | null
          demo_enabled?: boolean
          demo_expires_at?: string | null
          demo_html?: string | null
          demo_last_viewed_at?: string | null
          demo_token?: string | null
          demo_views?: number
          email?: Json | null
          id?: string
          offer_price?: string | null
          owner_id: string
          reviews?: Json | null
          snapshot?: Json | null
          status?: string
          step?: string | null
          step_error?: string | null
          step_started_at?: string | null
          updated_at?: string
        }
        Update: {
          audit?: Json | null
          business_name?: string | null
          business_url?: string
          contacts?: Json | null
          created_at?: string
          deck?: Json | null
          demo_enabled?: boolean
          demo_expires_at?: string | null
          demo_html?: string | null
          demo_last_viewed_at?: string | null
          demo_token?: string | null
          demo_views?: number
          email?: Json | null
          id?: string
          offer_price?: string | null
          owner_id?: string
          reviews?: Json | null
          snapshot?: Json | null
          status?: string
          step?: string | null
          step_error?: string | null
          step_started_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      plan_credit_grants: {
        Row: {
          amount_cents: number
          created_at: string
          grant_key: string
          id: string
          plan: string
          transaction_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          created_at?: string
          grant_key: string
          id?: string
          plan: string
          transaction_id?: string | null
          user_id: string
        }
        Update: {
          amount_cents?: number
          created_at?: string
          grant_key?: string
          id?: string
          plan?: string
          transaction_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          date_of_birth: string | null
          display_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_of_birth?: string | null
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          date_of_birth?: string | null
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      racing_accuracy: {
        Row: {
          brier_score: number | null
          computed_at: string
          exacta_hit: boolean | null
          id: string
          log_loss: number | null
          prediction_id: string
          race_id: string
          rank_correlation: number | null
          scenario: string
          top2_hit: boolean | null
          top3_hit: boolean | null
          winner_hit: boolean | null
        }
        ComputedFields: never
        Insert: {
          brier_score?: number | null
          computed_at?: string
          exacta_hit?: boolean | null
          id?: string
          log_loss?: number | null
          prediction_id: string
          race_id: string
          rank_correlation?: number | null
          scenario?: string
          top2_hit?: boolean | null
          top3_hit?: boolean | null
          winner_hit?: boolean | null
        }
        Update: {
          brier_score?: number | null
          computed_at?: string
          exacta_hit?: boolean | null
          id?: string
          log_loss?: number | null
          prediction_id?: string
          race_id?: string
          rank_correlation?: number | null
          scenario?: string
          top2_hit?: boolean | null
          top3_hit?: boolean | null
          winner_hit?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "racing_accuracy_prediction_id_fkey"
            columns: ["prediction_id"]
            isOneToOne: true
            referencedRelation: "racing_predictions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_accuracy_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "racing_races"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_audit_log: {
        Row: {
          action: string
          actor: string
          created_at: string
          detail: NonNullable<Json>
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor: string
          created_at?: string
          detail?: NonNullable<Json>
          id?: string
        }
        Update: {
          action?: string
          actor?: string
          created_at?: string
          detail?: NonNullable<Json>
          id?: string
        }
        Relationships: []
      }
      racing_broadcasts: {
        Row: {
          broadcast_date: string
          channel: string
          created_at: string
          id: string
          network: string
          platform: string | null
          race_code: string
          race_numbers: number[]
          racecourse_id: string
          source: string
          source_url: string | null
          starts_at: string | null
          status: string
          updated_at: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          broadcast_date: string
          channel: string
          created_at?: string
          id?: string
          network: string
          platform?: string | null
          race_code?: string
          race_numbers?: number[]
          racecourse_id: string
          source?: string
          source_url?: string | null
          starts_at?: string | null
          status?: string
          updated_at?: string
          verified?: boolean
        }
        Update: {
          broadcast_date?: string
          channel?: string
          created_at?: string
          id?: string
          network?: string
          platform?: string | null
          race_code?: string
          race_numbers?: number[]
          racecourse_id?: string
          source?: string
          source_url?: string | null
          starts_at?: string | null
          status?: string
          updated_at?: string
          verified?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "racing_broadcasts_racecourse_id_fkey"
            columns: ["racecourse_id"]
            isOneToOne: false
            referencedRelation: "racing_racecourses"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_countries: {
        Row: {
          code: string
          created_at: string
          data_notes: string | null
          name: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          data_notes?: string | null
          name: string
        }
        Update: {
          code?: string
          created_at?: string
          data_notes?: string | null
          name?: string
        }
        Relationships: []
      }
      racing_daily_reports: {
        Row: {
          coverage: NonNullable<Json>
          created_at: string
          data_retrieved_at: string | null
          finished_at: string | null
          id: string
          meetings_analysed: number
          model_version: string | null
          problems: NonNullable<Json>
          qualifying_races: number
          qualifying_selections: number
          races_analysed: number
          report_date: string
          settings_snapshot: NonNullable<Json>
          skipped_races: number
          started_at: string
          status: string
          trigger: string
        }
        ComputedFields: never
        Insert: {
          coverage?: NonNullable<Json>
          created_at?: string
          data_retrieved_at?: string | null
          finished_at?: string | null
          id?: string
          meetings_analysed?: number
          model_version?: string | null
          problems?: NonNullable<Json>
          qualifying_races?: number
          qualifying_selections?: number
          races_analysed?: number
          report_date: string
          settings_snapshot?: NonNullable<Json>
          skipped_races?: number
          started_at?: string
          status?: string
          trigger?: string
        }
        Update: {
          coverage?: NonNullable<Json>
          created_at?: string
          data_retrieved_at?: string | null
          finished_at?: string | null
          id?: string
          meetings_analysed?: number
          model_version?: string | null
          problems?: NonNullable<Json>
          qualifying_races?: number
          qualifying_selections?: number
          races_analysed?: number
          report_date?: string
          settings_snapshot?: NonNullable<Json>
          skipped_races?: number
          started_at?: string
          status?: string
          trigger?: string
        }
        Relationships: []
      }
      racing_engine_assessments: {
        Row: {
          assessment: NonNullable<Json>
          created_at: string
          data_quality: number | null
          engine: string
          evidence_cutoff: string
          id: string
          model_version: string | null
          race_id: string
          runner_id: string | null
        }
        ComputedFields: never
        Insert: {
          assessment?: NonNullable<Json>
          created_at?: string
          data_quality?: number | null
          engine: string
          evidence_cutoff?: string
          id?: string
          model_version?: string | null
          race_id: string
          runner_id?: string | null
        }
        Update: {
          assessment?: NonNullable<Json>
          created_at?: string
          data_quality?: number | null
          engine?: string
          evidence_cutoff?: string
          id?: string
          model_version?: string | null
          race_id?: string
          runner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "racing_engine_assessments_model_version_fkey"
            columns: ["model_version"]
            isOneToOne: false
            referencedRelation: "racing_model_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_engine_assessments_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "racing_races"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_engine_assessments_runner_id_fkey"
            columns: ["runner_id"]
            isOneToOne: false
            referencedRelation: "racing_runners"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_engine_runs: {
        Row: {
          detail: NonNullable<Json>
          engine: string
          error: string | null
          finished_at: string | null
          id: string
          progress: number
          started_at: string
          status: string
          task: string | null
          trigger: string
        }
        ComputedFields: never
        Insert: {
          detail?: NonNullable<Json>
          engine: string
          error?: string | null
          finished_at?: string | null
          id?: string
          progress?: number
          started_at?: string
          status: string
          task?: string | null
          trigger?: string
        }
        Update: {
          detail?: NonNullable<Json>
          engine?: string
          error?: string | null
          finished_at?: string | null
          id?: string
          progress?: number
          started_at?: string
          status?: string
          task?: string | null
          trigger?: string
        }
        Relationships: []
      }
      racing_horses: {
        Row: {
          aliases: NonNullable<Json>
          breeder: string | null
          colour: string | null
          country_code: string | null
          created_at: string
          dam: string | null
          dam_sire: string | null
          external_ids: NonNullable<Json>
          foaled: string | null
          id: string
          name: string
          sex: string | null
          sire: string | null
        }
        ComputedFields: never
        Insert: {
          aliases?: NonNullable<Json>
          breeder?: string | null
          colour?: string | null
          country_code?: string | null
          created_at?: string
          dam?: string | null
          dam_sire?: string | null
          external_ids?: NonNullable<Json>
          foaled?: string | null
          id?: string
          name: string
          sex?: string | null
          sire?: string | null
        }
        Update: {
          aliases?: NonNullable<Json>
          breeder?: string | null
          colour?: string | null
          country_code?: string | null
          created_at?: string
          dam?: string | null
          dam_sire?: string | null
          external_ids?: NonNullable<Json>
          foaled?: string | null
          id?: string
          name?: string
          sex?: string | null
          sire?: string | null
        }
        Relationships: []
      }
      racing_jobs: {
        Row: {
          attempts: number
          due_at: string
          finished_at: string | null
          id: string
          kind: string
          last_error: string | null
          race_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          due_at: string
          finished_at?: string | null
          id?: string
          kind: string
          last_error?: string | null
          race_id: string
          status?: string
        }
        Update: {
          attempts?: number
          due_at?: string
          finished_at?: string | null
          id?: string
          kind?: string
          last_error?: string | null
          race_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "racing_jobs_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "racing_races"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_jockeys: {
        Row: {
          country_code: string | null
          created_at: string
          external_ids: NonNullable<Json>
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          country_code?: string | null
          created_at?: string
          external_ids?: NonNullable<Json>
          id?: string
          name: string
        }
        Update: {
          country_code?: string | null
          created_at?: string
          external_ids?: NonNullable<Json>
          id?: string
          name?: string
        }
        Relationships: []
      }
      racing_meetings: {
        Row: {
          created_at: string
          external_id: string | null
          id: string
          meeting_date: string
          provider_id: string | null
          racecourse_id: string
          rail_position: string | null
          status: string
          track_rating: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          external_id?: string | null
          id?: string
          meeting_date: string
          provider_id?: string | null
          racecourse_id: string
          rail_position?: string | null
          status?: string
          track_rating?: string | null
        }
        Update: {
          created_at?: string
          external_id?: string | null
          id?: string
          meeting_date?: string
          provider_id?: string | null
          racecourse_id?: string
          rail_position?: string | null
          status?: string
          track_rating?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "racing_meetings_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "racing_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_meetings_racecourse_id_fkey"
            columns: ["racecourse_id"]
            isOneToOne: false
            referencedRelation: "racing_racecourses"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_model_versions: {
        Row: {
          created_at: string
          description: string
          id: string
          method: string
          parameters: NonNullable<Json>
          scenario: string | null
          status: string
          test_metrics: NonNullable<Json>
          trained_at: string | null
          validated_metrics: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id: string
          method: string
          parameters?: NonNullable<Json>
          scenario?: string | null
          status?: string
          test_metrics?: NonNullable<Json>
          trained_at?: string | null
          validated_metrics?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          method?: string
          parameters?: NonNullable<Json>
          scenario?: string | null
          status?: string
          test_metrics?: NonNullable<Json>
          trained_at?: string | null
          validated_metrics?: NonNullable<Json>
        }
        Relationships: []
      }
      racing_notifications: {
        Row: {
          body: string | null
          created_at: string
          dedupe_key: string
          id: string
          kind: string
          race_id: string | null
          read_at: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          dedupe_key: string
          id?: string
          kind: string
          race_id?: string | null
          read_at?: string | null
          title: string
        }
        Update: {
          body?: string | null
          created_at?: string
          dedupe_key?: string
          id?: string
          kind?: string
          race_id?: string | null
          read_at?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "racing_notifications_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "racing_races"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_performances: {
        Row: {
          barrier: number | null
          created_at: string
          distance_m: number | null
          field_size: number | null
          finish_position: number | null
          horse_id: string
          id: string
          jockey_id: string | null
          margin_lengths: number | null
          race_class: string | null
          race_date: string
          race_time_s: number | null
          racecourse_id: string | null
          sectionals: NonNullable<Json>
          source_provider: string | null
          surface: string | null
          track_rating: string | null
          trainer_id: string | null
          verified: boolean
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          barrier?: number | null
          created_at?: string
          distance_m?: number | null
          field_size?: number | null
          finish_position?: number | null
          horse_id: string
          id?: string
          jockey_id?: string | null
          margin_lengths?: number | null
          race_class?: string | null
          race_date: string
          race_time_s?: number | null
          racecourse_id?: string | null
          sectionals?: NonNullable<Json>
          source_provider?: string | null
          surface?: string | null
          track_rating?: string | null
          trainer_id?: string | null
          verified?: boolean
          weight_kg?: number | null
        }
        Update: {
          barrier?: number | null
          created_at?: string
          distance_m?: number | null
          field_size?: number | null
          finish_position?: number | null
          horse_id?: string
          id?: string
          jockey_id?: string | null
          margin_lengths?: number | null
          race_class?: string | null
          race_date?: string
          race_time_s?: number | null
          racecourse_id?: string | null
          sectionals?: NonNullable<Json>
          source_provider?: string | null
          surface?: string | null
          track_rating?: string | null
          trainer_id?: string | null
          verified?: boolean
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "racing_performances_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "racing_horses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_performances_jockey_id_fkey"
            columns: ["jockey_id"]
            isOneToOne: false
            referencedRelation: "racing_jockeys"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_performances_racecourse_id_fkey"
            columns: ["racecourse_id"]
            isOneToOne: false
            referencedRelation: "racing_racecourses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_performances_source_provider_fkey"
            columns: ["source_provider"]
            isOneToOne: false
            referencedRelation: "racing_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_performances_trainer_id_fkey"
            columns: ["trainer_id"]
            isOneToOne: false
            referencedRelation: "racing_trainers"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_prediction_rankings: {
        Row: {
          id: string
          p_top2: number | null
          p_top3: number | null
          p_top4: number | null
          p_win: number | null
          predicted_rank: number
          prediction_id: string
          runner_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          p_top2?: number | null
          p_top3?: number | null
          p_top4?: number | null
          p_win?: number | null
          predicted_rank: number
          prediction_id: string
          runner_id: string
        }
        Update: {
          id?: string
          p_top2?: number | null
          p_top3?: number | null
          p_top4?: number | null
          p_win?: number | null
          predicted_rank?: number
          prediction_id?: string
          runner_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "racing_prediction_rankings_prediction_id_fkey"
            columns: ["prediction_id"]
            isOneToOne: false
            referencedRelation: "racing_predictions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_prediction_rankings_runner_id_fkey"
            columns: ["runner_id"]
            isOneToOne: false
            referencedRelation: "racing_runners"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_predictions: {
        Row: {
          analytical_confidence: number | null
          created_at: string
          evidence_cutoff: string
          explanation: string | null
          id: string
          limitations: string | null
          locked_at: string | null
          model_version: string
          race_id: string
          scenario: string
          stage: string
          status: string
        }
        ComputedFields: never
        Insert: {
          analytical_confidence?: number | null
          created_at?: string
          evidence_cutoff: string
          explanation?: string | null
          id?: string
          limitations?: string | null
          locked_at?: string | null
          model_version: string
          race_id: string
          scenario?: string
          stage: string
          status?: string
        }
        Update: {
          analytical_confidence?: number | null
          created_at?: string
          evidence_cutoff?: string
          explanation?: string | null
          id?: string
          limitations?: string | null
          locked_at?: string | null
          model_version?: string
          race_id?: string
          scenario?: string
          stage?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "racing_predictions_model_version_fkey"
            columns: ["model_version"]
            isOneToOne: false
            referencedRelation: "racing_model_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_predictions_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "racing_races"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_provider_credentials: {
        Row: {
          provider_id: string
          secret_values: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          provider_id: string
          secret_values?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          provider_id?: string
          secret_values?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "racing_provider_credentials_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: true
            referencedRelation: "racing_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_providers: {
        Row: {
          adapter_ready: boolean
          category: string
          coverage: string[]
          credential_fields: string[]
          docs_url: string | null
          id: string
          last_checked_at: string | null
          last_error: string | null
          last_success_at: string | null
          missing_permissions: string | null
          name: string
          notes: string | null
          provides: string[]
          rate_limit: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          adapter_ready?: boolean
          category: string
          coverage?: string[]
          credential_fields?: string[]
          docs_url?: string | null
          id: string
          last_checked_at?: string | null
          last_error?: string | null
          last_success_at?: string | null
          missing_permissions?: string | null
          name: string
          notes?: string | null
          provides?: string[]
          rate_limit?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          adapter_ready?: boolean
          category?: string
          coverage?: string[]
          credential_fields?: string[]
          docs_url?: string | null
          id?: string
          last_checked_at?: string | null
          last_error?: string | null
          last_success_at?: string | null
          missing_permissions?: string | null
          name?: string
          notes?: string | null
          provides?: string[]
          rate_limit?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      racing_racecourses: {
        Row: {
          country_code: string
          created_at: string
          external_ids: NonNullable<Json>
          id: string
          latitude: number | null
          longitude: number | null
          name: string
          region: string | null
          surface: string | null
          timezone: string | null
        }
        ComputedFields: never
        Insert: {
          country_code: string
          created_at?: string
          external_ids?: NonNullable<Json>
          id?: string
          latitude?: number | null
          longitude?: number | null
          name: string
          region?: string | null
          surface?: string | null
          timezone?: string | null
        }
        Update: {
          country_code?: string
          created_at?: string
          external_ids?: NonNullable<Json>
          id?: string
          latitude?: number | null
          longitude?: number | null
          name?: string
          region?: string | null
          surface?: string | null
          timezone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "racing_racecourses_country_code_fkey"
            columns: ["country_code"]
            isOneToOne: false
            referencedRelation: "racing_countries"
            referencedColumns: ["code"]
          },
        ]
      }
      racing_races: {
        Row: {
          created_at: string
          data_completeness: number | null
          distance_m: number | null
          external_id: string | null
          has_paddock_video: boolean
          has_training_video: boolean
          id: string
          meeting_id: string
          name: string | null
          parade_time_utc: string | null
          prize_money: number | null
          provider_id: string | null
          race_class: string | null
          race_code: string
          race_number: number
          runners_count: number | null
          selected: boolean
          start_time_local: string | null
          start_time_utc: string
          status: string
          suitability_reasons: NonNullable<Json>
          suitability_score: number | null
          surface: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_completeness?: number | null
          distance_m?: number | null
          external_id?: string | null
          has_paddock_video?: boolean
          has_training_video?: boolean
          id?: string
          meeting_id: string
          name?: string | null
          parade_time_utc?: string | null
          prize_money?: number | null
          provider_id?: string | null
          race_class?: string | null
          race_code?: string
          race_number: number
          runners_count?: number | null
          selected?: boolean
          start_time_local?: string | null
          start_time_utc: string
          status?: string
          suitability_reasons?: NonNullable<Json>
          suitability_score?: number | null
          surface?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          data_completeness?: number | null
          distance_m?: number | null
          external_id?: string | null
          has_paddock_video?: boolean
          has_training_video?: boolean
          id?: string
          meeting_id?: string
          name?: string | null
          parade_time_utc?: string | null
          prize_money?: number | null
          provider_id?: string | null
          race_class?: string | null
          race_code?: string
          race_number?: number
          runners_count?: number | null
          selected?: boolean
          start_time_local?: string | null
          start_time_utc?: string
          status?: string
          suitability_reasons?: NonNullable<Json>
          suitability_score?: number | null
          surface?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "racing_races_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "racing_meetings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_races_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "racing_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_results: {
        Row: {
          official_order: NonNullable<Json>
          race_id: string
          source_provider: string | null
          verified_at: string
        }
        ComputedFields: never
        Insert: {
          official_order: NonNullable<Json>
          race_id: string
          source_provider?: string | null
          verified_at?: string
        }
        Update: {
          official_order?: NonNullable<Json>
          race_id?: string
          source_provider?: string | null
          verified_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "racing_results_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: true
            referencedRelation: "racing_races"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_results_source_provider_fkey"
            columns: ["source_provider"]
            isOneToOne: false
            referencedRelation: "racing_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_runners: {
        Row: {
          barrier: number | null
          horse_id: string
          id: string
          jockey_id: string | null
          odds: NonNullable<Json>
          race_id: string
          saddlecloth: number | null
          scratched: boolean
          trainer_id: string | null
          updated_at: string
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          barrier?: number | null
          horse_id: string
          id?: string
          jockey_id?: string | null
          odds?: NonNullable<Json>
          race_id: string
          saddlecloth?: number | null
          scratched?: boolean
          trainer_id?: string | null
          updated_at?: string
          weight_kg?: number | null
        }
        Update: {
          barrier?: number | null
          horse_id?: string
          id?: string
          jockey_id?: string | null
          odds?: NonNullable<Json>
          race_id?: string
          saddlecloth?: number | null
          scratched?: boolean
          trainer_id?: string | null
          updated_at?: string
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "racing_runners_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "racing_horses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_runners_jockey_id_fkey"
            columns: ["jockey_id"]
            isOneToOne: false
            referencedRelation: "racing_jockeys"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_runners_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "racing_races"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_runners_trainer_id_fkey"
            columns: ["trainer_id"]
            isOneToOne: false
            referencedRelation: "racing_trainers"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_selection_decisions: {
        Row: {
          confidence: number | null
          created_at: string
          decided_at: string
          decision: string
          expected_value: number | null
          finish_position: number | null
          horse_name: string | null
          id: string
          implied_prob: number | null
          is_backtest: boolean
          jockey_id: string | null
          latest_odds: number | null
          latest_odds_at: string | null
          market_prob: number | null
          min_odds_applied: number
          model_version: string | null
          odds_at_decision: number | null
          odds_kind: string
          odds_source: string | null
          oracle_prob: number | null
          payout: number | null
          prediction_id: string | null
          profit: number | null
          race_id: string
          race_number: number | null
          race_start_utc: string | null
          reasons: string[]
          report_id: string | null
          runner_id: string
          settled_at: string | null
          starting_price: number | null
          venue: string | null
          withdrawn_at: string | null
          withdrawn_reason: string | null
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          created_at?: string
          decided_at?: string
          decision: string
          expected_value?: number | null
          finish_position?: number | null
          horse_name?: string | null
          id?: string
          implied_prob?: number | null
          is_backtest?: boolean
          jockey_id?: string | null
          latest_odds?: number | null
          latest_odds_at?: string | null
          market_prob?: number | null
          min_odds_applied?: number
          model_version?: string | null
          odds_at_decision?: number | null
          odds_kind?: string
          odds_source?: string | null
          oracle_prob?: number | null
          payout?: number | null
          prediction_id?: string | null
          profit?: number | null
          race_id: string
          race_number?: number | null
          race_start_utc?: string | null
          reasons?: string[]
          report_id?: string | null
          runner_id: string
          settled_at?: string | null
          starting_price?: number | null
          venue?: string | null
          withdrawn_at?: string | null
          withdrawn_reason?: string | null
        }
        Update: {
          confidence?: number | null
          created_at?: string
          decided_at?: string
          decision?: string
          expected_value?: number | null
          finish_position?: number | null
          horse_name?: string | null
          id?: string
          implied_prob?: number | null
          is_backtest?: boolean
          jockey_id?: string | null
          latest_odds?: number | null
          latest_odds_at?: string | null
          market_prob?: number | null
          min_odds_applied?: number
          model_version?: string | null
          odds_at_decision?: number | null
          odds_kind?: string
          odds_source?: string | null
          oracle_prob?: number | null
          payout?: number | null
          prediction_id?: string | null
          profit?: number | null
          race_id?: string
          race_number?: number | null
          race_start_utc?: string | null
          reasons?: string[]
          report_id?: string | null
          runner_id?: string
          settled_at?: string | null
          starting_price?: number | null
          venue?: string | null
          withdrawn_at?: string | null
          withdrawn_reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "racing_selection_decisions_prediction_id_fkey"
            columns: ["prediction_id"]
            isOneToOne: false
            referencedRelation: "racing_predictions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_selection_decisions_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "racing_races"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_selection_decisions_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "racing_daily_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_selection_decisions_runner_id_fkey"
            columns: ["runner_id"]
            isOneToOne: false
            referencedRelation: "racing_runners"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_settings: {
        Row: {
          automation_enabled: boolean
          betting_deduction_pct: number
          controller_lock_until: string | null
          custom_count: number
          daily_scan_time: string
          display_timezone: string
          id: number
          min_confidence: number
          min_expected_value: number
          min_win_odds: number
          notification_prefs: NonNullable<Json>
          odds_refresh_minutes: number
          parade_lead_minutes: number
          selection_mode: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          automation_enabled?: boolean
          betting_deduction_pct?: number
          controller_lock_until?: string | null
          custom_count?: number
          daily_scan_time?: string
          display_timezone?: string
          id?: number
          min_confidence?: number
          min_expected_value?: number
          min_win_odds?: number
          notification_prefs?: NonNullable<Json>
          odds_refresh_minutes?: number
          parade_lead_minutes?: number
          selection_mode?: string
          updated_at?: string
        }
        Update: {
          automation_enabled?: boolean
          betting_deduction_pct?: number
          controller_lock_until?: string | null
          custom_count?: number
          daily_scan_time?: string
          display_timezone?: string
          id?: number
          min_confidence?: number
          min_expected_value?: number
          min_win_odds?: number
          notification_prefs?: NonNullable<Json>
          odds_refresh_minutes?: number
          parade_lead_minutes?: number
          selection_mode?: string
          updated_at?: string
        }
        Relationships: []
      }
      racing_trainers: {
        Row: {
          country_code: string | null
          created_at: string
          external_ids: NonNullable<Json>
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          country_code?: string | null
          created_at?: string
          external_ids?: NonNullable<Json>
          id?: string
          name: string
        }
        Update: {
          country_code?: string | null
          created_at?: string
          external_ids?: NonNullable<Json>
          id?: string
          name?: string
        }
        Relationships: []
      }
      racing_video_sources: {
        Row: {
          created_at: string
          horse_id: string | null
          id: string
          identification_confidence: number | null
          kind: string
          licence_note: string | null
          provider_id: string | null
          quality: string | null
          race_id: string | null
          recorded_at: string | null
          source_url: string | null
          storage_path: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          horse_id?: string | null
          id?: string
          identification_confidence?: number | null
          kind: string
          licence_note?: string | null
          provider_id?: string | null
          quality?: string | null
          race_id?: string | null
          recorded_at?: string | null
          source_url?: string | null
          storage_path?: string | null
        }
        Update: {
          created_at?: string
          horse_id?: string | null
          id?: string
          identification_confidence?: number | null
          kind?: string
          licence_note?: string | null
          provider_id?: string | null
          quality?: string | null
          race_id?: string | null
          recorded_at?: string | null
          source_url?: string | null
          storage_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "racing_video_sources_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "racing_horses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_video_sources_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "racing_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_video_sources_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "racing_races"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_visual_observations: {
        Row: {
          ai_interpretation: string | null
          available: boolean
          confidence: number | null
          created_at: string
          horse_id: string | null
          id: string
          objective_measures: NonNullable<Json>
          observed_at: string | null
          race_id: string | null
          video_id: string | null
        }
        ComputedFields: never
        Insert: {
          ai_interpretation?: string | null
          available?: boolean
          confidence?: number | null
          created_at?: string
          horse_id?: string | null
          id?: string
          objective_measures?: NonNullable<Json>
          observed_at?: string | null
          race_id?: string | null
          video_id?: string | null
        }
        Update: {
          ai_interpretation?: string | null
          available?: boolean
          confidence?: number | null
          created_at?: string
          horse_id?: string | null
          id?: string
          objective_measures?: NonNullable<Json>
          observed_at?: string | null
          race_id?: string | null
          video_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "racing_visual_observations_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "racing_horses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_visual_observations_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "racing_races"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_visual_observations_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "racing_video_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      racing_weather_observations: {
        Row: {
          created_at: string
          humidity_pct: number | null
          id: string
          kind: string
          observed_for: string
          racecourse_id: string
          rain_mm: number | null
          raw: NonNullable<Json>
          source: string
          temperature_c: number | null
          track_rating: string | null
          wind_direction_deg: number | null
          wind_kph: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          humidity_pct?: number | null
          id?: string
          kind: string
          observed_for: string
          racecourse_id: string
          rain_mm?: number | null
          raw?: NonNullable<Json>
          source: string
          temperature_c?: number | null
          track_rating?: string | null
          wind_direction_deg?: number | null
          wind_kph?: number | null
        }
        Update: {
          created_at?: string
          humidity_pct?: number | null
          id?: string
          kind?: string
          observed_for?: string
          racecourse_id?: string
          rain_mm?: number | null
          raw?: NonNullable<Json>
          source?: string
          temperature_c?: number | null
          track_rating?: string | null
          wind_direction_deg?: number | null
          wind_kph?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "racing_weather_observations_racecourse_id_fkey"
            columns: ["racecourse_id"]
            isOneToOne: false
            referencedRelation: "racing_racecourses"
            referencedColumns: ["id"]
          },
        ]
      }
      realm_reports: {
        Row: {
          action_taken: string | null
          created_at: string
          details: string | null
          id: string
          realm_id: string
          reason: string
          reporter_id: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          action_taken?: string | null
          created_at?: string
          details?: string | null
          id?: string
          realm_id: string
          reason: string
          reporter_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Update: {
          action_taken?: string | null
          created_at?: string
          details?: string | null
          id?: string
          realm_id?: string
          reason?: string
          reporter_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "realm_reports_realm_id_fkey"
            columns: ["realm_id"]
            isOneToOne: false
            referencedRelation: "user_realms"
            referencedColumns: ["id"]
          },
        ]
      }
      referrals: {
        Row: {
          created_at: string
          friend_subscribed_at: string | null
          granted_to_user_id: string | null
          id: string
          qualifies_at: string | null
          qualifying_subscription_id: string | null
          referral_code: string
          referred_email: string
          referrer_id: string
          reward_granted: boolean | null
          reward_granted_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          friend_subscribed_at?: string | null
          granted_to_user_id?: string | null
          id?: string
          qualifies_at?: string | null
          qualifying_subscription_id?: string | null
          referral_code: string
          referred_email: string
          referrer_id: string
          reward_granted?: boolean | null
          reward_granted_at?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          friend_subscribed_at?: string | null
          granted_to_user_id?: string | null
          id?: string
          qualifies_at?: string | null
          qualifying_subscription_id?: string | null
          referral_code?: string
          referred_email?: string
          referrer_id?: string
          reward_granted?: boolean | null
          reward_granted_at?: string | null
          status?: string
        }
        Relationships: []
      }
      reimagined_demo_access: {
        Row: {
          account_kind: string
          assigned_claim_id: string | null
          created_at: string
          demo_key: string
          enabled: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_kind?: string
          assigned_claim_id?: string | null
          created_at?: string
          demo_key?: string
          enabled?: boolean
          user_id: string
        }
        Update: {
          account_kind?: string
          assigned_claim_id?: string | null
          created_at?: string
          demo_key?: string
          enabled?: boolean
          user_id?: string
        }
        Relationships: []
      }
      reimagined_login_limits: {
        Row: {
          attempts: number
          ip_hash: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          ip_hash: string
          window_start?: string
        }
        Update: {
          attempts?: number
          ip_hash?: string
          window_start?: string
        }
        Relationships: []
      }
      reimagined_worker_cases: {
        Row: {
          capacity: string
          claim_id: string
          employer: string
          injury: string
          next_step: string
          stage: string
          updated_at: string
          worker_name: string
          worker_user_id: string
        }
        ComputedFields: never
        Insert: {
          capacity: string
          claim_id: string
          employer: string
          injury: string
          next_step?: string
          stage?: string
          updated_at?: string
          worker_name: string
          worker_user_id: string
        }
        Update: {
          capacity?: string
          claim_id?: string
          employer?: string
          injury?: string
          next_step?: string
          stage?: string
          updated_at?: string
          worker_name?: string
          worker_user_id?: string
        }
        Relationships: []
      }
      reimagined_worker_messages: {
        Row: {
          claim_id: string
          created_at: string
          id: string
          sender_id: string
          text: string
        }
        ComputedFields: never
        Insert: {
          claim_id: string
          created_at?: string
          id?: string
          sender_id?: string
          text: string
        }
        Update: {
          claim_id?: string
          created_at?: string
          id?: string
          sender_id?: string
          text?: string
        }
        Relationships: [
          {
            foreignKeyName: "reimagined_worker_messages_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "reimagined_worker_cases"
            referencedColumns: ["claim_id"]
          },
        ]
      }
      reimagined_workspaces: {
        Row: {
          data: NonNullable<Json>
          updated_at: string
          user_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          data?: NonNullable<Json>
          updated_at?: string
          user_id: string
          version?: number
        }
        Update: {
          data?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          version?: number
        }
        Relationships: []
      }
      reward_grants: {
        Row: {
          active: boolean
          created_at: string
          expires_at: string
          id: string
          reason: string
          reward_type: string
          source_referral_id: string | null
          starts_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          expires_at: string
          id?: string
          reason: string
          reward_type?: string
          source_referral_id?: string | null
          starts_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          expires_at?: string
          id?: string
          reason?: string
          reward_type?: string
          source_referral_id?: string | null
          starts_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      saved_voices: {
        Row: {
          accent: string | null
          created_at: string
          gender: string | null
          id: string
          name: string
          profession: string | null
          source: string
          updated_at: string
          user_id: string
          voice_config: Json | null
          voice_style: string | null
        }
        ComputedFields: never
        Insert: {
          accent?: string | null
          created_at?: string
          gender?: string | null
          id?: string
          name: string
          profession?: string | null
          source?: string
          updated_at?: string
          user_id: string
          voice_config?: Json | null
          voice_style?: string | null
        }
        Update: {
          accent?: string | null
          created_at?: string
          gender?: string | null
          id?: string
          name?: string
          profession?: string | null
          source?: string
          updated_at?: string
          user_id?: string
          voice_config?: Json | null
          voice_style?: string | null
        }
        Relationships: []
      }
      security_alerts: {
        Row: {
          action_taken: string
          alert_type: string
          created_at: string
          detected_phrase: string | null
          id: string
          severity: string
          user_email: string | null
          user_id: string | null
          user_message: string
          warning_number: number
        }
        ComputedFields: never
        Insert: {
          action_taken?: string
          alert_type?: string
          created_at?: string
          detected_phrase?: string | null
          id?: string
          severity?: string
          user_email?: string | null
          user_id?: string | null
          user_message: string
          warning_number?: number
        }
        Update: {
          action_taken?: string
          alert_type?: string
          created_at?: string
          detected_phrase?: string | null
          id?: string
          severity?: string
          user_email?: string | null
          user_id?: string | null
          user_message?: string
          warning_number?: number
        }
        Relationships: []
      }
      shop_purchases: {
        Row: {
          amount_cents: number
          buyer_id: string
          completed_at: string | null
          created_at: string
          creator_id: string
          creator_payout_cents: number
          currency: string
          id: string
          item_id: string
          item_kind: string
          platform_fee_cents: number
          status: string
          stripe_payment_intent: string | null
          stripe_session_id: string | null
          wallet_credited_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          buyer_id: string
          completed_at?: string | null
          created_at?: string
          creator_id: string
          creator_payout_cents: number
          currency?: string
          id?: string
          item_id: string
          item_kind: string
          platform_fee_cents: number
          status?: string
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          wallet_credited_at?: string | null
        }
        Update: {
          amount_cents?: number
          buyer_id?: string
          completed_at?: string | null
          created_at?: string
          creator_id?: string
          creator_payout_cents?: number
          currency?: string
          id?: string
          item_id?: string
          item_kind?: string
          platform_fee_cents?: number
          status?: string
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          wallet_credited_at?: string | null
        }
        Relationships: []
      }
      signup_failures: {
        Row: {
          created_at: string
          email: string | null
          error_code: string | null
          id: string
          reason: string
          source_page: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          error_code?: string | null
          id?: string
          reason: string
          source_page?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          error_code?: string | null
          id?: string
          reason?: string
          source_page?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      site_announcements: {
        Row: {
          active: boolean
          created_at: string
          cta_label: string | null
          cta_url: string | null
          id: string
          message: string
          style: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          cta_label?: string | null
          cta_url?: string | null
          id?: string
          message: string
          style?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          cta_label?: string | null
          cta_url?: string | null
          id?: string
          message?: string
          style?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_arrivals: {
        Row: {
          campaign: string | null
          country: string | null
          country_basis: string | null
          created_at: string
          id: string
          landing_path: string
          medium: string | null
          referrer: string | null
          source: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          campaign?: string | null
          country?: string | null
          country_basis?: string | null
          created_at?: string
          id?: string
          landing_path: string
          medium?: string | null
          referrer?: string | null
          source?: string
          user_agent?: string | null
        }
        Update: {
          campaign?: string | null
          country?: string | null
          country_basis?: string | null
          created_at?: string
          id?: string
          landing_path?: string
          medium?: string | null
          referrer?: string | null
          source?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      site_content: {
        Row: {
          created_at: string
          id: string
          kind: string
          notes: string | null
          page: string
          slot: string
          updated_at: string
          updated_by: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind?: string
          notes?: string | null
          page: string
          slot: string
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          notes?: string | null
          page?: string
          slot?: string
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Relationships: []
      }
      site_edits: {
        Row: {
          after_text: string
          before_text: string | null
          change_type: string
          created_at: string
          id: string
          notes: string | null
          page: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          after_text: string
          before_text?: string | null
          change_type?: string
          created_at?: string
          id?: string
          notes?: string | null
          page: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          after_text?: string
          before_text?: string | null
          change_type?: string
          created_at?: string
          id?: string
          notes?: string | null
          page?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      sound_signatures: {
        Row: {
          action: string
          associated_event: string | null
          bandwidth_hz: number | null
          category: string
          centroid_hz: number | null
          confidence: number
          created_at: string
          duration_ms: number | null
          fingerprint: NonNullable<Json>
          id: string
          is_continuous: boolean
          is_transient: boolean
          label: string
          last_heard_at: string
          loudness_db: number | null
          occurrences: number
          peak_hz: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action?: string
          associated_event?: string | null
          bandwidth_hz?: number | null
          category?: string
          centroid_hz?: number | null
          confidence?: number
          created_at?: string
          duration_ms?: number | null
          fingerprint?: NonNullable<Json>
          id?: string
          is_continuous?: boolean
          is_transient?: boolean
          label: string
          last_heard_at?: string
          loudness_db?: number | null
          occurrences?: number
          peak_hz?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          action?: string
          associated_event?: string | null
          bandwidth_hz?: number | null
          category?: string
          centroid_hz?: number | null
          confidence?: number
          created_at?: string
          duration_ms?: number | null
          fingerprint?: NonNullable<Json>
          id?: string
          is_continuous?: boolean
          is_transient?: boolean
          label?: string
          last_heard_at?: string
          loudness_db?: number | null
          occurrences?: number
          peak_hz?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      special_occasions: {
        Row: {
          category: string | null
          created_at: string
          icon: string | null
          id: string
          notes: string | null
          occasion_date: string
          remind_days_before: number | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          notes?: string | null
          occasion_date: string
          remind_days_before?: number | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          notes?: string | null
          occasion_date?: string
          remind_days_before?: number | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      stripe_event_log: {
        Row: {
          amount_cents: number | null
          created_at: string
          event_type: string | null
          id: string
          message: string | null
          payload: Json | null
          source: string
          status: string
          stripe_customer_id: string | null
          stripe_event_id: string | null
          stripe_session_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number | null
          created_at?: string
          event_type?: string | null
          id?: string
          message?: string | null
          payload?: Json | null
          source: string
          status?: string
          stripe_customer_id?: string | null
          stripe_event_id?: string | null
          stripe_session_id?: string | null
          user_id?: string | null
        }
        Update: {
          amount_cents?: number | null
          created_at?: string
          event_type?: string | null
          id?: string
          message?: string | null
          payload?: Json | null
          source?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_event_id?: string | null
          stripe_session_id?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          price_id: string
          product_id: string
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id: string
          product_id: string
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id?: string
          product_id?: string
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      suggestions: {
        Row: {
          ai_quality_score: number | null
          ai_response: string | null
          category: string
          created_at: string
          granted_free_access: boolean | null
          id: string
          status: string
          suggestion: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_quality_score?: number | null
          ai_response?: string | null
          category?: string
          created_at?: string
          granted_free_access?: boolean | null
          id?: string
          status?: string
          suggestion: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_quality_score?: number | null
          ai_response?: string | null
          category?: string
          created_at?: string
          granted_free_access?: boolean | null
          id?: string
          status?: string
          suggestion?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      system_health_reports: {
        Row: {
          checks: NonNullable<Json>
          created_at: string
          id: string
          source: string
        }
        ComputedFields: never
        Insert: {
          checks?: NonNullable<Json>
          created_at?: string
          id?: string
          source: string
        }
        Update: {
          checks?: NonNullable<Json>
          created_at?: string
          id?: string
          source?: string
        }
        Relationships: []
      }
      system_incidents: {
        Row: {
          acknowledged_at: string | null
          created_at: string
          id: string
          incident_key: string
          severity: string
          summary: string
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          created_at?: string
          id?: string
          incident_key: string
          severity: string
          summary: string
        }
        Update: {
          acknowledged_at?: string | null
          created_at?: string
          id?: string
          incident_key?: string
          severity?: string
          summary?: string
        }
        Relationships: []
      }
      trial_card_checks: {
        Row: {
          card_brand: string | null
          card_fingerprint_hash: string
          card_last4: string | null
          checkout_session_id: string
          stripe_env: string
          trial_ends_at: string
          user_id: string
          verified_at: string
        }
        ComputedFields: never
        Insert: {
          card_brand?: string | null
          card_fingerprint_hash: string
          card_last4?: string | null
          checkout_session_id: string
          stripe_env: string
          trial_ends_at: string
          user_id: string
          verified_at?: string
        }
        Update: {
          card_brand?: string | null
          card_fingerprint_hash?: string
          card_last4?: string | null
          checkout_session_id?: string
          stripe_env?: string
          trial_ends_at?: string
          user_id?: string
          verified_at?: string
        }
        Relationships: []
      }
      trial_identity_marks: {
        Row: {
          created_at: string
          id: string
          last_seen_at: string
          mark_hash: string
          mark_kind: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_seen_at?: string
          mark_hash: string
          mark_kind: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_seen_at?: string
          mark_hash?: string
          mark_kind?: string
          user_id?: string
        }
        Relationships: []
      }
      usage_events: {
        Row: {
          created_at: string
          id: string
          metadata: NonNullable<Json>
          model: string | null
          provider: string | null
          provider_cost_micros: number
          provider_request_id: string | null
          quantity: number
          service: string
          transaction_id: string
          unit_cost_micros: number
          unit_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          model?: string | null
          provider?: string | null
          provider_cost_micros?: number
          provider_request_id?: string | null
          quantity: number
          service: string
          transaction_id: string
          unit_cost_micros?: number
          unit_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          model?: string | null
          provider?: string | null
          provider_cost_micros?: number
          provider_request_id?: string | null
          quantity?: number
          service?: string
          transaction_id?: string
          unit_cost_micros?: number
          unit_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "usage_events_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "billing_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      user_ad_preferences: {
        Row: {
          ads_enabled: boolean
          created_at: string
          free_trials_used: NonNullable<Json>
          id: string
          last_promo_shown_at: string | null
          promo_count: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ads_enabled?: boolean
          created_at?: string
          free_trials_used?: NonNullable<Json>
          id?: string
          last_promo_shown_at?: string | null
          promo_count?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          ads_enabled?: boolean
          created_at?: string
          free_trials_used?: NonNullable<Json>
          id?: string
          last_promo_shown_at?: string | null
          promo_count?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_agents: {
        Row: {
          created_at: string
          id: string
          model: string
          name: string
          personality: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          model: string
          name: string
          personality?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          model?: string
          name?: string
          personality?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_ai_keys: {
        Row: {
          claude_key: string | null
          gemini_key: string | null
          openai_key: string | null
          preferred_provider: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          claude_key?: string | null
          gemini_key?: string | null
          openai_key?: string | null
          preferred_provider?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          claude_key?: string | null
          gemini_key?: string | null
          openai_key?: string | null
          preferred_provider?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_assistant_settings: {
        Row: {
          call_answering_enabled: boolean
          created_at: string
          greeting: string
          hold_message: string
          id: string
          outbound_calls_enabled: boolean
          personal_phone: string | null
          reply_channel: string
          twilio_number: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          call_answering_enabled?: boolean
          created_at?: string
          greeting?: string
          hold_message?: string
          id?: string
          outbound_calls_enabled?: boolean
          personal_phone?: string | null
          reply_channel?: string
          twilio_number?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          call_answering_enabled?: boolean
          created_at?: string
          greeting?: string
          hold_message?: string
          id?: string
          outbound_calls_enabled?: boolean
          personal_phone?: string | null
          reply_channel?: string
          twilio_number?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_avatars: {
        Row: {
          art_style: string | null
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          is_default: boolean | null
          name: string
          personality: string | null
          purpose: string
          updated_at: string
          user_id: string
          voice_style: string | null
        }
        ComputedFields: never
        Insert: {
          art_style?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_default?: boolean | null
          name?: string
          personality?: string | null
          purpose?: string
          updated_at?: string
          user_id: string
          voice_style?: string | null
        }
        Update: {
          art_style?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_default?: boolean | null
          name?: string
          personality?: string | null
          purpose?: string
          updated_at?: string
          user_id?: string
          voice_style?: string | null
        }
        Relationships: []
      }
      user_brand_kits: {
        Row: {
          brand_name: string | null
          created_at: string
          custom_label: string | null
          custom_link: string | null
          hide_brand_watermark: boolean
          id: string
          logo_url: string | null
          primary_color: string | null
          tagline: string | null
          updated_at: string
          user_id: string
          watermarks: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          brand_name?: string | null
          created_at?: string
          custom_label?: string | null
          custom_link?: string | null
          hide_brand_watermark?: boolean
          id?: string
          logo_url?: string | null
          primary_color?: string | null
          tagline?: string | null
          updated_at?: string
          user_id: string
          watermarks?: NonNullable<Json>
        }
        Update: {
          brand_name?: string | null
          created_at?: string
          custom_label?: string | null
          custom_link?: string | null
          hide_brand_watermark?: boolean
          id?: string
          logo_url?: string | null
          primary_color?: string | null
          tagline?: string | null
          updated_at?: string
          user_id?: string
          watermarks?: NonNullable<Json>
        }
        Relationships: []
      }
      user_claims: {
        Row: {
          address: string | null
          ai_draft: string | null
          ai_research: Json | null
          bank_account: string | null
          body_parts: string | null
          claim_type: string
          created_at: string
          date_of_birth: string | null
          doctor_name: string | null
          doctor_phone: string | null
          email: string | null
          employer: string | null
          employment_start: string | null
          full_name: string | null
          hospital: string | null
          id: string
          income_amount: string | null
          injury_date: string | null
          injury_description: string | null
          job_title: string | null
          last_worked_date: string | null
          member_number: string | null
          notes: string | null
          phone: string | null
          provider: string
          status: string
          super_member_number: string | null
          updated_at: string
          user_id: string
          workcover_claim_number: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          ai_draft?: string | null
          ai_research?: Json | null
          bank_account?: string | null
          body_parts?: string | null
          claim_type?: string
          created_at?: string
          date_of_birth?: string | null
          doctor_name?: string | null
          doctor_phone?: string | null
          email?: string | null
          employer?: string | null
          employment_start?: string | null
          full_name?: string | null
          hospital?: string | null
          id?: string
          income_amount?: string | null
          injury_date?: string | null
          injury_description?: string | null
          job_title?: string | null
          last_worked_date?: string | null
          member_number?: string | null
          notes?: string | null
          phone?: string | null
          provider?: string
          status?: string
          super_member_number?: string | null
          updated_at?: string
          user_id: string
          workcover_claim_number?: string | null
        }
        Update: {
          address?: string | null
          ai_draft?: string | null
          ai_research?: Json | null
          bank_account?: string | null
          body_parts?: string | null
          claim_type?: string
          created_at?: string
          date_of_birth?: string | null
          doctor_name?: string | null
          doctor_phone?: string | null
          email?: string | null
          employer?: string | null
          employment_start?: string | null
          full_name?: string | null
          hospital?: string | null
          id?: string
          income_amount?: string | null
          injury_date?: string | null
          injury_description?: string | null
          job_title?: string | null
          last_worked_date?: string | null
          member_number?: string | null
          notes?: string | null
          phone?: string | null
          provider?: string
          status?: string
          super_member_number?: string | null
          updated_at?: string
          user_id?: string
          workcover_claim_number?: string | null
        }
        Relationships: []
      }
      user_connectors: {
        Row: {
          api_key: string | null
          connected_at: string | null
          enabled: boolean
          id: string
          provider: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          api_key?: string | null
          connected_at?: string | null
          enabled?: boolean
          id?: string
          provider: string
          updated_at?: string
          user_id: string
        }
        Update: {
          api_key?: string | null
          connected_at?: string | null
          enabled?: boolean
          id?: string
          provider?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_google_tokens: {
        Row: {
          access_token: string
          calendar_id: string | null
          created_at: string
          email: string | null
          expires_at: string
          refresh_token: string | null
          scope: string | null
          token_type: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          calendar_id?: string | null
          created_at?: string
          email?: string | null
          expires_at: string
          refresh_token?: string | null
          scope?: string | null
          token_type?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          calendar_id?: string | null
          created_at?: string
          email?: string | null
          expires_at?: string
          refresh_token?: string | null
          scope?: string | null
          token_type?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_media: {
        Row: {
          allow_template: boolean
          created_at: string
          creator_display_name: string | null
          download_count: number
          id: string
          is_public: boolean
          media_type: string
          metadata: Json | null
          shop_enabled: boolean
          shop_price_cents: number
          source_page: string | null
          thumbnail_url: string | null
          title: string | null
          updated_at: string
          url: string
          user_id: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          allow_template?: boolean
          created_at?: string
          creator_display_name?: string | null
          download_count?: number
          id?: string
          is_public?: boolean
          media_type?: string
          metadata?: Json | null
          shop_enabled?: boolean
          shop_price_cents?: number
          source_page?: string | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          url: string
          user_id: string
          view_count?: number
        }
        Update: {
          allow_template?: boolean
          created_at?: string
          creator_display_name?: string | null
          download_count?: number
          id?: string
          is_public?: boolean
          media_type?: string
          metadata?: Json | null
          shop_enabled?: boolean
          shop_price_cents?: number
          source_page?: string | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          url?: string
          user_id?: string
          view_count?: number
        }
        Relationships: []
      }
      user_realms: {
        Row: {
          avatar_id: string | null
          avatar_url: string | null
          created_at: string
          download_count: number
          id: string
          is_public: boolean
          metadata: NonNullable<Json>
          moderation_notes: string | null
          moderation_status: string
          prompt: string | null
          props: NonNullable<Json>
          share_slug: string | null
          shop_enabled: boolean
          shop_price_cents: number
          skybox_url: string | null
          tags: string[]
          title: string
          updated_at: string
          user_id: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          avatar_id?: string | null
          avatar_url?: string | null
          created_at?: string
          download_count?: number
          id?: string
          is_public?: boolean
          metadata?: NonNullable<Json>
          moderation_notes?: string | null
          moderation_status?: string
          prompt?: string | null
          props?: NonNullable<Json>
          share_slug?: string | null
          shop_enabled?: boolean
          shop_price_cents?: number
          skybox_url?: string | null
          tags?: string[]
          title?: string
          updated_at?: string
          user_id: string
          view_count?: number
        }
        Update: {
          avatar_id?: string | null
          avatar_url?: string | null
          created_at?: string
          download_count?: number
          id?: string
          is_public?: boolean
          metadata?: NonNullable<Json>
          moderation_notes?: string | null
          moderation_status?: string
          prompt?: string | null
          props?: NonNullable<Json>
          share_slug?: string | null
          shop_enabled?: boolean
          shop_price_cents?: number
          skybox_url?: string | null
          tags?: string[]
          title?: string
          updated_at?: string
          user_id?: string
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_realms_avatar_id_fkey"
            columns: ["avatar_id"]
            isOneToOne: false
            referencedRelation: "user_avatars"
            referencedColumns: ["id"]
          },
        ]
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
      user_style_profile: {
        Row: {
          avg_sentence_length: number | null
          avg_word_length: number | null
          common_phrases: string[] | null
          created_at: string
          emoji_rate: number | null
          emotional_register: string | null
          exclamation_rate: number | null
          formality_score: number | null
          id: string
          last_updated: string
          preferred_greetings: string[] | null
          preferred_signoffs: string[] | null
          question_rate: number | null
          sample_count: number
          signature_quirks: string[] | null
          user_id: string
          voice_summary: string | null
          warmth_score: number | null
        }
        ComputedFields: never
        Insert: {
          avg_sentence_length?: number | null
          avg_word_length?: number | null
          common_phrases?: string[] | null
          created_at?: string
          emoji_rate?: number | null
          emotional_register?: string | null
          exclamation_rate?: number | null
          formality_score?: number | null
          id?: string
          last_updated?: string
          preferred_greetings?: string[] | null
          preferred_signoffs?: string[] | null
          question_rate?: number | null
          sample_count?: number
          signature_quirks?: string[] | null
          user_id: string
          voice_summary?: string | null
          warmth_score?: number | null
        }
        Update: {
          avg_sentence_length?: number | null
          avg_word_length?: number | null
          common_phrases?: string[] | null
          created_at?: string
          emoji_rate?: number | null
          emotional_register?: string | null
          exclamation_rate?: number | null
          formality_score?: number | null
          id?: string
          last_updated?: string
          preferred_greetings?: string[] | null
          preferred_signoffs?: string[] | null
          question_rate?: number | null
          sample_count?: number
          signature_quirks?: string[] | null
          user_id?: string
          voice_summary?: string | null
          warmth_score?: number | null
        }
        Relationships: []
      }
      user_style_samples: {
        Row: {
          content: string
          created_at: string
          emotion_detected: string | null
          id: string
          intent_detected: string | null
          recipient_hint: string | null
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          emotion_detected?: string | null
          id?: string
          intent_detected?: string | null
          recipient_hint?: string | null
          source: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          emotion_detected?: string | null
          id?: string
          intent_detected?: string | null
          recipient_hint?: string | null
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      voice_agent_config: {
        Row: {
          booking_calendar_id: string | null
          booking_duration_minutes: number
          business_hours: NonNullable<Json>
          created_at: string
          drip_24h_sms: string
          drip_72h_sms: string
          enabled: boolean
          external_webhook_url: string | null
          fallback_voicemail_url: string | null
          google_calendar_enabled: boolean
          greeting: string
          handoff_number: string | null
          handoff_rules: NonNullable<Json>
          id: string
          language: string
          missed_call_sms: string
          owner_user_id: string | null
          singleton: boolean
          system_prompt: string
          twilio_phone_number: string | null
          updated_at: string
          voice_id: string
        }
        ComputedFields: never
        Insert: {
          booking_calendar_id?: string | null
          booking_duration_minutes?: number
          business_hours?: NonNullable<Json>
          created_at?: string
          drip_24h_sms?: string
          drip_72h_sms?: string
          enabled?: boolean
          external_webhook_url?: string | null
          fallback_voicemail_url?: string | null
          google_calendar_enabled?: boolean
          greeting?: string
          handoff_number?: string | null
          handoff_rules?: NonNullable<Json>
          id?: string
          language?: string
          missed_call_sms?: string
          owner_user_id?: string | null
          singleton?: boolean
          system_prompt?: string
          twilio_phone_number?: string | null
          updated_at?: string
          voice_id?: string
        }
        Update: {
          booking_calendar_id?: string | null
          booking_duration_minutes?: number
          business_hours?: NonNullable<Json>
          created_at?: string
          drip_24h_sms?: string
          drip_72h_sms?: string
          enabled?: boolean
          external_webhook_url?: string | null
          fallback_voicemail_url?: string | null
          google_calendar_enabled?: boolean
          greeting?: string
          handoff_number?: string | null
          handoff_rules?: NonNullable<Json>
          id?: string
          language?: string
          missed_call_sms?: string
          owner_user_id?: string | null
          singleton?: boolean
          system_prompt?: string
          twilio_phone_number?: string | null
          updated_at?: string
          voice_id?: string
        }
        Relationships: []
      }
      voice_call_logs: {
        Row: {
          billed_minutes: number
          call_sid: string | null
          contact_id: string | null
          created_at: string
          direction: string
          duration_seconds: number | null
          ended_at: string | null
          from_number: string | null
          id: string
          intent: string | null
          metadata: NonNullable<Json>
          outcome: string | null
          owner_user_id: string | null
          recording_url: string | null
          started_at: string
          status: string
          to_number: string | null
          transcript: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billed_minutes?: number
          call_sid?: string | null
          contact_id?: string | null
          created_at?: string
          direction?: string
          duration_seconds?: number | null
          ended_at?: string | null
          from_number?: string | null
          id?: string
          intent?: string | null
          metadata?: NonNullable<Json>
          outcome?: string | null
          owner_user_id?: string | null
          recording_url?: string | null
          started_at?: string
          status?: string
          to_number?: string | null
          transcript?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          billed_minutes?: number
          call_sid?: string | null
          contact_id?: string | null
          created_at?: string
          direction?: string
          duration_seconds?: number | null
          ended_at?: string | null
          from_number?: string | null
          id?: string
          intent?: string | null
          metadata?: NonNullable<Json>
          outcome?: string | null
          owner_user_id?: string | null
          recording_url?: string | null
          started_at?: string
          status?: string
          to_number?: string | null
          transcript?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      voice_knowledge_items: {
        Row: {
          active: boolean
          answer: string
          created_at: string
          id: string
          priority: number
          question: string
          tags: string[] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          answer: string
          created_at?: string
          id?: string
          priority?: number
          question: string
          tags?: string[] | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          answer?: string
          created_at?: string
          id?: string
          priority?: number
          question?: string
          tags?: string[] | null
          updated_at?: string
        }
        Relationships: []
      }
      wallet_balances: {
        Row: {
          balance_cents: number
          created_at: string
          currency: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance_cents?: number
          created_at?: string
          currency?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          balance_cents?: number
          created_at?: string
          currency?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wallet_limits: {
        Row: {
          daily_spend_cap_cents: number
          min_balance_cents: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          daily_spend_cap_cents?: number
          min_balance_cents?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          daily_spend_cap_cents?: number
          min_balance_cents?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wallet_topups: {
        Row: {
          amount_cents: number
          created_at: string
          fee_cents: number
          gross_cents: number
          id: string
          metadata: NonNullable<Json>
          source: string
          stripe_payment_intent: string | null
          stripe_session_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          created_at?: string
          fee_cents?: number
          gross_cents?: number
          id?: string
          metadata?: NonNullable<Json>
          source?: string
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          user_id: string
        }
        Update: {
          amount_cents?: number
          created_at?: string
          fee_cents?: number
          gross_cents?: number
          id?: string
          metadata?: NonNullable<Json>
          source?: string
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      creator_comments_public: {
        Row: {
          commenter_name: string | null
          created_at: string | null
          id: string | null
          message: string | null
          moderation_status: string | null
        }
        ComputedFields: never
        Insert: {
          commenter_name?: string | null
          created_at?: string | null
          id?: string | null
          message?: string | null
          moderation_status?: string | null
        }
        Update: {
          commenter_name?: string | null
          created_at?: string | null
          id?: string | null
          message?: string | null
          moderation_status?: string | null
        }
        Relationships: []
      }
      public_living_gifs: {
        Row: {
          created_at: string | null
          creator_display_name: string | null
          download_count: number | null
          duration_seconds: number | null
          gif_url: string | null
          id: string | null
          preview_mp4_url: string | null
          resolution: string | null
          shop_enabled: boolean | null
          shop_price_cents: number | null
          thumbnail_url: string | null
          title: string | null
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          creator_display_name?: string | null
          download_count?: number | null
          duration_seconds?: number | null
          gif_url?: string | null
          id?: string | null
          preview_mp4_url?: string | null
          resolution?: string | null
          shop_enabled?: boolean | null
          shop_price_cents?: number | null
          thumbnail_url?: string | null
          title?: string | null
          view_count?: number | null
        }
        Update: {
          created_at?: string | null
          creator_display_name?: string | null
          download_count?: number | null
          duration_seconds?: number | null
          gif_url?: string | null
          id?: string | null
          preview_mp4_url?: string | null
          resolution?: string | null
          shop_enabled?: boolean | null
          shop_price_cents?: number | null
          thumbnail_url?: string | null
          title?: string | null
          view_count?: number | null
        }
        Relationships: []
      }
      public_movie_projects: {
        Row: {
          created_at: string | null
          creator_display_name: string | null
          download_count: number | null
          final_video_url: string | null
          genre: string | null
          id: string | null
          logline: string | null
          quality_tier: Database["public"]["Enums"]["movie_quality_tier"] | null
          shop_enabled: boolean | null
          shop_price_cents: number | null
          target_duration_minutes: number | null
          thumbnail_url: string | null
          title: string | null
          trailer_url: string | null
          view_count: number | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          creator_display_name?: string | null
          download_count?: number | null
          final_video_url?: string | null
          genre?: string | null
          id?: string | null
          logline?: string | null
          quality_tier?:
            | Database["public"]["Enums"]["movie_quality_tier"]
            | null
          shop_enabled?: boolean | null
          shop_price_cents?: number | null
          target_duration_minutes?: number | null
          thumbnail_url?: string | null
          title?: string | null
          trailer_url?: string | null
          view_count?: number | null
          youtube_video_id?: string | null
        }
        Update: {
          created_at?: string | null
          creator_display_name?: string | null
          download_count?: number | null
          final_video_url?: string | null
          genre?: string | null
          id?: string | null
          logline?: string | null
          quality_tier?:
            | Database["public"]["Enums"]["movie_quality_tier"]
            | null
          shop_enabled?: boolean | null
          shop_price_cents?: number | null
          target_duration_minutes?: number | null
          thumbnail_url?: string | null
          title?: string | null
          trailer_url?: string | null
          view_count?: number | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      public_stories: {
        Row: {
          author_name: string | null
          chapters: Json | null
          cover_image: string | null
          created_at: string | null
          genre: string | null
          id: string | null
          premise: string | null
          slug: string | null
          title: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          author_name?: never
          chapters?: never
          cover_image?: never
          created_at?: string | null
          genre?: never
          id?: string | null
          premise?: never
          slug?: never
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author_name?: never
          chapters?: never
          cover_image?: never
          created_at?: string | null
          genre?: never
          id?: string | null
          premise?: never
          slug?: never
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      public_user_media: {
        Row: {
          allow_template: boolean | null
          created_at: string | null
          creator_display_name: string | null
          download_count: number | null
          id: string | null
          media_type: string | null
          shop_enabled: boolean | null
          shop_price_cents: number | null
          source_page: string | null
          thumbnail_url: string | null
          title: string | null
          url: string | null
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          allow_template?: boolean | null
          created_at?: string | null
          creator_display_name?: string | null
          download_count?: number | null
          id?: string | null
          media_type?: string | null
          shop_enabled?: boolean | null
          shop_price_cents?: number | null
          source_page?: string | null
          thumbnail_url?: string | null
          title?: string | null
          url?: string | null
          view_count?: number | null
        }
        Update: {
          allow_template?: boolean | null
          created_at?: string | null
          creator_display_name?: string | null
          download_count?: number | null
          id?: string | null
          media_type?: string | null
          shop_enabled?: boolean | null
          shop_price_cents?: number | null
          source_page?: string | null
          thumbnail_url?: string | null
          title?: string | null
          url?: string | null
          view_count?: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      _reschedule_cron: {
        Args: { _command: string; _name: string; _schedule: string }
        Returns: undefined
      }
      admin_list_users: {
        Args: { _limit?: number; _offset?: number; _search?: string }
        Returns: {
          balance_cents: number
          created_at: string
          display_name: string
          email: string
          free_for_life: boolean
          last_charge_at: string
          total_spent_cents: number
          user_id: string
        }[]
      }
      admin_set_free_for_life: {
        Args: { _enabled: boolean; _user_id: string }
        Returns: boolean
      }
      admin_set_wallet_balance: {
        Args: { _cents: number; _user_id: string }
        Returns: number
      }
      admin_topup_user: {
        Args: { _amount_cents: number; _note?: string; _user_id: string }
        Returns: number
      }
      billing_authorize: {
        Args: {
          _estimated_provider_cost_micros: number
          _metadata?: Json
          _model: string
          _provider: string
          _request_key: string
          _service: string
          _user_id: string
        }
        Returns: {
          available_balance_micros: number
          duplicate: boolean
          held_total_micros: number
          hold_id: string
          transaction_id: string
        }[]
      }
      billing_cancel: {
        Args: { _reason?: string; _transaction_id: string }
        Returns: boolean
      }
      billing_credit_stripe_topup: {
        Args: {
          _currency: string
          _gross_cents: number
          _metadata?: Json
          _stripe_event_id: string
          _stripe_payment_intent: string
          _stripe_session_id: string
          _user_id: string
          _wallet_cents: number
        }
        Returns: {
          duplicate: boolean
          new_balance_cents: number
          transaction_id: string
        }[]
      }
      billing_expire_stale_holds: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      billing_margin_valid: {
        Args: {
          _cost: number
          _fee: number
          _kind: string
          _owner: boolean
          _status: string
          _total: number
        }
        Returns: boolean
      }
      billing_refund: {
        Args: {
          _reason: string
          _refund_micros: number
          _transaction_id: string
        }
        Returns: string
      }
      billing_settle: {
        Args: {
          _actual_provider_cost_micros: number
          _metadata?: Json
          _provider_request_id?: string
          _transaction_id: string
          _usage?: Json
        }
        Returns: {
          new_balance_cents: number
          platform_fee_micros: number
          total_billed_cents: number
        }[]
      }
      check_ai_rate_limit: {
        Args: { _endpoint: string; _limit?: number; _window_seconds?: number }
        Returns: {
          allowed: boolean
          current_count: number
          rate_limit: number
        }[]
      }
      check_ai_rate_limit_for: {
        Args: {
          _endpoint: string
          _limit?: number
          _user_id: string
          _window_seconds?: number
        }
        Returns: {
          allowed: boolean
          current_count: number
          rate_limit: number
        }[]
      }
      check_margin_and_alert: {
        Args: { _days?: number; _threshold_pct?: number }
        Returns: string
      }
      claim_founder_seat: {
        Args: { _session_id: string; _user_id: string }
        Returns: number
      }
      claim_free_trial: {
        Args: { _kind: string; _user_id: string }
        Returns: boolean
      }
      claim_next_living_gif: {
        Args: { _worker_id: string }
        Returns: {
          attempts: number
          gif_id: string
          pipeline_stage: string
          prompt: string
          replicate_prediction_id: string
          runway_task_id: string
          source_image_url: string
          user_id: string
        }[]
      }
      claim_next_render_job: {
        Args: { _worker_id: string }
        Returns: {
          attempts: number
          job_id: string
          job_type: string
          payload: Json
          project_id: string
          scene_id: string
          user_id: string
        }[]
      }
      claim_paid_operation: {
        Args: { _request_key: string; _service: string; _user_id: string }
        Returns: Json
      }
      count_user_jailbreak_attempts: {
        Args: { _user_id: string }
        Returns: number
      }
      credit_creator_sale: {
        Args: { _purchase_id: string }
        Returns: {
          amount_cents: number
          creator_id: string
          credited: boolean
          new_balance_cents: number
        }[]
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      delete_user_account: { Args: { _user_id: string }; Returns: boolean }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enforce_ai_limit: {
        Args: { _est_cost?: number; _service: string; _user_id: string }
        Returns: {
          allowed: boolean
          cost_today_cents: number
          limit_cost_cents: number
          limit_requests: number
          reason: string
          requests_today: number
          retry_after_seconds: number
          tier: string
        }[]
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_book_page: { Args: { _story_id: string }; Returns: Json }
      get_story_writer_document: { Args: { _story_id: string }; Returns: Json }
      get_story_writer_images: { Args: { _story_id: string }; Returns: Json }
      grant_due_plan_credits: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      grant_plan_credit: {
        Args: { _grant_key: string; _plan: string; _user_id: string }
        Returns: boolean
      }
      grant_referral_reward: { Args: { _referral_id: string }; Returns: string }
      grant_signup_welcome: { Args: { _user_id: string }; Returns: string }
      has_active_reward: { Args: { _user_id: string }; Returns: boolean }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      has_app_unlock: {
        Args: { _app_key: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_unlimited_ai: { Args: { _user_id: string }; Returns: boolean }
      increment_oracle_usage: {
        Args: { _limit: number; _user_id: string }
        Returns: {
          daily_limit: number
          new_count: number
          over_limit: boolean
        }[]
      }
      internal_job_token: { Args: Record<PropertyKey, never>; Returns: string }
      is_active_member: { Args: { _user_id: string }; Returns: boolean }
      is_anon_visitor: { Args: { _user_id: string }; Returns: boolean }
      is_owner: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_owner_email_locked: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      library_media_type_from_url: {
        Args: { _field?: string; _url: string }
        Returns: string
      }
      list_module_shop: {
        Args: Record<PropertyKey, never>
        Returns: {
          description: string
          download_count: number
          id: string
          kind: string
          owned: boolean
          shop_price_cents: number
          title: string
          user_id: string
        }[]
      }
      living_gifs_privileged_unchanged: {
        Args: {
          _new: Omit<
            Database["public"]["Tables"]["living_gifs"]["Row"],
            Database["public"]["Tables"]["living_gifs"]["ComputedFields"]
          >
        }
        Returns: boolean
      }
      log_auth_event: {
        Args: {
          _email: string
          _event_type: string
          _ip: string
          _metadata?: Json
          _path: string
          _reason: string
          _user_id: string
        }
        Returns: string
      }
      member_plan: { Args: { _user_id: string }; Returns: string }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      movie_projects_privileged_unchanged: {
        Args: {
          _new: Omit<
            Database["public"]["Tables"]["movie_projects"]["Row"],
            Database["public"]["Tables"]["movie_projects"]["ComputedFields"]
          >
        }
        Returns: boolean
      }
      photo_template_quota: {
        Args: { _user_id: string }
        Returns: {
          free_limit: number
          template_count: number
          unlocked: boolean
        }[]
      }
      plan_credit_cents: { Args: { _plan: string }; Returns: number }
      plan_rank: { Args: { _plan: string }; Returns: number }
      provider_pnl_summary: {
        Args: { _days?: number }
        Returns: {
          charges_count: number
          margin_pct: number
          platform_fee_cents: number
          provider_cost_cents: number
          revenue_cents: number
          service: string
        }[]
      }
      public_founder_seats_left: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      recalc_project_progress: {
        Args: { _project_id: string }
        Returns: undefined
      }
      reimagined_can_access_claim: {
        Args: { _claim_id: string }
        Returns: boolean
      }
      reimagined_login_allowed: { Args: { _ip_hash: string }; Returns: boolean }
      release_free_trial: {
        Args: { _kind: string; _user_id: string }
        Returns: undefined
      }
      resolve_ai_tier: { Args: { _user_id: string }; Returns: string }
      retry_failed_scene: { Args: { _scene_id: string }; Returns: boolean }
      run_daily_safety_check: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      save_library_item: {
        Args: {
          _is_public?: boolean
          _media_type: string
          _metadata?: Json
          _source_page: string
          _thumbnail_url?: string
          _title: string
          _url: string
        }
        Returns: string
      }
      save_library_item_for_user: {
        Args: {
          _is_public?: boolean
          _media_type: string
          _metadata?: Json
          _source_page: string
          _thumbnail_url?: string
          _title: string
          _url: string
          _user_id: string
        }
        Returns: string
      }
      save_story_chapter_text: {
        Args: {
          _chapter_number: number
          _content: string
          _story_id: string
          _title: string
        }
        Returns: number
      }
      save_story_writer_document: {
        Args: { _metadata: Json; _story_id: string; _title: string }
        Returns: string
      }
      search_imported_chats: {
        Args: { _limit?: number; _query: string; _user_id: string }
        Returns: {
          content: string
          conversation_title: string
          rank: number
          role: string
          sent_at: string
          source: string
        }[]
      }
      seller_available_balance: { Args: { user_uuid: string }; Returns: number }
      service_required_plan: { Args: { _service: string }; Returns: string }
      stripe_event_summary: {
        Args: { _hours?: number }
        Returns: {
          count: number
          last_at: string
          source: string
          status: string
        }[]
      }
      transfer_founder_seat: {
        Args: { _from: string; _to: string }
        Returns: number
      }
      user_usage_breakdown: {
        Args: { _days?: number; _limit?: number }
        Returns: {
          services: Json
          total_generations: number
          total_spent_cents: number
          user_email: string
          user_id: string
        }[]
      }
      wallet_charge_ai: {
        Args: {
          _metadata?: Json
          _platform_fee_cents: number
          _provider_cost_cents: number
          _service: string
          _user_id: string
        }
        Returns: {
          charge_id: string
          insufficient: boolean
          new_balance_cents: number
          total_billed_cents: number
        }[]
      }
      wallet_charge_call: {
        Args: {
          _destination: string
          _duration_seconds: number
          _twilio_call_sid: string
          _twilio_cost_cents: number
          _user_id: string
        }
        Returns: {
          charge_id: string
          insufficient: boolean
          new_balance_cents: number
          total_billed_cents: number
        }[]
      }
      wallet_topup: {
        Args: { _amount_cents: number; _user_id: string }
        Returns: number
      }
      wallet_topup_logged: {
        Args: {
          _amount_cents: number
          _fee_cents: number
          _gross_cents: number
          _metadata?: Json
          _source: string
          _stripe_payment_intent?: string
          _stripe_session_id?: string
          _user_id: string
        }
        Returns: number
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "investigator"
      movie_project_status:
        | "draft"
        | "chunking"
        | "queued"
        | "rendering"
        | "stitching"
        | "mixing"
        | "upscaling"
        | "completed"
        | "failed"
        | "paused"
      movie_quality_tier: "sd" | "hd" | "4k" | "8k_ultimate"
      movie_scene_status:
        | "pending"
        | "rendering_video"
        | "rendering_audio"
        | "lip_syncing"
        | "upscaling"
        | "completed"
        | "failed"
        | "skipped"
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
      app_role: ["admin", "moderator", "user", "investigator"],
      movie_project_status: [
        "draft",
        "chunking",
        "queued",
        "rendering",
        "stitching",
        "mixing",
        "upscaling",
        "completed",
        "failed",
        "paused",
      ],
      movie_quality_tier: ["sd", "hd", "4k", "8k_ultimate"],
      movie_scene_status: [
        "pending",
        "rendering_video",
        "rendering_audio",
        "lip_syncing",
        "upscaling",
        "completed",
        "failed",
        "skipped",
      ],
    },
  },
} as const
