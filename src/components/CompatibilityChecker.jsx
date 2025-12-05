import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Loader2, 
  Play, 
  Cpu,
  HardDrive,
  Gauge,
  Zap,
  TrendingUp,
  Info
} from 'lucide-react';
import { scanService } from '@/services/api';

const getStatusIcon = (status) => {
  switch (status?.toLowerCase()) {
    case 'compatible':
    case 'excellent':
    case 'good':
      return <CheckCircle2 className="h-5 w-5 text-emerald-500" />;
    case 'warning':
    case 'average':
      return <AlertTriangle className="h-5 w-5 text-amber-500" />;
    case 'incompatible':
    case 'poor':
      return <XCircle className="h-5 w-5 text-red-500" />;
    default:
      return <Info className="h-5 w-5 text-blue-500" />;
  }
};

const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'compatible':
    case 'excellent':
      return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    case 'good':
      return 'text-green-600 bg-green-50 border-green-200';
    case 'warning':
    case 'average':
      return 'text-amber-600 bg-amber-50 border-amber-200';
    case 'incompatible':
    case 'poor':
      return 'text-red-600 bg-red-50 border-red-200';
    default:
      return 'text-blue-600 bg-blue-50 border-blue-200';
  }
};

export default function CompatibilityChecker() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const runCheck = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await scanService.checkCompatibility();
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to check compatibility');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Card with Action */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="border-2 bg-gradient-to-br from-background to-primary/5">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Gauge className="h-6 w-6 text-primary" />
                  Compatibility Checker
                </CardTitle>
                <CardDescription className="mt-2">
                  Analyze if your hardware can run your installed software smoothly
                </CardDescription>
              </div>
              <Button 
                onClick={runCheck} 
                disabled={loading}
                size="lg"
                className="gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5" />
                    Run Check
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
        </Card>
      </motion.div>

      {/* Error Alert */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Alert variant="destructive">
              <XCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Hardware Rating */}
            {result.hardware_rating && (
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cpu className="h-5 w-5 text-primary" />
                    Hardware Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Overall Score */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-muted-foreground">Overall Score</div>
                      <div className="text-4xl font-bold text-primary mt-1">
                        {result.hardware_rating.overall_score}
                        <span className="text-xl text-muted-foreground">/100</span>
                      </div>
                    </div>
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", delay: 0.2 }}
                      className="w-24 h-24"
                    >
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="48"
                          cy="48"
                          r="40"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="none"
                          className="text-gray-200"
                        />
                        <motion.circle
                          cx="48"
                          cy="48"
                          r="40"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="none"
                          className="text-primary"
                          strokeDasharray={`${2 * Math.PI * 40}`}
                          initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                          animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - result.hardware_rating.overall_score / 100) }}
                          transition={{ duration: 1, delay: 0.3 }}
                          strokeLinecap="round"
                        />
                      </svg>
                    </motion.div>
                  </div>

                  {/* Component Ratings */}
                  <div className="grid gap-4 md:grid-cols-2">
                    {result.hardware_rating.cpu_rating && (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className={`p-4 rounded-lg border-2 ${getStatusColor(result.hardware_rating.cpu_rating)}`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold">CPU</span>
                          {getStatusIcon(result.hardware_rating.cpu_rating)}
                        </div>
                        <Badge variant="outline" className="bg-white/50">
                          {result.hardware_rating.cpu_rating}
                        </Badge>
                      </motion.div>
                    )}

                    {result.hardware_rating.ram_rating && (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className={`p-4 rounded-lg border-2 ${getStatusColor(result.hardware_rating.ram_rating)}`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold">RAM</span>
                          {getStatusIcon(result.hardware_rating.ram_rating)}
                        </div>
                        <Badge variant="outline" className="bg-white/50">
                          {result.hardware_rating.ram_rating}
                        </Badge>
                      </motion.div>
                    )}

                    {result.hardware_rating.gpu_rating && (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 }}
                        className={`p-4 rounded-lg border-2 ${getStatusColor(result.hardware_rating.gpu_rating)}`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold">GPU</span>
                          {getStatusIcon(result.hardware_rating.gpu_rating)}
                        </div>
                        <Badge variant="outline" className="bg-white/50">
                          {result.hardware_rating.gpu_rating}
                        </Badge>
                      </motion.div>
                    )}

                    {result.hardware_rating.storage_rating && (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 }}
                        className={`p-4 rounded-lg border-2 ${getStatusColor(result.hardware_rating.storage_rating)}`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold">Storage</span>
                          {getStatusIcon(result.hardware_rating.storage_rating)}
                        </div>
                        <Badge variant="outline" className="bg-white/50">
                          {result.hardware_rating.storage_rating}
                        </Badge>
                      </motion.div>
                    )}
                  </div>

                  {/* Bottlenecks */}
                  {result.hardware_rating.bottlenecks?.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="space-y-2"
                    >
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-amber-500" />
                        Bottlenecks Detected
                      </h4>
                      <div className="space-y-1">
                        {result.hardware_rating.bottlenecks.map((bottleneck, idx) => (
                          <div key={idx} className="text-sm text-muted-foreground pl-6">
                            • {bottleneck}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Recommendations */}
                  {result.hardware_rating.recommendations?.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.9 }}
                      className="space-y-2"
                    >
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        Recommendations
                      </h4>
                      <div className="space-y-1">
                        {result.hardware_rating.recommendations.map((rec, idx) => (
                          <div key={idx} className="text-sm text-muted-foreground pl-6">
                            • {rec}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Software Compatibility */}
            {result.software_compatibility && (
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <HardDrive className="h-5 w-5 text-primary" />
                    Software Compatibility
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Summary Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-center p-4 rounded-lg bg-emerald-50 border border-emerald-200"
                    >
                      <div className="text-3xl font-bold text-emerald-600">
                        {result.software_compatibility.compatible_count}
                      </div>
                      <div className="text-sm text-emerald-700 mt-1">Compatible</div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-center p-4 rounded-lg bg-amber-50 border border-amber-200"
                    >
                      <div className="text-3xl font-bold text-amber-600">
                        {result.software_compatibility.warning_count}
                      </div>
                      <div className="text-sm text-amber-700 mt-1">Warnings</div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="text-center p-4 rounded-lg bg-red-50 border border-red-200"
                    >
                      <div className="text-3xl font-bold text-red-600">
                        {result.software_compatibility.incompatible_count}
                      </div>
                      <div className="text-sm text-red-700 mt-1">Issues</div>
                    </motion.div>
                  </div>

                  {/* Detailed Analysis */}
                  {result.software_compatibility.detailed_analysis?.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm">Detailed Analysis</h4>
                      <div className="space-y-2 max-h-96 overflow-y-auto">
                        {result.software_compatibility.detailed_analysis.map((item, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 + idx * 0.05 }}
                            className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/5 transition-colors"
                          >
                            <div className="mt-0.5">{getStatusIcon(item.status)}</div>
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-sm">{item.software_name || item.name}</div>
                              <div className="text-xs text-muted-foreground mt-1">
                                {item.analysis || item.message}
                              </div>
                            </div>
                            <Badge variant="outline" className={getStatusColor(item.status)}>
                              {item.status}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Performance Issues */}
                  {result.software_compatibility.performance_issues?.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                      className="space-y-2"
                    >
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        <Zap className="h-4 w-4 text-amber-500" />
                        Performance Issues
                      </h4>
                      <div className="space-y-1">
                        {result.software_compatibility.performance_issues.map((issue, idx) => (
                          <div key={idx} className="text-sm text-muted-foreground pl-6">
                            • {issue}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Optimization Tips */}
                  {result.software_compatibility.optimization_tips?.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.1 }}
                      className="space-y-2"
                    >
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        Optimization Tips
                      </h4>
                      <div className="space-y-1">
                        {result.software_compatibility.optimization_tips.map((tip, idx) => (
                          <div key={idx} className="text-sm text-muted-foreground pl-6">
                            • {tip}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty State */}
      {!loading && !result && !error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-dashed border-2">
            <CardContent className="py-12">
              <div className="text-center space-y-4">
                <Gauge className="h-16 w-16 text-muted-foreground mx-auto opacity-50" />
                <div>
                  <h3 className="font-semibold text-lg">Ready to Analyze</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Click "Run Check" to analyze your system's compatibility
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
