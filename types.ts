
export enum CosoComponent {
  ControlEnvironment = 'البيئة الرقابية',
  RiskAssessment = 'تقييم المخاطر',
  ControlActivities = 'الأنشطة الرقابية',
  InformationCommunication = 'المعلومات والاتصالات',
  MonitoringActivities = 'أنشطة المتابعة'
}

export interface RiskItem {
  id: string;
  title: string;
  department: string;
  category: string;
  impact: number; // 1 to 5
  likelihood: number; // 1 to 5
  status: 'Open' | 'Mitigated' | 'Closed';
  recommendation?: string;
  implementationDeadline?: string;
  completionPercentage?: number;
}

export interface AuditSession {
  id: string;
  department: string;
  auditDate: string; // ISO format
  risks: RiskItem[];
  complianceScore: number;
}

export interface ControlMeasure {
  id: string;
  component: CosoComponent;
  title: string;
  description: string;
  complianceLevel: number; // 0 to 100
}

export interface AuditRecommendation {
  finding: string;
  recommendation: string;
  priority: 'High' | 'Medium' | 'Low';
}
