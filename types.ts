import React from 'react';

export enum SectionId {
  INTRO = 'intro',
  POLY_FIT = 'poly_fit',
  PROBABILITY = 'probability',
  MODEL_SELECTION = 'model_selection',
  CURSE_DIM = 'curse_dim',
  DECISION = 'decision',
  INFO_THEORY = 'info_theory'
}

export interface Section {
  id: SectionId;
  title: string;
  subtitle: string;
  content: React.ReactNode;
}

export interface Point {
  x: number;
  y: number;
}