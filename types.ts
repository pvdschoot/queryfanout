export interface KeywordSuggestion {
  keyword: string;
  intent: 'Informational' | 'Commercial' | 'Transactional' | 'Navigational';
  category: 'Long Tail' | 'Question' | 'Competitor' | 'Related' | 'Negative';
  estimatedCpc: 'Low' | 'Medium' | 'High';
}

export interface FanOutResult {
  originalTerm: string;
  suggestions: KeywordSuggestion[];
}

export interface Reference {
  title: string;
  uri: string;
}

export interface FanOutResponse {
  data: FanOutResult[];
  references: Reference[];
}

export interface GraphNode {
  id: string;
  group: number; // 0 for root, 1 for original terms, 2 for suggestions
  val: number; // Size
  type?: string;
}

export interface GraphLink {
  source: string;
  target: string;
}

export interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}