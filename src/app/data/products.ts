export interface AIProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  role: string;
  industry: string;
  year: string;
  image: string;
  technologies: string[];
  challenges: string[];
  solutions: string[];
  outcomes: {
    metric: string;
    description: string;
  }[];
  features: {
    title: string;
    description: string;
  }[];
}

export const aiProducts: AIProduct[] = [
  {
    id: 'intelligent-loan-processor',
    name: 'Intelligent Loan Processing System',
    tagline: 'AI-powered loan approval automation for a Fortune 500 bank',
    description: 'Led product development for an AI-driven loan processing platform that transformed manual underwriting into an intelligent, automated workflow. The system uses machine learning to analyze creditworthiness, detect fraud, and make real-time approval decisions.',
    role: 'Lead Product Owner',
    industry: 'Banking & Financial Services',
    year: '2024-2025',
    image: 'https://images.unsplash.com/photo-1660165458059-57cfb6cc87e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neSUyMG1vZGVybnxlbnwxfHx8fDE3NzIzNDUxNDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    technologies: [
      'TensorFlow',
      'Python',
      'Natural Language Processing',
      'Azure ML',
      'React',
      'Microservices Architecture',
    ],
    challenges: [
      'Manual loan processing took 7-14 days with high error rates',
      'Legacy systems unable to scale with growing application volume',
      'Compliance requirements for explainable AI decisions',
      'Integration with 15+ existing banking systems',
      'Fraud detection accuracy below 70%',
    ],
    solutions: [
      'Designed ML models for credit risk assessment with explainability features',
      'Implemented real-time document verification using computer vision',
      'Created automated fraud detection system with pattern recognition',
      'Built API-first architecture for seamless legacy system integration',
      'Established continuous learning pipeline for model improvement',
    ],
    outcomes: [
      {
        metric: '85% Faster Processing',
        description: 'Reduced average loan approval time from 10 days to 36 hours',
      },
      {
        metric: '94% Accuracy',
        description: 'Achieved 94% accuracy in fraud detection, up from 68%',
      },
      {
        metric: '$12M Annual Savings',
        description: 'Reduced operational costs through automation',
      },
      {
        metric: '40% Higher Throughput',
        description: 'Increased loan processing capacity without additional staff',
      },
    ],
    features: [
      {
        title: 'Smart Document Analysis',
        description: 'AI-powered OCR and NLP extract and validate information from tax returns, pay stubs, and bank statements automatically.',
      },
      {
        title: 'Predictive Credit Scoring',
        description: 'Machine learning models analyze 200+ variables to predict creditworthiness more accurately than traditional FICO scores.',
      },
      {
        title: 'Fraud Detection Engine',
        description: 'Real-time pattern recognition identifies suspicious applications with 94% accuracy, flagging them for human review.',
      },
      {
        title: 'Explainable AI Dashboard',
        description: 'Compliance-friendly interface shows decision factors, ensuring regulatory requirements are met.',
      },
      {
        title: 'Automated Workflow Orchestration',
        description: 'Intelligent routing sends applications through optimized approval paths based on risk profiles.',
      },
      {
        title: 'Continuous Learning System',
        description: 'Models automatically retrain on new data, improving accuracy over time without manual intervention.',
      },
    ],
  },
  {
    id: 'predictive-healthcare-platform',
    name: 'Predictive Patient Care Platform',
    tagline: 'AI-driven early intervention system for chronic disease management',
    description: 'Served as Senior Business Analyst for a revolutionary healthcare platform that uses AI to predict patient deterioration and enable early intervention. The system analyzes patient data in real-time to identify at-risk individuals before critical events occur.',
    role: 'Senior Business Analyst',
    industry: 'Healthcare Technology',
    year: '2023-2024',
    image: 'https://images.unsplash.com/photo-1692133226337-55e513450a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMGNvbnN1bHRhbnQlMjBvZmZpY2V8ZW58MXx8fHwxNzcyMjkyMzg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    technologies: [
      'PyTorch',
      'FHIR Standards',
      'AWS SageMaker',
      'Real-time Analytics',
      'Vue.js',
      'HL7 Integration',
    ],
    challenges: [
      'Hospital readmission rates exceeding 25% for chronic conditions',
      'Reactive rather than proactive patient care',
      'Siloed patient data across multiple systems',
      'HIPAA compliance for AI-driven healthcare decisions',
      'Physician resistance to AI-recommended interventions',
    ],
    solutions: [
      'Developed predictive models for 12 chronic conditions using historical patient data',
      'Created unified patient data platform aggregating EMR, lab, and wearable device data',
      'Designed intuitive clinician dashboard with actionable insights',
      'Implemented privacy-preserving machine learning techniques',
      'Established feedback loop for continuous model validation by medical professionals',
    ],
    outcomes: [
      {
        metric: '35% Reduction',
        description: 'Decreased hospital readmissions for chronic disease patients',
      },
      {
        metric: '48 Hours Advance Warning',
        description: 'Average early detection time for patient deterioration',
      },
      {
        metric: '89% Prediction Accuracy',
        description: 'Accuracy in identifying high-risk patients within 30-day window',
      },
      {
        metric: '$8.5M Cost Savings',
        description: 'Annual reduction in emergency care and readmission costs',
      },
    ],
    features: [
      {
        title: 'Risk Stratification Engine',
        description: 'AI algorithms continuously assess patient risk levels across multiple chronic conditions simultaneously.',
      },
      {
        title: 'Early Warning System',
        description: 'Real-time alerts notify care teams 24-72 hours before predicted deterioration events.',
      },
      {
        title: 'Intervention Recommender',
        description: 'AI suggests evidence-based interventions tailored to individual patient profiles and conditions.',
      },
      {
        title: 'Wearable Device Integration',
        description: 'Seamlessly incorporates data from consumer wearables and medical-grade monitoring devices.',
      },
      {
        title: 'Care Coordination Hub',
        description: 'Centralized platform enabling collaboration between physicians, nurses, and care managers.',
      },
      {
        title: 'Outcome Tracking',
        description: 'Comprehensive analytics show intervention effectiveness and model performance over time.',
      },
    ],
  },
  {
    id: 'retail-demand-forecasting',
    name: 'AI-Powered Demand Forecasting Suite',
    tagline: 'Intelligent inventory optimization for global e-commerce platform',
    description: 'Product Owner for an advanced demand forecasting system that leverages AI to predict product demand across 50+ countries. The platform optimizes inventory levels, reduces waste, and maximizes revenue through intelligent stock allocation.',
    role: 'Product Owner',
    industry: 'E-Commerce & Retail',
    year: '2022-2023',
    image: 'https://images.unsplash.com/photo-1758876202468-5ffe0ee61f07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ2lsZSUyMHRlYW0lMjBjb2xsYWJvcmF0aW9uJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MjM0NTE0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    technologies: [
      'XGBoost',
      'Time Series Analysis',
      'Apache Kafka',
      'Snowflake',
      'Angular',
      'Kubernetes',
    ],
    challenges: [
      'Stockouts causing $50M+ in lost revenue annually',
      'Over-inventory leading to $35M in markdowns and waste',
      'Traditional forecasting methods only 60% accurate',
      'Managing demand across 100,000+ SKUs in real-time',
      'Seasonal and promotional complexity',
    ],
    solutions: [
      'Built ensemble ML models combining multiple forecasting algorithms',
      'Integrated external data sources (weather, events, economic indicators)',
      'Created automated replenishment system with smart safety stock calculations',
      'Designed A/B testing framework for continuous model improvement',
      'Implemented explainable AI for buyer confidence and override capabilities',
    ],
    outcomes: [
      {
        metric: '87% Forecast Accuracy',
        description: 'Improved from 60% to 87% accuracy in demand predictions',
      },
      {
        metric: '42% Stockout Reduction',
        description: 'Significant decrease in out-of-stock incidents',
      },
      {
        metric: '$45M Revenue Recovery',
        description: 'Captured previously lost sales through better availability',
      },
      {
        metric: '28% Less Excess Inventory',
        description: 'Reduced overstock and associated markdown costs',
      },
    ],
    features: [
      {
        title: 'Multi-Horizon Forecasting',
        description: 'Generates accurate predictions from 1 day to 12 months ahead with confidence intervals.',
      },
      {
        title: 'Smart Anomaly Detection',
        description: 'Automatically identifies and adjusts for unusual patterns, events, and market shifts.',
      },
      {
        title: 'Promotion Impact Modeling',
        description: 'Predicts demand lift from marketing campaigns and promotional activities.',
      },
      {
        title: 'Geographic Intelligence',
        description: 'Accounts for regional differences, local events, and market-specific trends.',
      },
      {
        title: 'Automated Replenishment',
        description: 'Generates purchase orders and transfer recommendations based on AI predictions.',
      },
      {
        title: 'What-If Scenario Planning',
        description: 'Buyers can simulate different strategies and see projected inventory impacts.',
      },
    ],
  },
  {
    id: 'customer-service-ai-assistant',
    name: 'Intelligent Customer Service Assistant',
    tagline: 'Conversational AI platform revolutionizing customer support',
    description: 'Led product strategy and development for an AI-powered customer service platform that handles complex queries through natural language understanding. The system provides 24/7 support while continuously learning from human agents.',
    role: 'Lead Product Owner',
    industry: 'Technology & SaaS',
    year: '2023-2024',
    image: 'https://images.unsplash.com/photo-1660165458059-57cfb6cc87e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neSUyMG1vZGVybnxlbnwxfHx8fDE3NzIzNDUxNDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    technologies: [
      'GPT-4 API',
      'DialogFlow',
      'Sentiment Analysis',
      'Node.js',
      'MongoDB',
      'WebSocket',
    ],
    challenges: [
      'Average customer wait time exceeding 12 minutes',
      'Support costs growing 40% year-over-year',
      'Agent turnover rate at 35% annually',
      'Inconsistent response quality across agents',
      'Limited multilingual support capabilities',
    ],
    solutions: [
      'Designed conversational AI trained on 5 years of support ticket data',
      'Implemented smart routing to seamlessly transition complex cases to humans',
      'Created agent co-pilot mode where AI assists human agents in real-time',
      'Built continuous learning system that improves from every interaction',
      'Integrated sentiment analysis for emotional intelligence',
    ],
    outcomes: [
      {
        metric: '72% Self-Service Rate',
        description: 'Customers resolve issues without human intervention',
      },
      {
        metric: '30-Second Response Time',
        description: 'Average time from query to first meaningful response',
      },
      {
        metric: '92% CSAT Score',
        description: 'Customer satisfaction with AI-assisted interactions',
      },
      {
        metric: '$6.2M Annual Savings',
        description: 'Reduction in support operation costs',
      },
    ],
    features: [
      {
        title: 'Natural Language Understanding',
        description: 'Comprehends customer intent across 25+ languages with context awareness.',
      },
      {
        title: 'Intelligent Escalation',
        description: 'Recognizes when human expertise is needed and routes smoothly with full context.',
      },
      {
        title: 'Agent Augmentation',
        description: 'Suggests responses and knowledge articles to human agents in real-time.',
      },
      {
        title: 'Emotion Detection',
        description: 'Identifies frustrated customers and adjusts tone or escalates appropriately.',
      },
      {
        title: 'Multichannel Support',
        description: 'Consistent AI experience across chat, email, social media, and voice.',
      },
      {
        title: 'Self-Learning Engine',
        description: 'Automatically improves responses based on feedback and resolution outcomes.',
      },
    ],
  },
];

// Get featured products for home page (first 3)
export const getFeaturedProducts = (): AIProduct[] => {
  return aiProducts.slice(0, 3);
};
