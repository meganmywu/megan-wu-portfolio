import PageLayout from "@/components/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Map, FileText, Smartphone, Bot, Building2, Heart, QrCode, Brain } from "lucide-react";

const projects = [
  {
    title: "My Health Summary: SMART on FHIR Web App",
    meta: "HL7 International, Break the Code • Dec 2026",
    bulletPoints: [
      "Built a mobile-first SMART on FHIR web app (fhirclient.js, PKCE) letting walk-in patients pull clinical records and share an encrypted International Patient Summary (IPS) via a SMART Health Link QR pass",
      "Added item-level consent controls, active/historical record grouping, and clinical safety logic distinguishing missing data from patient-withheld records to prevent clinician misinterpretation"
    ],
    icon: QrCode,
    color: "bg-secondary",
    iconColor: "text-secondary-foreground"
  },
  {
    title: "CanadaCares.AI: AI Stroke Triage Prototype",
    meta: "HSIL Hackathon, Harvard University • Apr 2026",
    bulletPoints: [
      "Co-developed an AI-driven stroke triage prototype with a cross-functional team to synthesize fragmented EMR data into a structured one-page clinical summary readable in under 15 seconds",
      "Consulted with UHN and Toronto Western Hospital clinicians to validate a PHIPA-compliant triage workflow aimed at reducing stroke Door-to-Needle times by ~12 minutes"
    ],
    icon: Brain,
    color: "bg-primary-light",
    iconColor: "text-primary"
  },
  {
    title: "MindShare: Compassionate Data Donation Prototype",
    meta: "University of Toronto (in collaboration with CAMH Research Lead) • Mar 2026",
    bulletPoints: [
      "Co-designed and prototyped a digital well-being app in Figma enabling users to access personalized habit insights and securely donate de-identified social media data for mental health research under REB-compliant privacy standards",
      "Conducted a mixed-methods user needs assessment (n=15) using interviews and validated clinical scales (BSMAS, GAD-7, PHQ-8), analyzing findings in PSPP and NVivo to build user personas and deliver an anonymized research dataset"
    ],
    icon: Heart,
    color: "bg-accent",
    iconColor: "text-accent-foreground"
  },
  {
    title: "Orthopedic Clinic AI Scribe: Workflow Transformation",
    meta: "University of Toronto • Dec 2025",
    bulletPoints: [
      "Analyzed current-state orthopedic clinic workflows to pinpoint documentation bottlenecks driving after-hours charting and clinician burnout",
      "Designed an AI scribe-enabled future-state workflow, governance framework, and evaluation plan to reduce charting backlogs and improve same-day documentation completion"
    ],
    icon: Bot,
    color: "bg-secondary",
    iconColor: "text-secondary-foreground"
  },
  {
    title: "Provincial Diabetes Prevention: AI Policy Framework",
    meta: "University of Toronto • Nov 2025",
    bulletPoints: [
      "Developed a macro-level policy framework for deploying an EMR-embedded AI diabetes risk prediction system, addressing data fragmentation, inconsistent monitoring, and system-level inequities",
      "Defined stakeholder roles, governance structures, funding mechanisms, interoperability requirements, and digital tools needed for province-wide adoption of AI-enabled prevention"
    ],
    icon: Building2,
    color: "bg-primary-light",
    iconColor: "text-primary"
  },
  {
    title: "Social Prescribing for Student Engagement",
    bulletPoints: [
      "Designed a digital intervention to reduce isolation and improve access to campus resources for university students",
      "Proposed a hybrid model combining a faculty-based social prescriber with an app that connects students to clubs, mental health supports, and engagement opportunities",
      "Highlighted how informatics-driven design can enhance wellbeing and social connection in academic settings"
    ],
    icon: Users,
    color: "bg-accent",
    iconColor: "text-accent-foreground"
  },
  {
    title: "Toronto Hypertension Inequities: Geospatial GIS Analysis",
    meta: "University of Waterloo • Nov 2024",
    bulletPoints: [
      "Applied Geographic Information Systems (GIS) and statistical modeling tools, ArcGIS Pro and GeoDa, to analyze spatial patterns of hypertension across Toronto's neighbourhoods, integrating socioeconomic and environmental datasets",
      "Built geospatial clustering and regression models revealing relationships between high blood pressure, walkability, tree density, and material deprivation"
    ],
    icon: Map,
    color: "bg-secondary",
    iconColor: "text-secondary-foreground"
  },
  {
    title: "Policy Brief on Genetic Screening Equity",
    bulletPoints: [
      "Analyzed inequities in access to genetic screening among low- and middle-income families in Ontario",
      "Proposed a government-subsidized program and expanded insurance coverage to improve fairness and reduce health disparities",
      "Addressed ethical considerations (privacy, cost, and funding constraints) showing how digital policy interventions can advance equity"
    ],
    icon: FileText,
    color: "bg-primary-light",
    iconColor: "text-primary"
  },
  {
    title: "Maternal Air Quality Intervention: Mobile Health Solution",
    meta: "University of Waterloo • Apr 2024",
    bulletPoints: [
      "Developed a mobile health policy intervention to deliver real-time air quality alerts and personalized health guidance for pregnant women",
      "Analyzed case studies and user engagement evidence to design an accessible, secure digital solution supported by local public health partners"
    ],
    icon: Smartphone,
    color: "bg-accent-warm",
    iconColor: "text-accent-foreground"
  }
];

const Projects = () => {
  return (
    <PageLayout>
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Featured <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              A collection of work demonstrating practical applications of health informatics, 
              data analysis, and systems thinking in real-world healthcare contexts.
            </p>
            <div className="w-20 h-1 bg-gradient-primary rounded-full mt-6"></div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 animate-fade-in">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <Card 
                  key={index}
                  className="border-0 shadow-soft hover-lift rounded-3xl overflow-hidden"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-2xl ${project.color} flex items-center justify-center mb-4`}>
                      <Icon className={`h-7 w-7 ${project.iconColor}`} />
                    </div>
                    <CardTitle className="text-2xl font-serif">{project.title}</CardTitle>
                    {project.meta && (
                      <p className="text-sm text-muted-foreground">{project.meta}</p>
                    )}
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-muted-foreground">
                      {project.bulletPoints.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-baseline gap-2">
                          <span className="text-primary">•</span>
                          <span className="text-base leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Projects;
