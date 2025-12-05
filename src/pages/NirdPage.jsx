import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Award,
  Lock,
  Leaf,
  Cpu,
  Users,
  Share2,
  ChevronDown,
  ChevronUp,
  Info,
  Loader2,
  AlertCircle,
  BookOpen,
  Lightbulb
} from 'lucide-react';
import { scanService } from '@/services/api';
import { Button } from '@/components/ui/button';

const categoryInfo = {
  software_freedom: {
    title: 'Software Freedom',
    icon: Lock,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    description: 'Measures your usage of free and open-source software (FOSS) versus proprietary solutions.',
    whatItMeans: 'Software freedom refers to users\' rights to run, study, modify, and distribute software. Higher scores indicate greater independence from proprietary software vendors.',
    whyItMatters: [
      'Avoid vendor lock-in and dependence on single companies',
      'Maintain control over your computing environment',
      'Support transparent and auditable code',
      'Contribute to community-driven development'
    ],
    howToImprove: [
      'Replace proprietary software with open-source alternatives',
      'Use operating systems like Linux or BSD',
      'Choose FOSS applications when possible',
      'Support projects through contributions or donations'
    ]
  },
  hardware_sustainability: {
    title: 'Hardware Sustainability',
    icon: Leaf,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    description: 'Evaluates the age, energy efficiency, and environmental impact of your hardware.',
    whatItMeans: 'This measures how sustainable your hardware choices are, considering factors like device age, repairability, and energy consumption.',
    whyItMatters: [
      'Reduce electronic waste and environmental impact',
      'Lower energy consumption and carbon footprint',
      'Extend device lifespan through proper maintenance',
      'Support circular economy principles'
    ],
    howToImprove: [
      'Keep devices longer by maintaining and upgrading components',
      'Choose energy-efficient hardware',
      'Repair instead of replace when possible',
      'Recycle old equipment responsibly'
    ]
  },
  digital_sobriety: {
    title: 'Digital Sobriety',
    icon: Cpu,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    description: 'Assesses resource efficiency and minimalism in your digital practices.',
    whatItMeans: 'Digital sobriety promotes reasonable and conscious use of digital resources, avoiding unnecessary consumption of computing power, storage, and bandwidth.',
    whyItMatters: [
      'Reduce overall digital carbon footprint',
      'Improve system performance through optimization',
      'Lower energy costs and resource usage',
      'Promote mindful technology consumption'
    ],
    howToImprove: [
      'Remove unused applications and files',
      'Use lightweight software alternatives',
      'Optimize system resource usage',
      'Avoid resource-intensive applications when simpler options exist'
    ]
  },
  digital_inclusion: {
    title: 'Digital Inclusion',
    icon: Users,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    description: 'Measures accessibility and inclusiveness of your digital environment.',
    whatItMeans: 'Digital inclusion ensures technology is accessible to all users, regardless of disabilities, technical skills, or resources.',
    whyItMatters: [
      'Enable equal access to digital tools and information',
      'Support users with different abilities and needs',
      'Reduce digital divide and exclusion',
      'Create more accessible and usable systems'
    ],
    howToImprove: [
      'Use accessibility features and tools',
      'Choose software with good accessibility support',
      'Keep systems updated for security and compatibility',
      'Use lightweight alternatives for older hardware'
    ]
  },
  interoperability_openness: {
    title: 'Interoperability & Openness',
    icon: Share2,
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-50',
    borderColor: 'border-cyan-200',
    description: 'Evaluates how well your systems and data work across different platforms and tools.',
    whatItMeans: 'Interoperability measures the ability to exchange and use data across different systems, applications, and platforms without restrictions.',
    whyItMatters: [
      'Avoid data lock-in and format dependencies',
      'Enable seamless collaboration and data sharing',
      'Future-proof your data and workflows',
      'Maintain flexibility in tool choices'
    ],
    howToImprove: [
      'Use open file formats (ODF, PDF, HTML, etc.)',
      'Choose software supporting standard protocols',
      'Export data in portable formats',
      'Prefer cross-platform compatible tools'
    ]
  }
};

