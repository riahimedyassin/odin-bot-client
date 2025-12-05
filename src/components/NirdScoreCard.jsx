import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  Leaf,
  Lock,
  Cpu,
  Users,
  Share2,
  Sparkles,
  Award
} from 'lucide-react';

const getScoreColor = (score) => {
  if (score >= 70) return 'text-emerald-500';
  if (score >= 50) return 'text-amber-500';
  if (score >= 30) return 'text-orange-500';
  return 'text-red-500';
};

const getScoreGradient = (score) => {
  if (score >= 70) return 'from-emerald-500 via-teal-500 to-cyan-500';
  if (score >= 50) return 'from-amber-500 via-yellow-500 to-orange-400';
  if (score >= 30) return 'from-orange-500 via-red-400 to-pink-500';
  return 'from-red-500 via-rose-500 to-pink-600';
};

const getScoreBg = (score) => {
  if (score >= 70) return 'bg-emerald-500/10 border-emerald-500/20';
  if (score >= 50) return 'bg-amber-500/10 border-amber-500/20';
  if (score >= 30) return 'bg-orange-500/10 border-orange-500/20';
  return 'bg-red-500/10 border-red-500/20';
};

const ScoreMetric = ({ title, score, icon: Icon, index }) => {
  const colorClass = getScoreColor(score);
  const bgClass = getScoreBg(score);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className={`relative overflow-hidden rounded-2xl border-2 ${bgClass} backdrop-blur-sm p-6`}
    >
      <div className="flex items-start justify-between mb-4">
        <motion.div 
          className={`p-3 rounded-xl ${colorClass} bg-current/10`}
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          <Icon className="h-5 w-5" />
        </motion.div>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
        >
          <Badge variant="outline" className={`${colorClass} border-current`}>
            {score >= 70 ? 'Excellent' : score >= 50 ? 'Good' : score >= 30 ? 'Fair' : 'Low'}
          </Badge>
        </motion.div>
      </div>
      
      <h3 className="text-sm font-medium text-muted-foreground mb-2">{title}</h3>
      
      <div className="space-y-3">
        <motion.div 
          className={`text-4xl font-bold ${colorClass}`}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
        >
          {score.toFixed(1)}
          <span className="text-lg text-muted-foreground ml-1">/100</span>
        </motion.div>
        
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: index * 0.1 + 0.4, duration: 0.8 }}
          className="origin-left"
        >
          <Progress value={score} className="h-2" />
        </motion.div>
      </div>

      {/* Decorative gradient */}
      <div className={`absolute -right-12 -bottom-12 w-32 h-32 bg-gradient-to-br ${getScoreGradient(score)} opacity-10 rounded-full blur-2xl`} />
    </motion.div>
  );
};

export default function NirdScoreCard({ nirdData }) {
  if (!nirdData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>NIRD Score</CardTitle>
          <CardDescription>No NIRD score data available</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const nirdScore = nirdData.nird_score || 0;
  const gradient = getScoreGradient(nirdScore);
  const colorClass = getScoreColor(nirdScore);

  const categories = [
    { title: 'Software Freedom', score: nirdData.software_freedom?.score || 0, icon: Lock },
    { title: 'Hardware Sustainability', score: nirdData.hardware_sustainability?.score || 0, icon: Leaf },
    { title: 'Digital Sobriety', score: nirdData.digital_sobriety?.score || 0, icon: Cpu },
    { title: 'Digital Inclusion', score: nirdData.digital_inclusion?.score || 0, icon: Users },
    { title: 'Interoperability', score: nirdData.interoperability_openness?.score || 0, icon: Share2 },
  ];

  return (
    <div className="space-y-6">
      {/* Hero NIRD Score - Centered and Prominent */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="relative"
      >
        <Card className="border-2 overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          
          <CardHeader className="text-center pb-4">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-center gap-2 mb-2"
            >
              <Award className={`h-6 w-6 ${colorClass}`} />
              <CardTitle className="text-2xl">NIRD Score</CardTitle>
            </motion.div>
            <CardDescription className="text-base">
              Numérique Inclusif, Responsable et Durable
            </CardDescription>
          </CardHeader>

          <CardContent className="pb-8">
            <div className="flex flex-col items-center justify-center">
              {/* Main Score Circle */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                className="relative mb-6"
              >
                <div className={`relative w-64 h-64 rounded-full bg-gradient-to-br ${gradient} p-1 shadow-2xl`}>
                  <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                    <div className="text-center">
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex items-baseline justify-center"
                      >
                        <motion.span 
                          className={`text-7xl font-black ${colorClass}`}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.6, type: "spring" }}
                        >
                          {Math.round(nirdScore)}
                        </motion.span>
                        <span className="text-3xl text-muted-foreground ml-2">/100</span>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7 }}
                        className="mt-2"
                      >
                        <Badge className={`${colorClass} bg-current/10 border-current text-lg px-4 py-1`}>
                          {nirdScore >= 70 ? '🌟 Excellent' : 
                           nirdScore >= 50 ? '✨ Good' : 
                           nirdScore >= 30 ? '💫 Fair' : '⚠️ Needs Work'}
                        </Badge>
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Floating particles */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className={`absolute w-2 h-2 rounded-full bg-gradient-to-r ${gradient}`}
                    style={{
                      top: `${20 + Math.sin(i) * 40}%`,
                      left: `${20 + Math.cos(i) * 40}%`,
                    }}
                    animate={{
                      y: [0, -10, 0],
                      opacity: [0.3, 0.8, 0.3],
                    }}
                    transition={{
                      duration: 2 + i * 0.3,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </motion.div>

              {/* System Summary */}
              {nirdData.summary && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-3xl"
                >
                  <div className="text-center p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <div className="text-3xl font-bold text-primary">{nirdData.summary.total_software}</div>
                    <div className="text-sm text-muted-foreground mt-1">Applications</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-accent/5 border border-accent/10">
                    <div className="text-3xl font-bold text-accent">{nirdData.summary.cpu_cores}</div>
                    <div className="text-sm text-muted-foreground mt-1">CPU Cores</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <div className="text-3xl font-bold text-primary">{nirdData.summary.ram_gb.toFixed(0)}</div>
                    <div className="text-sm text-muted-foreground mt-1">GB RAM</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-accent/5 border border-accent/10">
                    <div className="text-3xl font-bold text-accent">
                      {nirdData.software_freedom?.open_source_percentage?.toFixed(0) || 0}%
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">Open Source</div>
                  </div>
                </motion.div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Category Scores Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => (
          <ScoreMetric key={category.title} {...category} index={index} />
        ))}
      </div>
    </div>
  );
}
