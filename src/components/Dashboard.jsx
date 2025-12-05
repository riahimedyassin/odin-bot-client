import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { scanService } from '@/services/api';
import NirdScoreCard from './NirdScoreCard';
import SoftwareTable from './SoftwareTable';
import HardwareSpecs from './HardwareSpecs';
import ScanControl from './ScanControl';
import CompatibilityChecker from './CompatibilityChecker';
import OpenSourceAlternatives from './OpenSourceAlternatives';
import { 
  LayoutDashboard, 
  Package, 
  Cpu, 
  Activity,
  AlertCircle,
  Loader2,
  Gauge,
  Sparkles
} from 'lucide-react';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [scanData, setScanData] = useState(null);
  const [nirdData, setNirdData] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await scanService.getLatestScan();
      setScanData(data.scan || {});
      setNirdData(data.nird || null);
    } catch (err) {
      if (err.response?.status === 404) {
        setError('No scan data found. Please run a scan first.');
      } else {
        setError(err.response?.data?.detail || err.message || 'Failed to load data');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleScanComplete = (data) => {
    setScanData(data);
    setNirdData(data.nird || null);
    setError(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen h-screen overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      <div className="h-full flex flex-col container mx-auto p-4 md:p-6 lg:p-8 gap-3 md:gap-4 lg:gap-6">
        {/* Header */}
        <div className="flex-shrink-0 space-y-1 md:space-y-2">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            System Analyzer Dashboard
          </h1>
          <p className="text-muted-foreground text-sm md:text-base lg:text-lg">
            Monitor your system's digital responsibility score
          </p>
        </div>

        {/* Scan Control */}
        <div className="flex-shrink-0">
          <ScanControl onScanComplete={handleScanComplete} />
        </div>

        {/* Error State */}
        {error && (
          <Alert variant="destructive" className="flex-shrink-0">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Main Content */}
        {!error && scanData && (
          <Tabs defaultValue="overview" className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <TabsList className="flex-shrink-0 grid w-full grid-cols-3 lg:grid-cols-6 lg:w-auto">
              <TabsTrigger value="overview" className="flex items-center gap-1 md:gap-2">
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden sm:inline">Overview</span>
              </TabsTrigger>
              <TabsTrigger value="nird" className="flex items-center gap-2">
                <Activity className="h-4 w-4" />
                <span className="hidden sm:inline">NIRD Score</span>
              </TabsTrigger>
              <TabsTrigger value="software" className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                <span className="hidden sm:inline">Software</span>
              </TabsTrigger>
              <TabsTrigger value="hardware" className="flex items-center gap-2">
                <Cpu className="h-4 w-4" />
                <span className="hidden sm:inline">Hardware</span>
              </TabsTrigger>
              <TabsTrigger value="compatibility" className="flex items-center gap-2">
                <Gauge className="h-4 w-4" />
                <span className="hidden sm:inline">Compatibility</span>
              </TabsTrigger>
              <TabsTrigger value="alternatives" className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                <span className="hidden sm:inline">Alternatives</span>
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="flex-1 overflow-y-auto space-y-4 md:space-y-6 pr-2">
              <div className="grid gap-3 md:gap-4 lg:gap-6 grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="pb-2 md:pb-3">
                    <CardDescription className="text-xs md:text-sm">NIRD Score</CardDescription>
                    <CardTitle className="text-2xl md:text-3xl lg:text-4xl text-primary">
                      {nirdData?.nird_score?.toFixed(1) || 'N/A'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">
                      {nirdData?.nird_score >= 70 ? 'Excellent' : 
                       nirdData?.nird_score >= 50 ? 'Good' : 
                       nirdData?.nird_score >= 30 ? 'Fair' : 'Needs Improvement'}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Total Software</CardDescription>
                    <CardTitle className="text-4xl">
                      {scanData.software?.total_software || 0}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">
                      Applications installed
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>CPU Cores</CardDescription>
                    <CardTitle className="text-4xl">
                      {scanData.hardware?.cpu?.cores || 0}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">
                      {scanData.hardware?.cpu?.threads || 0} threads
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Total RAM</CardDescription>
                    <CardTitle className="text-4xl">
                      {scanData.hardware?.ram?.total_gb?.toFixed(0) || 0}
                      <span className="text-lg text-muted-foreground ml-1">GB</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">
                      {scanData.hardware?.ram?.type || 'System memory'}
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick NIRD Overview */}
              {nirdData && (
                <div className="grid gap-6 md:grid-cols-2">
                  <NirdScoreCard nirdData={nirdData} />
                </div>
              )}
            </TabsContent>

            {/* NIRD Score Tab */}
            <TabsContent value="nird" className="flex-1 overflow-y-auto pr-2">
              {nirdData ? (
                <NirdScoreCard nirdData={nirdData} />
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>NIRD Score</CardTitle>
                    <CardDescription>
                      No NIRD score available. Please run a complete scan.
                    </CardDescription>
                  </CardHeader>
                </Card>
              )}
            </TabsContent>

            {/* Software Tab */}
            <TabsContent value="software" className="flex-1 overflow-y-auto pr-2">
              {scanData.software ? (
                <SoftwareTable softwareData={scanData.software} />
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Software</CardTitle>
                    <CardDescription>
                      No software data available. Please run a scan.
                    </CardDescription>
                  </CardHeader>
                </Card>
              )}
            </TabsContent>

            {/* Hardware Tab */}
            <TabsContent value="hardware" className="flex-1 overflow-y-auto pr-2">
              {scanData.hardware ? (
                <HardwareSpecs hardwareData={scanData.hardware} />
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Hardware</CardTitle>
                    <CardDescription>
                      No hardware data available. Please run a scan.
                    </CardDescription>
                  </CardHeader>
                </Card>
              )}
            </TabsContent>

            {/* Compatibility Tab */}
            <TabsContent value="compatibility" className="flex-1 overflow-y-auto pr-2">
              <CompatibilityChecker />
            </TabsContent>

            {/* Alternatives Tab */}
            <TabsContent value="alternatives" className="flex-1 overflow-y-auto pr-2">
              <OpenSourceAlternatives />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
}