function CategoryCard({ category, data, index }) {
  const [expanded, setExpanded] = useState(false);
  const info = categoryInfo[category];
  const score = data?.score || 0;

  if (!info) return null;

  const Icon = info.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className={`border-2 ${info.borderColor} overflow-hidden`}>
        <CardHeader className={`${info.bgColor} cursor-pointer`} onClick={() => setExpanded(!expanded)}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white shadow-sm">
                <Icon className={`h-5 w-5 ${info.color}`} />
              </div>
              <div>
                <CardTitle className="text-lg">{info.title}</CardTitle>
                <CardDescription className="text-xs mt-1">{info.description}</CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className={`text-3xl font-bold ${info.color}`}>{score.toFixed(1)}</div>
                <div className="text-xs text-muted-foreground">/ 100</div>
              </div>
              {expanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-4">
          <Progress value={score} className="h-2 mb-4" />

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="space-y-4 overflow-hidden"
              >
                {/* What It Means */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-primary" />
                    What It Means
                  </h4>
                  <p className="text-sm text-muted-foreground pl-6">
                    {info.whatItMeans}
                  </p>
                </div>

                {/* Why It Matters */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <Info className="h-4 w-4 text-primary" />
                    Why It Matters
                  </h4>
                  <ul className="space-y-1 pl-6">
                    {info.whyItMatters.map((item, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground list-disc">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* How to Improve */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-amber-500" />
                    How to Improve
                  </h4>
                  <ul className="space-y-1 pl-6">
                    {info.howToImprove.map((item, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground list-disc">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Details if available */}
                {data && Object.keys(data).length > 1 && (
                  <div className="space-y-2 pt-2 border-t">
                    <h4 className="font-semibold text-sm">Score Breakdown</h4>
                    <div className="grid gap-2">
                      {Object.entries(data).map(([key, value]) => {
                        if (key === 'score' || typeof value !== 'number') return null;
                        const label = key.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
                        return (
                          <div key={key} className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">{label}</span>
                            <span className="font-medium">{value.toFixed(1)}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function NirdPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nirdData, setNirdData] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await scanService.getNirdScore();
      setNirdData(data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError('No NIRD score data found. Please run a system scan first.');
      } else {
        setError(err.response?.data?.detail || err.message || 'Failed to load NIRD data');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground">Loading NIRD analysis...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  const nirdScore = nirdData?.nird_score || 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">NIRD Analysis</h1>
        <p className="text-muted-foreground text-lg">
          Understanding your Numérique Inclusif, Responsable et Durable score
        </p>
      </div>

      {/* Overall Score Hero */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-background to-primary/5">
          <CardHeader>
            <div className="flex items-center justify-center gap-4 flex-col md:flex-row">
              <div className="p-4 rounded-2xl bg-primary/10">
                <Award className="h-12 w-12 text-primary" />
              </div>
              <div className="text-center md:text-left">
                <CardDescription className="text-base">Overall NIRD Score</CardDescription>
                <CardTitle className="text-6xl md:text-7xl text-primary mt-2">
                  {nirdScore.toFixed(1)}
                </CardTitle>
                <Badge className={`mt-3 ${
                  nirdScore >= 70 ? 'bg-emerald-500' :
                  nirdScore >= 50 ? 'bg-blue-500' :
                  nirdScore >= 30 ? 'bg-amber-500' : 'bg-orange-500'
                }`}>
                  {nirdScore >= 70 ? 'Excellent Performance' :
                   nirdScore >= 50 ? 'Good Progress' :
                   nirdScore >= 30 ? 'Fair - Room for Improvement' : 'Needs Attention'}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="bg-white/50 rounded-lg p-4 space-y-2">
              <h4 className="font-semibold flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                What is NIRD?
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                NIRD (Numérique Inclusif, Responsable et Durable) is a comprehensive metric that evaluates 
                the digital responsibility of your computing environment. It considers five key dimensions: 
                software freedom, hardware sustainability, digital sobriety, digital inclusion, and 
                interoperability. A higher score indicates a more ethical, sustainable, and responsible 
                digital practice.
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Category Breakdown */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Score Breakdown</h2>
        <div className="space-y-4">
          {nirdData.software_freedom && (
            <CategoryCard
              category="software_freedom"
              data={nirdData.software_freedom}
              index={0}
            />
          )}
          {nirdData.hardware_sustainability && (
            <CategoryCard
              category="hardware_sustainability"
              data={nirdData.hardware_sustainability}
              index={1}
            />
          )}
          {nirdData.digital_sobriety && (
            <CategoryCard
              category="digital_sobriety"
              data={nirdData.digital_sobriety}
              index={2}
            />
          )}
          {nirdData.digital_inclusion && (
            <CategoryCard
              category="digital_inclusion"
              data={nirdData.digital_inclusion}
              index={3}
            />
          )}
          {nirdData.interoperability_openness && (
            <CategoryCard
              category="interoperability_openness"
              data={nirdData.interoperability_openness}
              index={4}
            />
          )}
        </div>
      </div>

      {/* General Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-amber-500" />
            General Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            <li className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              Click on each category above to learn more about what it measures and how to improve
            </li>
            <li className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              Focus on areas with lower scores for the biggest impact on your overall NIRD score
            </li>
            <li className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              Check the Software page to find open-source alternatives for your installed applications
            </li>
            <li className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              Run regular scans to track your progress over time
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
