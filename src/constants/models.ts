import type { AIModel } from '../types';

import vectorIcon from '../assets/Vector.png';
import cerebralIcon from '../assets/cerebral prime.png';
import synapseIcon from '../assets/synapse.png';
import logicIcon from '../assets/logic core.png';

export const AI_MODELS: AIModel[] = [
  {
    id: 'neural-nexus',
    name: 'Neural Nexus',
    description: 'Quantum Core v3.8',
    version: 'v3.8',
    icon: vectorIcon,
  },
  {
    id: 'cerebral-prime',
    name: 'Cerebral Prime',
    description: 'Advanced Reasoning v2.1',
    version: 'v2.1',
    icon: cerebralIcon,
  },
  {
    id: 'synapse-ultra',
    name: 'Synapse Ultra',
    description: 'Creative Engine v4.0',
    version: 'v4.0',
    icon: synapseIcon,
  },
  {
    id: 'logic-core',
    name: 'Logic Core',
    description: 'Fast Response v1.5',
    version: 'v1.5',
    icon: logicIcon,
  },
];

export const DEFAULT_MODEL_ID = 'neural-nexus';

export const SUGGESTION_PROMPTS = [
  { title: 'Code Help', subtitle: 'Debug and write better code' },
  { title: 'Explanations', subtitle: 'Understand complex topics' },
  { title: 'Creative Writing', subtitle: 'Generate content and ideas' },
  { title: 'Problem Solving', subtitle: 'Find solutions to challenges' },
];

export const MOCK_RESPONSES: string[] = [
  "Sure, here's what I found on that...",
  "Here you go!",
  "Let me think about that... okay here's my take:",
  "Good one. Here's a quick answer:",
  "I can help with that. Check this out:",
  "Interesting point. Here is what I know:",
];
