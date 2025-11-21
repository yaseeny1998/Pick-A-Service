import React from 'react';

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export enum CleaningFrequency {
  Monthly = "Monthly",
  Quarterly = "Quarterly",
  OneTime = "One-Time"
}

export interface QuoteRequest {
  buildingType: string;
  floors: number;
  serviceType: string;
  message?: string;
}

export interface AiResponse {
  advice: string;
  estimatedDifficulty: string;
}