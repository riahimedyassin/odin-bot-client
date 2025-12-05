import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Activity,
  Package,
  Cpu,
  HardDrive,
  TrendingUp,
  ArrowRight,
  Loader2,
  AlertCircle,
  Calendar,
  Award
} from 'lucide-react';
import { scanService } from '@/services/api';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await scanService.getLatestScan();
      setData(result);
    } catch (err) {
      if (err.response?.status === 404) {
        setError('No scan data found. Please run a system scan to get started.');
      } else {
        setError(err.response?.data?.detail || err.message || 'Failed to load data');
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
          <p className="text-muted-foreground">Loading dashboard...</p>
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

  const nirdScore = data?.nird?.nird_score || 0;
  const softwareCount = data?.scan?.software?.total_software || 0;
  const cpuName = data?.scan?.hardware?.cpu?.name || 'Unknown CPU';
  const ramGb = data?.scan?.hardware?.ram?.total_gb || 0;

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Welcome to Odin
          </h1>
          <p className="text-muted-foreground text-lg">
            Your system's digital responsibility overview
          </p>
        </div>
      </motion.div>

      {/* Key Metrics - Hero Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* NIRD Score - Prominent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="md:col-span-2"
        >
          <Card 
            className="border-2 border-primary/20 cursor-pointer hover:border-primary/40 transition-all hover:shadow-lg"
            onClick={() => navigate('/nird')}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardDescription>NIRD Score</CardDescription>
                    <CardTitle className="text-5xl mt-1 text-primary">
                      {nirdScore.toFixed(1)}
                    </CardTitle>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Numérique Inclusif, Responsable et Durable
                </p>
                <Badge className={
                  nirdScore >= 70 ? 'bg-emerald-500' :
                  nirdScore >= 50 ? 'bg-blue-500' :
                  nirdScore >= 30 ? 'bg-amber-500' : 'bg-orange-500'
                }>
                  {nirdScore >= 70 ? 'Excellent' :
                   nirdScore >= 50 ? 'Good' :
                   nirdScore >= 30 ? 'Fair' : 'Needs Work'}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Software Count */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card 
            className="cursor-pointer hover:shadow-lg transition-all"
            onClick={() => navigate('/software')}
          >
            <CardHeader>
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Package className="h-4 w-4" />
                <CardDescription>Software</CardDescription>
              </div>
              <CardTitle className="text-4xl">{softwareCount}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Applications</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Hardware Summary */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card 
            className="cursor-pointer hover:shadow-lg transition-all"
            onClick={() => navigate('/hardware')}
          >
            <CardHeader>
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Cpu className="h-4 w-4" />
                <CardDescription>Hardware</CardDescription>
              </div>
              <CardTitle className="text-xl truncate">{ramGb.toFixed(0)} GB RAM</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground truncate">{cpuName.split(' ').slice(0, 3).join(' ')}</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
            <CardDescription>Explore your system's details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Button
                variant="outline"
                className="justify-between h-auto py-4"
                onClick={() => navigate('/nird')}
              >
                <div className="flex items-center gap-3">
                  <Activity className="h-5 w-5 text-primary" />
                  <div className="text-left">
                    <div className="font-semibold">Analyze NIRD</div>
                    <div className="text-xs text-muted-foreground">Learn what affects your score</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                className="justify-between h-auto py-4"
                onClick={() => navigate('/software')}
              >
                <div className="flex items-center gap-3">
                  <Package className="h-5 w-5 text-primary" />
                  <div className="text-left">
                    <div className="font-semibold">Manage Software</div>
                    <div className="text-xs text-muted-foreground">Find open-source alternatives</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                className="justify-between h-auto py-4"
                onClick={() => navigate('/compatibility')}
              >
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <div className="text-left">
                    <div className="font-semibold">Check Compatibility</div>
                    <div className="text-xs text-muted-foreground">Analyze performance</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Last Scan Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="bg-muted/30">
          <CardContent className="py-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Last scan: {new Date().toLocaleDateString()}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => window.location.reload()}>
                Refresh Data
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
