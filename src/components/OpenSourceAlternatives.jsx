import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Sparkles,
  Search,
  Loader2,
  ExternalLink,
  Download,
  Clock,
  TrendingUp,
  Package,
  CheckCircle2,
  XCircle,
  Globe,
  Shield,
  Star,
  ArrowRight
} from 'lucide-react';
import { alternativesService, scanService } from '@/services/api';

export default function OpenSourceAlternatives() {
  const [searchTerm, setSearchTerm] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchResult, setSearchResult] = useState(null);
  const [error, setError] = useState(null);
  const [installedSoftware, setInstalledSoftware] = useState([]);
  const [loadingSoftware, setLoadingSoftware] = useState(true);
  const [recentAlternatives, setRecentAlternatives] = useState([]);
  const [selectedSoftware, setSelectedSoftware] = useState(null);

  useEffect(() => {
    loadInstalledSoftware();
    loadRecentAlternatives();
  }, []);

  const loadInstalledSoftware = async () => {
    try {
      const data = await scanService.getSoftware();
      const installed = data?.installed || [];
      // Filter out common OS components and keep application software
      const apps = installed.filter(sw => 
        sw.name && 
        !sw.name.toLowerCase().includes('microsoft visual c++') &&
        !sw.name.toLowerCase().includes('microsoft .net') &&
        !sw.name.toLowerCase().includes('update for') &&
        !sw.name.toLowerCase().includes('security update')
      ).slice(0, 30); // Limit to 30
      setInstalledSoftware(apps);
    } catch (err) {
      console.error('Failed to load software:', err);
    } finally {
      setLoadingSoftware(false);
    }
  };

  const loadRecentAlternatives = async () => {
    try {
      const data = await alternativesService.getRecentAlternatives(6);
      setRecentAlternatives(data.alternatives || []);
    } catch (err) {
      console.error('Failed to load recent alternatives:', err);
    }
  };

  const handleSearch = async (softwareName = searchTerm) => {
    if (!softwareName?.trim()) return;

    setSearching(true);
    setError(null);
    setSearchResult(null);

    try {
      const result = await alternativesService.findAlternative(softwareName.trim());
      setSearchResult(result);
      setSelectedSoftware(softwareName);
      // Refresh recent list
      loadRecentAlternatives();
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to find alternative');
    } finally {
      setSearching(false);
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.8) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (confidence >= 0.6) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (confidence >= 0.4) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-orange-600 bg-orange-50 border-orange-200';
  };

  const getConfidenceBadge = (confidence) => {
    if (confidence >= 0.8) return { label: 'High Confidence', color: 'bg-emerald-500' };
    if (confidence >= 0.6) return { label: 'Good Match', color: 'bg-blue-500' };
    if (confidence >= 0.4) return { label: 'Moderate', color: 'bg-amber-500' };
    return { label: 'Low Confidence', color: 'bg-orange-500' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="border-2 bg-gradient-to-br from-background via-background to-emerald-500/5">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-emerald-500/10">
                <Sparkles className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <CardTitle className="text-2xl">Open Source Alternatives</CardTitle>
                <CardDescription className="mt-1">
                  Discover free and open-source alternatives to proprietary software
                </CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>
      </motion.div>

      {/* Search Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Search for Alternatives</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="Enter software name (e.g., Adobe Photoshop, Microsoft Office)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="flex-1"
              />
              <Button onClick={() => handleSearch()} disabled={searching || !searchTerm.trim()}>
                {searching ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Search className="h-4 w-4" />
                )}
              </Button>
            </div>

            {/* Quick Select from Installed */}
            {!loadingSoftware && installedSoftware.length > 0 && (
              <div className="space-y-2">
                <div className="text-sm font-medium text-muted-foreground">Quick select from installed:</div>
                <div className="flex flex-wrap gap-2">
                  {installedSoftware.slice(0, 8).map((sw, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSearch(sw.name)}
                        disabled={searching}
                        className="text-xs"
                      >
                        {sw.name}
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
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

      {/* Search Result */}
      <AnimatePresence mode="wait">
        {searchResult && (
          <motion.div
            key={searchResult.software_name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="border-2 border-primary/20 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-3xl" />
              
              <CardHeader className="relative">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Package className="h-4 w-4" />
                      Searching for: <span className="font-semibold">{searchResult.software_name}</span>
                    </div>
                    <CardTitle className="text-2xl flex items-center gap-3">
                      {searchResult.alternative_name !== "Not Found" ? (
                        <>
                          <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                          {searchResult.alternative_name}
                        </>
                      ) : (
                        <>
                          <XCircle className="h-6 w-6 text-red-500" />
                          No Alternative Found
                        </>
                      )}
                    </CardTitle>
                  </div>
                  
                  {searchResult.alternative_name !== "Not Found" && (
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={getConfidenceBadge(searchResult.confidence).color}>
                        {getConfidenceBadge(searchResult.confidence).label}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        Source: {searchResult.source}
                      </Badge>
                    </div>
                  )}
                </div>
              </CardHeader>

              {searchResult.alternative_name !== "Not Found" && (
                <CardContent className="space-y-6 relative">
                  {/* Description */}
                  {searchResult.description && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="space-y-2"
                    >
                      <h4 className="font-semibold text-sm">Description</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {searchResult.description}
                      </p>
                    </motion.div>
                  )}

                  {/* Details Grid */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="grid gap-4 md:grid-cols-2"
                  >
                    {searchResult.license_type && (
                      <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border">
                        <Shield className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <div className="font-semibold text-sm">License</div>
                          <div className="text-sm text-muted-foreground">{searchResult.license_type}</div>
                        </div>
                      </div>
                    )}

                    {searchResult.platform && (
                      <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border">
                        <Globe className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <div className="font-semibold text-sm">Platform</div>
                          <div className="text-sm text-muted-foreground">{searchResult.platform}</div>
                        </div>
                      </div>
                    )}
                  </motion.div>

                  {/* Features Comparison */}
                  {searchResult.features_comparison && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="space-y-2"
                    >
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        <Star className="h-4 w-4 text-amber-500" />
                        Features Comparison
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed pl-6">
                        {searchResult.features_comparison}
                      </p>
                    </motion.div>
                  )}

                  {/* Action Buttons */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-wrap gap-3 pt-2"
                  >
                    {searchResult.website_url && (
                      <Button
                        variant="default"
                        onClick={() => window.open(searchResult.website_url, '_blank')}
                        className="gap-2"
                      >
                        <Globe className="h-4 w-4" />
                        Visit Website
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    )}

                    {searchResult.download_url && (
                      <Button
                        variant="outline"
                        onClick={() => window.open(searchResult.download_url, '_blank')}
                        className="gap-2"
                      >
                        <Download className="h-4 w-4" />
                        Download
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    )}
                  </motion.div>
                </CardContent>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recent Searches */}
      {recentAlternatives.length > 0 && !searchResult && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Recent Searches
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {recentAlternatives.map((alt, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 rounded-lg border bg-card hover:bg-accent/5 transition-colors cursor-pointer"
                    onClick={() => {
                      setSearchTerm(alt.software_name);
                      handleSearch(alt.software_name);
                    }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="font-semibold text-sm truncate flex-1">
                        {alt.software_name}
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0 ml-2" />
                    </div>
                    <div className="text-xs text-primary font-medium truncate">
                      {alt.alternative_name}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">
                        {alt.source}
                      </Badge>
                      <div className={`h-2 w-2 rounded-full ${getConfidenceBadge(alt.confidence).color}`} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Empty State */}
      {!searching && !searchResult && !error && recentAlternatives.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-dashed border-2">
            <CardContent className="py-12">
              <div className="text-center space-y-4">
                <div className="relative inline-block">
                  <Sparkles className="h-16 w-16 text-muted-foreground mx-auto opacity-50" />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-2 -right-2"
                  >
                    <Star className="h-6 w-6 text-emerald-500 opacity-30" />
                  </motion.div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Discover Open Source</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Search for any proprietary software to find free and open-source alternatives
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
