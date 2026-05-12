
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { candidateSchema, CandidateFormData } from "./candidateSchema";
import { Candidate } from "@/hooks/useCandidates";
import { getSafeCandidateStatus, CandidateStatus } from "@/types/candidateStatus";

export const useCandidateForm = (candidate?: Candidate, onSuccess?: (candidate?: Candidate) => void) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [skillInput, setSkillInput] = useState("");

  const form = useForm<CandidateFormData>({
    resolver: zodResolver(candidateSchema),
    defaultValues: candidate ? {
      first_name: candidate.first_name || "",
      last_name: candidate.last_name || "",
      email: candidate.email || "",
      phone: candidate.phone || "",
      mobile: candidate.mobile || "",
      location: candidate.location || "",
      experience_years: candidate.experience_years || 0,
      status: getSafeCandidateStatus(candidate.status),
      current_job_title: candidate.current_job_title || "",
      current_employer: candidate.current_employer || "",
      expected_salary: candidate.expected_salary || 0,
      current_salary: candidate.current_salary || 0,
      highest_qualification: candidate.highest_qualification || "",
      specialization: candidate.specialization || "",
      linkedin_profile: candidate.linkedin_profile || "",
      source: candidate.source || "",
      additional_info: candidate.additional_info || "",
    } : {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      mobile: "",
      location: "",
      experience_years: 0,
      status: "new",
      current_job_title: "",
      current_employer: "",
      expected_salary: 0,
      current_salary: 0,
      highest_qualification: "",
      specialization: "",
      linkedin_profile: "",
      source: "",
      additional_info: "",
    }
  });

  const addCandidateMutation = useMutation({
    mutationFn: async (candidateData: CandidateFormData) => {
      console.log('Adding candidate with data:', candidateData);
      
      const validatedData = candidateSchema.parse(candidateData);
      console.log('Validated candidate data:', validatedData);

      // Ensure all required fields are present and properly typed
      const candidateToInsert = {
        first_name: validatedData.first_name,
        last_name: validatedData.last_name,
        email: validatedData.email,
        phone: validatedData.phone || null,
        mobile: validatedData.mobile || null,
        location: validatedData.location || null,
        experience_years: validatedData.experience_years || null,
        status: getSafeCandidateStatus(validatedData.status),
        current_job_title: validatedData.current_job_title || null,
        current_employer: validatedData.current_employer || null,
        expected_salary: validatedData.expected_salary || null,
        current_salary: validatedData.current_salary || null,
        highest_qualification: validatedData.highest_qualification || null,
        specialization: validatedData.specialization || null,
        linkedin_profile: validatedData.linkedin_profile || null,
        source: validatedData.source || null,
        additional_info: validatedData.additional_info || null,
      };

      const { data, error } = await supabase
        .from('candidates')
        .insert(candidateToInsert)
        .select()
        .single();

      if (error) {
        console.error('Error adding candidate:', error);
        throw error;
      }

      console.log('Successfully added candidate:', data);
      return data as Candidate;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['candidates'] });
      toast({
        title: "Success",
        description: "Candidate added successfully"
      });
      if (onSuccess) onSuccess(data);
    },
    onError: (error: any) => {
      console.error('Error in addCandidateMutation:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to add candidate",
        variant: "destructive"
      });
    }
  });

  const updateCandidateMutation = useMutation({
    mutationFn: async ({ id, candidateData }: { id: string; candidateData: CandidateFormData }) => {
      console.log('Updating candidate with data:', candidateData);
      
      const validatedData = candidateSchema.parse(candidateData);
      console.log('Validated candidate data:', validatedData);

      // Ensure all fields are properly typed for update
      const candidateToUpdate = {
        first_name: validatedData.first_name,
        last_name: validatedData.last_name,
        email: validatedData.email,
        phone: validatedData.phone || null,
        mobile: validatedData.mobile || null,
        location: validatedData.location || null,
        experience_years: validatedData.experience_years || null,
        status: getSafeCandidateStatus(validatedData.status),
        current_job_title: validatedData.current_job_title || null,
        current_employer: validatedData.current_employer || null,
        expected_salary: validatedData.expected_salary || null,
        current_salary: validatedData.current_salary || null,
        highest_qualification: validatedData.highest_qualification || null,
        specialization: validatedData.specialization || null,
        linkedin_profile: validatedData.linkedin_profile || null,
        source: validatedData.source || null,
        additional_info: validatedData.additional_info || null,
        updated_at: new Date().toISOString(),
      };

      const { data, error } = await supabase
        .from('candidates')
        .update(candidateToUpdate)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Error updating candidate:', error);
        throw error;
      }

      console.log('Successfully updated candidate:', data);
      return data as Candidate;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['candidates'] });
      toast({
        title: "Success",
        description: "Candidate updated successfully"
      });
      if (onSuccess) onSuccess(data);
    },
    onError: (error: any) => {
      console.error('Error in updateCandidateMutation:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to update candidate",
        variant: "destructive"
      });
    }
  });

  const onSubmit = (data: CandidateFormData) => {
    if (candidate) {
      updateCandidateMutation.mutate({ id: candidate.id, candidateData: data });
    } else {
      addCandidateMutation.mutate(data);
    }
  };

  return {
    form,
    skillInput,
    setSkillInput,
    onSubmit,
    addCandidate: addCandidateMutation.mutate,
    updateCandidate: updateCandidateMutation.mutate,
    isAddingCandidate: addCandidateMutation.isPending,
    isUpdatingCandidate: updateCandidateMutation.isPending
  };
};
