export interface Asset {
  id: string;
  name: string;
  type: 'Fund' | 'Real Estate' | 'Debt' | 'Equity';
  status: 'Open' | 'Coming Soon' | 'Closed';
  minInvestment: string;
  description: string;
  tags: string[];
}

export interface JobPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Contract';
}

export interface InsightItem {
  id: string;
  title: string;
  category: 'Case Study' | 'Whitepaper' | 'Guide' | 'Research' | 'Documentation';
  date: string;
  summary: string;
  readTime?: string;
}

export interface NavItem {
  label: string;
  path: string;
}