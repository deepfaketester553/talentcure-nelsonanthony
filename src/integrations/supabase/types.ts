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
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      admin_notifications: {
        Row: {
          created_at: string | null
          id: string
          message: string
          notification_type: string
          status: string | null
          subject: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          message: string
          notification_type: string
          status?: string | null
          subject: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          message?: string
          notification_type?: string
          status?: string | null
          subject?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_users: {
        Row: {
          created_at: string
          created_by: string | null
          email: string
          id: string
          is_super_admin: boolean | null
          user_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          email: string
          id?: string
          is_super_admin?: boolean | null
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          email?: string
          id?: string
          is_super_admin?: boolean | null
          user_id?: string
        }
        Relationships: []
      }
      applications: {
        Row: {
          applied_at: string
          candidate_id: string | null
          id: string
          job_id: string | null
          notes: string | null
          status: string | null
        }
        Insert: {
          applied_at?: string
          candidate_id?: string | null
          id?: string
          job_id?: string | null
          notes?: string | null
          status?: string | null
        }
        Update: {
          applied_at?: string
          candidate_id?: string | null
          id?: string
          job_id?: string | null
          notes?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "applications_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      candidates: {
        Row: {
          additional_info: string | null
          applied_date: string | null
          certifications: string[] | null
          city: string | null
          country: string | null
          cover_letter_url: string | null
          created_at: string
          current_employer: string | null
          current_job_title: string | null
          current_salary: number | null
          email: string
          email_opt_out: boolean | null
          expected_salary: number | null
          experience: string | null
          experience_years: number | null
          facebook_profile: string | null
          fax: string | null
          first_name: string
          highest_qualification: string | null
          id: string
          last_name: string
          linkedin_profile: string | null
          location: string | null
          mobile: string | null
          other_attachments: string[] | null
          owner: string | null
          phone: string | null
          postal_code: string | null
          province: string | null
          resume_url: string | null
          secondary_email: string | null
          skill_set: string[] | null
          skype_id: string | null
          source: string | null
          specialization: string | null
          status: string | null
          street: string | null
          twitter_handle: string | null
          updated_at: string
          website: string | null
        }
        Insert: {
          additional_info?: string | null
          applied_date?: string | null
          certifications?: string[] | null
          city?: string | null
          country?: string | null
          cover_letter_url?: string | null
          created_at?: string
          current_employer?: string | null
          current_job_title?: string | null
          current_salary?: number | null
          email: string
          email_opt_out?: boolean | null
          expected_salary?: number | null
          experience?: string | null
          experience_years?: number | null
          facebook_profile?: string | null
          fax?: string | null
          first_name: string
          highest_qualification?: string | null
          id?: string
          last_name: string
          linkedin_profile?: string | null
          location?: string | null
          mobile?: string | null
          other_attachments?: string[] | null
          owner?: string | null
          phone?: string | null
          postal_code?: string | null
          province?: string | null
          resume_url?: string | null
          secondary_email?: string | null
          skill_set?: string[] | null
          skype_id?: string | null
          source?: string | null
          specialization?: string | null
          status?: string | null
          street?: string | null
          twitter_handle?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          additional_info?: string | null
          applied_date?: string | null
          certifications?: string[] | null
          city?: string | null
          country?: string | null
          cover_letter_url?: string | null
          created_at?: string
          current_employer?: string | null
          current_job_title?: string | null
          current_salary?: number | null
          email?: string
          email_opt_out?: boolean | null
          expected_salary?: number | null
          experience?: string | null
          experience_years?: number | null
          facebook_profile?: string | null
          fax?: string | null
          first_name?: string
          highest_qualification?: string | null
          id?: string
          last_name?: string
          linkedin_profile?: string | null
          location?: string | null
          mobile?: string | null
          other_attachments?: string[] | null
          owner?: string | null
          phone?: string | null
          postal_code?: string | null
          province?: string | null
          resume_url?: string | null
          secondary_email?: string | null
          skill_set?: string[] | null
          skype_id?: string | null
          source?: string | null
          specialization?: string | null
          status?: string | null
          street?: string | null
          twitter_handle?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      companies: {
        Row: {
          created_at: string | null
          id: string
          industry: string | null
          logo_url: string | null
          name: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          industry?: string | null
          logo_url?: string | null
          name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          industry?: string | null
          logo_url?: string | null
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      credit_transactions: {
        Row: {
          amount: number
          candidate_id: string | null
          created_at: string | null
          description: string | null
          id: string
          transaction_type: string
          user_id: string
        }
        Insert: {
          amount: number
          candidate_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          transaction_type: string
          user_id: string
        }
        Update: {
          amount?: number
          candidate_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          transaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "credit_transactions_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      education: {
        Row: {
          candidate_id: string | null
          created_at: string
          degree: string
          end_date: string | null
          field_of_study: string | null
          grade: string | null
          id: string
          institution: string
          start_date: string | null
          updated_at: string
        }
        Insert: {
          candidate_id?: string | null
          created_at?: string
          degree: string
          end_date?: string | null
          field_of_study?: string | null
          grade?: string | null
          id?: string
          institution: string
          start_date?: string | null
          updated_at?: string
        }
        Update: {
          candidate_id?: string | null
          created_at?: string
          degree?: string
          end_date?: string | null
          field_of_study?: string | null
          grade?: string | null
          id?: string
          institution?: string
          start_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "education_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      email_templates: {
        Row: {
          body: string
          created_at: string
          id: string
          name: string
          subject: string
          updated_at: string
          user_id: string
        }
        Insert: {
          body: string
          created_at?: string
          id?: string
          name: string
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          name?: string
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      experience: {
        Row: {
          candidate_id: string | null
          company: string
          created_at: string
          description: string | null
          end_date: string | null
          id: string
          position: string
          start_date: string
          updated_at: string
        }
        Insert: {
          candidate_id?: string | null
          company: string
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          position: string
          start_date: string
          updated_at?: string
        }
        Update: {
          candidate_id?: string | null
          company?: string
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          position?: string
          start_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "experience_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      healthcare_pros: {
        Row: {
          city: string | null
          contact_phone: string | null
          created_at: string
          full_name: string | null
          id: number
          "Job Title": string | null
          license_number: string | null
          npi_number: string | null
          source_url: string | null
          state: string | null
          zip_code: string | null
        }
        Insert: {
          city?: string | null
          contact_phone?: string | null
          created_at?: string
          full_name?: string | null
          id?: number
          "Job Title"?: string | null
          license_number?: string | null
          npi_number?: string | null
          source_url?: string | null
          state?: string | null
          zip_code?: string | null
        }
        Update: {
          city?: string | null
          contact_phone?: string | null
          created_at?: string
          full_name?: string | null
          id?: number
          "Job Title"?: string | null
          license_number?: string | null
          npi_number?: string | null
          source_url?: string | null
          state?: string | null
          zip_code?: string | null
        }
        Relationships: []
      }
      integrations: {
        Row: {
          api_endpoint: string | null
          api_key: string | null
          config: Json | null
          created_at: string
          id: string
          name: string
          status: string | null
          type: string
          updated_at: string
          username: string | null
        }
        Insert: {
          api_endpoint?: string | null
          api_key?: string | null
          config?: Json | null
          created_at?: string
          id?: string
          name: string
          status?: string | null
          type: string
          updated_at?: string
          username?: string | null
        }
        Update: {
          api_endpoint?: string | null
          api_key?: string | null
          config?: Json | null
          created_at?: string
          id?: string
          name?: string
          status?: string | null
          type?: string
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      interviews: {
        Row: {
          assessment_id: string | null
          attachments: string[] | null
          candidate_id: string | null
          comments: string | null
          created_at: string
          feedback: string | null
          id: string
          interview_type: string | null
          interviewer_id: string | null
          interviewers: string[] | null
          job_id: string | null
          location: string | null
          name: string | null
          notes: string | null
          owner: string | null
          scheduled_at: string
          status: string | null
          updated_at: string
        }
        Insert: {
          assessment_id?: string | null
          attachments?: string[] | null
          candidate_id?: string | null
          comments?: string | null
          created_at?: string
          feedback?: string | null
          id?: string
          interview_type?: string | null
          interviewer_id?: string | null
          interviewers?: string[] | null
          job_id?: string | null
          location?: string | null
          name?: string | null
          notes?: string | null
          owner?: string | null
          scheduled_at: string
          status?: string | null
          updated_at?: string
        }
        Update: {
          assessment_id?: string | null
          attachments?: string[] | null
          candidate_id?: string | null
          comments?: string | null
          created_at?: string
          feedback?: string | null
          id?: string
          interview_type?: string | null
          interviewer_id?: string | null
          interviewers?: string[] | null
          job_id?: string | null
          location?: string | null
          name?: string | null
          notes?: string | null
          owner?: string | null
          scheduled_at?: string
          status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "interviews_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "interviews_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      jobs: {
        Row: {
          created_at: string
          created_by: string | null
          department: string
          description: string
          id: string
          job_type: string | null
          location: string
          requirements: string[] | null
          salary_range: string | null
          status: string | null
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          department: string
          description: string
          id?: string
          job_type?: string | null
          location: string
          requirements?: string[] | null
          salary_range?: string | null
          status?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          department?: string
          description?: string
          id?: string
          job_type?: string | null
          location?: string
          requirements?: string[] | null
          salary_range?: string | null
          status?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      notification_settings: {
        Row: {
          created_at: string | null
          email_notifications: boolean | null
          id: string
          interview_reminders: boolean | null
          new_candidate_alerts: boolean | null
          pipeline_updates: boolean | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          email_notifications?: boolean | null
          id?: string
          interview_reminders?: boolean | null
          new_candidate_alerts?: boolean | null
          pipeline_updates?: boolean | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          email_notifications?: boolean | null
          id?: string
          interview_reminders?: boolean | null
          new_candidate_alerts?: boolean | null
          pipeline_updates?: boolean | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      pipeline_stages: {
        Row: {
          color: string | null
          company_id: string
          created_at: string | null
          description: string | null
          id: string
          is_default: boolean | null
          name: string
          order_index: number
          updated_at: string | null
        }
        Insert: {
          color?: string | null
          company_id: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_default?: boolean | null
          name: string
          order_index: number
          updated_at?: string | null
        }
        Update: {
          color?: string | null
          company_id?: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_default?: boolean | null
          name?: string
          order_index?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      profile_unlocks: {
        Row: {
          candidate_id: string
          credits_spent: number
          id: string
          unlocked_at: string | null
          user_id: string
        }
        Insert: {
          candidate_id: string
          credits_spent?: number
          id?: string
          unlocked_at?: string | null
          user_id: string
        }
        Update: {
          candidate_id?: string
          credits_spent?: number
          id?: string
          unlocked_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profile_unlocks_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          approval_status: string | null
          company_id: string | null
          company_name: string | null
          created_at: string
          first_name: string | null
          id: string
          last_name: string | null
          referral_code: string | null
          stripe_customer_id: string | null
          trial_expires_at: string | null
          trial_started_at: string | null
          updated_at: string
          user_type: string | null
        }
        Insert: {
          approval_status?: string | null
          company_id?: string | null
          company_name?: string | null
          created_at?: string
          first_name?: string | null
          id: string
          last_name?: string | null
          referral_code?: string | null
          stripe_customer_id?: string | null
          trial_expires_at?: string | null
          trial_started_at?: string | null
          updated_at?: string
          user_type?: string | null
        }
        Update: {
          approval_status?: string | null
          company_id?: string | null
          company_name?: string | null
          created_at?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          referral_code?: string | null
          stripe_customer_id?: string | null
          trial_expires_at?: string | null
          trial_started_at?: string | null
          updated_at?: string
          user_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      roles: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          name: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      user_credits: {
        Row: {
          created_at: string | null
          credits: number
          id: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          credits?: number
          id?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          credits?: number
          id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_invitations: {
        Row: {
          company_id: string | null
          created_at: string
          email: string
          first_name: string | null
          id: string
          invited_by: string | null
          last_name: string | null
          role: string
          status: string
          updated_at: string
        }
        Insert: {
          company_id?: string | null
          created_at?: string
          email: string
          first_name?: string | null
          id?: string
          invited_by?: string | null
          last_name?: string | null
          role?: string
          status?: string
          updated_at?: string
        }
        Update: {
          company_id?: string | null
          created_at?: string
          email?: string
          first_name?: string | null
          id?: string
          invited_by?: string | null
          last_name?: string | null
          role?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_invitations_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      user_preferences: {
        Row: {
          created_at: string | null
          id: string
          language: string | null
          theme: string | null
          timezone: string | null
          updated_at: string | null
          user_id: string
          view_mode: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          language?: string | null
          theme?: string | null
          timezone?: string | null
          updated_at?: string | null
          user_id: string
          view_mode?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          language?: string | null
          theme?: string | null
          timezone?: string | null
          updated_at?: string | null
          user_id?: string
          view_mode?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_admin_by_email: {
        Args: { admin_email: string; make_super_admin?: boolean }
        Returns: Json
      }
      add_candidate_to_job: {
        Args: { p_candidate_id: string; p_job_id: string; p_status?: string }
        Returns: string
      }
      approve_user: {
        Args: { user_uuid: string }
        Returns: boolean
      }
      create_admin_account: {
        Args: { admin_email: string; admin_password: string }
        Returns: Json
      }
      get_user_role: {
        Args: { user_uuid: string }
        Returns: Database["public"]["Enums"]["user_role"]
      }
      grant_perpetual_license: {
        Args: { user_email: string }
        Returns: Json
      }
      is_user_admin: {
        Args: { check_user_id?: string }
        Returns: boolean
      }
      is_user_super_admin: {
        Args: { check_user_id?: string }
        Returns: boolean
      }
      unlock_candidate_profile: {
        Args: {
          p_candidate_id: string
          p_credits_cost?: number
          p_user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      user_role: "admin" | "manager" | "user"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      user_role: ["admin", "manager", "user"],
    },
  },
} as const
