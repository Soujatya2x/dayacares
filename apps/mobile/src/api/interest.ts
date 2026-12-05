import type { CreateInterestResponse, CreateInterestSubmission } from "@daya/shared";
import { api } from "./client";

export async function submitInterest(payload: CreateInterestSubmission): Promise<CreateInterestResponse> {
  const { data } = await api.post<CreateInterestResponse>("/interest", payload);
  return data;
}