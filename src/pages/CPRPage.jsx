import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import {
  Heart,
  AlertTriangle,
  Wrench,
  Download,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Loader2,
  AlertCircle,
  TrendingUp,
  DollarSign,
  Zap,
  Package,
  MonitorSmartphone,
  Sparkles,
  Info,
  ExternalLink,
} from 'lucide-react';
import { cprService } from '@/services/api';

const severityConfig = {
  critical: {
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    badgeVariant: 'destructive',
    icon: AlertTriangle,
  },
  high: {
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    badgeVariant: 'default',
    icon: AlertCircle,
  },
  medium: {
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200',
    badgeVariant: 'secondary',
    icon: Info,
  },
  low: {
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    badgeVariant: 'outline',
    icon: Info,
  },
};

const priorityConfig = {
  high: {
    color: 'text-rose-600',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-200',
  },
  medium: {
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
  },
  low: {
    color: 'text-slate-600',
    bgColor: 'bg-slate-50',
    borderColor: 'border-slate-200',
  },
};

const HealthScoreCard = ({ score, performanceBoost }) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = score / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score]);

  const getHealthColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    if (score >= 20) return 'text-orange-600';
    return 'text-red-600';
  };

  const getHealthGradient = (score) => {
    if (score >= 80) return 'from-green-500 to-emerald-600';
    if (score >= 60) return 'from-blue-500 to-cyan-600';
    if (score >= 40) return 'from-yellow-500 to-amber-600';
    if (score >= 20) return 'from-orange-500 to-red-600';
    return 'from-red-600 to-rose-700';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-2 shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6 text-rose-500" />
            <CardTitle>System Health Score</CardTitle>
          </div>
          <CardDescription>Overall performance and optimization status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Circular Score Display */}
            <div className="relative">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full -rotate-90">
                  {/* Background circle */}
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="none"
                    className="text-gray-200"
                  />
                  {/* Progress circle */}
                  <motion.circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ strokeDasharray: '552', strokeDashoffset: '552' }}
                    animate={{ strokeDashoffset: `${552 - (552 * animatedScore) / 100}` }}
                    transition={{ duration: 2, ease: 'easeOut' }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" className={`${getHealthGradient(score).split(' ')[0].replace('from-', 'text-')}`} stopColor="currentColor" />
                      <stop offset="100%" className={`${getHealthGradient(score).split(' ')[1].replace('to-', 'text-')}`} stopColor="currentColor" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div
                      className={`text-5xl font-bold ${getHealthColor(score)}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      {animatedScore}
                    </motion.div>
                    <div className="text-sm text-muted-foreground mt-1">out of 100</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Boost Info */}
            <div className="flex-1 space-y-4">
              <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-100">
                <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <div className="font-semibold text-blue-900">Expected Performance Boost</div>
                  <div className="text-lg font-bold text-blue-600 mt-1">{performanceBoost}</div>
                  <div className="text-sm text-blue-700 mt-1">with recommended changes</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const WeakPointItem = ({ weakPoint, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  const config = severityConfig[weakPoint.severity] || severityConfig.medium;
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className={`border-l-4 ${config.borderColor} hover:shadow-md transition-shadow`}>
        <CardContent className="p-4">
          <div
            className="flex items-start justify-between cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="flex items-start gap-3 flex-1">
              <Icon className={`h-5 w-5 ${config.color} mt-0.5`} />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold">{weakPoint.component}</span>
                  <Badge variant={config.badgeVariant} className="text-xs">
                    {weakPoint.severity.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{weakPoint.issue}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm">
              {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mt-4 space-y-3 pt-4 border-t">
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground uppercase mb-1">
                      Impact
                    </div>
                    <p className="text-sm">{weakPoint.impact}</p>
                  </div>
                  <div className={`p-3 ${config.bgColor} rounded-lg`}>
                    <div className="text-xs font-semibold text-muted-foreground uppercase mb-1">
                      Recommended Action
                    </div>
                    <p className="text-sm font-medium">{weakPoint.recommended_action}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const HardwareRecommendationCard = ({ recommendation, index }) => {
  const priorityStyle = priorityConfig[recommendation.priority] || priorityConfig.low;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className={`border-l-4 ${priorityStyle.borderColor} hover:shadow-md transition-shadow`}>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2">
                <Wrench className={`h-5 w-5 ${priorityStyle.color}`} />
                <Badge variant="outline" className="text-xs uppercase">
                  {recommendation.type.replace('_', ' ')}
                </Badge>
                <Badge className="text-xs">{recommendation.priority}</Badge>
              </div>

              <div>
                <div className="font-semibold text-lg mb-1">{recommendation.component}</div>
                <div className="text-sm text-muted-foreground">
                  Current: <span className="font-medium">{recommendation.current_state}</span>
                </div>
              </div>

              <div className={`p-3 ${priorityStyle.bgColor} rounded-lg`}>
                <div className="text-xs font-semibold uppercase mb-1">Suggested Change</div>
                <p className="font-medium text-sm">{recommendation.suggested_change}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-start gap-2">
                  <TrendingUp className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <div className="text-xs text-muted-foreground">Expected Improvement</div>
                    <div className="text-sm font-medium">{recommendation.expected_improvement}</div>
                  </div>
                </div>
                {recommendation.estimated_cost && (
                  <div className="flex items-start gap-2">
                    <DollarSign className="h-4 w-4 text-blue-600 mt-0.5" />
                    <div>
                      <div className="text-xs text-muted-foreground">Estimated Cost</div>
                      <div className="text-sm font-medium">{recommendation.estimated_cost}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const SoftwareAlternativeCard = ({ alternative, index }) => {
  const difficultyColor = {
    easy: 'text-green-600 bg-green-50 border-green-200',
    moderate: 'text-yellow-600 bg-yellow-50 border-yellow-200',
    hard: 'text-red-600 bg-red-50 border-red-200',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="hover:shadow-lg transition-all hover:border-primary/50">
        <CardContent className="p-4">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-lg">{alternative.alternative_name}</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Replaces: <span className="font-medium">{alternative.original_software}</span>
                </div>
              </div>
              <Badge variant="outline" className="text-xs">
                {alternative.license}
              </Badge>
            </div>

            <div className="space-y-2">
              <div>
                <div className="text-xs font-semibold text-muted-foreground uppercase mb-1">
                  Why Better
                </div>
                <p className="text-sm">{alternative.why_better}</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Compatibility</div>
                  <div className="text-sm font-medium">{alternative.compatibility}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Migration</div>
                  <Badge
                    variant="outline"
                    className={`text-xs ${difficultyColor[alternative.migration_difficulty]}`}
                  >
                    {alternative.migration_difficulty}
                  </Badge>
                </div>
              </div>
            </div>

            {alternative.download_link && (
              <Button variant="outline" className="w-full gap-2" asChild>
                <a href={alternative.download_link} target="_blank" rel="noopener noreferrer">
                  <Download className="h-4 w-4" />
                  Download
                  <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const OSRecommendationCard = ({ osRec, index }) => {
  const transitionColor = {
    easy: 'text-green-600',
    moderate: 'text-yellow-600',
    hard: 'text-red-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="hover:shadow-lg transition-all hover:border-primary/50">
        <CardContent className="p-4">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <MonitorSmartphone className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-semibold text-lg">{osRec.os_name}</div>
                  {osRec.version && (
                    <div className="text-sm text-muted-foreground">{osRec.version}</div>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <Badge variant="outline" className="text-xs uppercase">
                  {osRec.type}
                </Badge>
                {osRec.is_free && (
                  <Badge className="text-xs bg-green-600">FREE</Badge>
                )}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-muted-foreground uppercase mb-1">
                Why Recommended
              </div>
              <p className="text-sm">{osRec.why_recommended}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-muted-foreground mb-1">Performance Gain</div>
                <div className="text-sm font-medium text-green-600">
                  {osRec.expected_performance_gain}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Transition</div>
                <div className={`text-sm font-medium ${transitionColor[osRec.ease_of_transition]}`}>
                  {osRec.ease_of_transition}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm">
              {osRec.min_requirements_met ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <span className="text-green-600">Requirements met</span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-4 w-4 text-orange-600" />
                  <span className="text-orange-600">Check requirements</span>
                </>
              )}
            </div>

            {osRec.download_link && (
              <Button variant="outline" className="w-full gap-2" asChild>
                <a href={osRec.download_link} target="_blank" rel="noopener noreferrer">
                  <Download className="h-4 w-4" />
                  Download
                  <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const QuickWinsSection = ({ quickWins }) => {
  const [checkedItems, setCheckedItems] = useState([]);

  const toggleCheck = (index) => {
    setCheckedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-yellow-500" />
          <CardTitle>Quick Wins</CardTitle>
        </div>
        <CardDescription>Immediate free optimizations you can do now</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {quickWins.map((win, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`flex items-start gap-3 p-3 rounded-lg border transition-all cursor-pointer hover:shadow-sm ${
                checkedItems.includes(index)
                  ? 'bg-green-50 border-green-200'
                  : 'bg-slate-50 border-slate-200 hover:border-slate-300'
              }`}
              onClick={() => toggleCheck(index)}
            >
              <div className="mt-0.5">
                {checkedItems.includes(index) ? (
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                ) : (
                  <div className="h-5 w-5 rounded-full border-2 border-slate-300" />
                )}
              </div>
              <span
                className={`text-sm flex-1 ${
                  checkedItems.includes(index)
                    ? 'line-through text-muted-foreground'
                    : 'text-foreground'
                }`}
              >
                {win}
              </span>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default function CPRPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [analysisParams, setAnalysisParams] = useState({
    budget: '',
    useCases: '',
    complaints: '',
  });

  const runAnalysis = async () => {
    setLoading(true);
    setError(null);

    try {
      const params = {};
      if (analysisParams.budget) params.budget = parseFloat(analysisParams.budget);
      if (analysisParams.useCases) params.useCases = analysisParams.useCases;
      if (analysisParams.complaints) params.complaints = analysisParams.complaints;

      const result = await cprService.analyzeFromScan(params);
      setData(result);
    } catch (err) {
      if (err.response?.status === 404) {
        setError('No scan data found. Please run a system scan first from the home page.');
      } else {
        setError(err.response?.data?.detail || err.message || 'Failed to run CPR analysis');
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
          <p className="text-muted-foreground">Analyzing your system...</p>
          <p className="text-sm text-muted-foreground">This may take a moment</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
        <Button onClick={() => setError(null)}>Try Again</Button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              Computer Performance Revival
            </h1>
            <p className="text-muted-foreground text-lg">
              AI-powered analysis to revive and optimize your system
            </p>
          </div>
        </motion.div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Start CPR Analysis
            </CardTitle>
            <CardDescription>
              Get personalized recommendations to improve performance, reduce costs, and optimize your
              system
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Budget (optional, in USD)
                </label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder="e.g., 200"
                  value={analysisParams.budget}
                  onChange={(e) =>
                    setAnalysisParams({ ...analysisParams, budget: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Primary Use Cases (comma-separated, optional)
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder="e.g., gaming, programming, video editing"
                  value={analysisParams.useCases}
                  onChange={(e) =>
                    setAnalysisParams({ ...analysisParams, useCases: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Performance Complaints (comma-separated, optional)
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder="e.g., slow boot, freezes, crashes"
                  value={analysisParams.complaints}
                  onChange={(e) =>
                    setAnalysisParams({ ...analysisParams, complaints: e.target.value })
                  }
                />
              </div>
            </div>
            <Button onClick={runAnalysis} className="w-full gap-2" size="lg">
              <Heart className="h-5 w-5" />
              Run CPR Analysis
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              CPR Analysis Results
            </h1>
            <p className="text-muted-foreground text-lg mt-1">{data.summary}</p>
          </div>
          <Button onClick={() => setData(null)} variant="outline">
            New Analysis
          </Button>
        </div>
      </motion.div>

      {/* Health Score */}
      <HealthScoreCard
        score={data.overall_health_score}
        performanceBoost={data.estimated_performance_boost}
      />

      {/* Weak Points */}
      {data.weak_points && data.weak_points.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                <CardTitle>Weak Points Identified</CardTitle>
              </div>
              <CardDescription>
                Issues affecting your system performance ({data.weak_points.length} found)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {data.weak_points.map((wp, idx) => (
                  <WeakPointItem key={idx} weakPoint={wp} index={idx} />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Hardware Recommendations */}
      {data.hardware_recommendations && data.hardware_recommendations.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Wrench className="h-5 w-5 text-blue-500" />
                <CardTitle>Hardware Recommendations</CardTitle>
              </div>
              <CardDescription>
                Prioritized upgrades and optimizations ({data.hardware_recommendations.length}{' '}
                suggestions)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {data.hardware_recommendations.map((rec, idx) => (
                  <HardwareRecommendationCard key={idx} recommendation={rec} index={idx} />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Software Alternatives */}
      {data.software_alternatives && data.software_alternatives.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5 text-purple-500" />
                <CardTitle>Open-Source Alternatives</CardTitle>
              </div>
              <CardDescription>
                Free software replacements to reduce costs ({data.software_alternatives.length}{' '}
                alternatives)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {data.software_alternatives.map((alt, idx) => (
                  <SoftwareAlternativeCard key={idx} alternative={alt} index={idx} />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* OS Recommendations */}
      {data.os_recommendations && data.os_recommendations.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <MonitorSmartphone className="h-5 w-5 text-green-500" />
                <CardTitle>Operating System Recommendations</CardTitle>
              </div>
              <CardDescription>
                Optimal OS choices for your hardware ({data.os_recommendations.length}{' '}
                recommendations)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {data.os_recommendations.map((os, idx) => (
                  <OSRecommendationCard key={idx} osRec={os} index={idx} />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Quick Wins */}
      {data.quick_wins && data.quick_wins.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <QuickWinsSection quickWins={data.quick_wins} />
        </motion.div>
      )}
    </div>
  );
}
