import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Search,
  Package,
  Sparkles,
  Loader2,
  AlertCircle,
  ExternalLink,
  Download,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  Globe,
  Shield
} from 'lucide-react';
import { scanService, alternativesService } from '@/services/api';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

function SoftwareRow({ software, index }) {
  const [expanded, setExpanded] = useState(false);
  const [loadingAlt, setLoadingAlt] = useState(false);
  const [alternative, setAlternative] = useState(null);
  const [altError, setAltError] = useState(null);

  const handleFindAlternative = async () => {
    if (alternative) {
      setExpanded(!expanded);
      return;
    }

    setLoadingAlt(true);
    setAltError(null);
    setExpanded(true);

    try {
      const result = await alternativesService.findAlternative(software.name);
      setAlternative(result);
    } catch (err) {
      setAltError(err.response?.data?.detail || 'Failed to find alternative');
    } finally {
      setLoadingAlt(false);
    }
  };

  return (
    <>
      <TableRow className="group hover:bg-accent/5">
        <TableCell className="font-medium">{software.name}</TableCell>
        <TableCell className="hidden md:table-cell">{software.version || 'N/A'}</TableCell>
        <TableCell className="hidden lg:table-cell">
          {software.vendor || software.publisher || 'Unknown'}
        </TableCell>
        <TableCell>
          <Button
            variant="outline"
            size="sm"
            onClick={handleFindAlternative}
            disabled={loadingAlt}
            className="gap-2"
          >
            {loadingAlt ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            {alternative ? (expanded ? 'Hide' : 'Show') : 'Find Alternative'}
            {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          </Button>
        </TableCell>
      </TableRow>

      {/* Expanded Alternative Row */}
      <AnimatePresence>
        {expanded && (
          <TableRow>
            <TableCell colSpan={4} className="p-0 bg-muted/30">
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="p-4 space-y-4">
                  {loadingAlt && (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                  )}

                  {altError && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{altError}</AlertDescription>
                    </Alert>
                  )}

                  {alternative && alternative.alternative_name !== "Not Found" && (
                    <div className="space-y-4">
                      {/* Alternative Header */}
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                            <h4 className="font-semibold text-lg">{alternative.alternative_name}</h4>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Open-source alternative to {software.name}
                          </p>
                        </div>
                        <Badge className={
                          alternative.confidence >= 0.8 ? 'bg-emerald-500' :
                          alternative.confidence >= 0.6 ? 'bg-blue-500' :
                          alternative.confidence >= 0.4 ? 'bg-amber-500' : 'bg-orange-500'
                        }>
                          {alternative.confidence >= 0.8 ? 'High Confidence' :
                           alternative.confidence >= 0.6 ? 'Good Match' :
                           alternative.confidence >= 0.4 ? 'Moderate' : 'Low Confidence'}
                        </Badge>
                      </div>

                      {/* Description */}
                      {alternative.description && (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {alternative.description}
                        </p>
                      )}

                      {/* Details Grid */}
                      <div className="grid gap-3 md:grid-cols-2">
                        {alternative.license_type && (
                          <div className="flex items-start gap-3 p-3 rounded-lg border bg-card">
                            <Shield className="h-4 w-4 text-primary mt-0.5" />
                            <div>
                              <div className="font-medium text-sm">License</div>
                              <div className="text-sm text-muted-foreground">{alternative.license_type}</div>
                            </div>
                          </div>
                        )}

                        {alternative.platform && (
                          <div className="flex items-start gap-3 p-3 rounded-lg border bg-card">
                            <Globe className="h-4 w-4 text-primary mt-0.5" />
                            <div>
                              <div className="font-medium text-sm">Platform</div>
                              <div className="text-sm text-muted-foreground">{alternative.platform}</div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Features */}
                      {alternative.features_comparison && (
                        <div className="space-y-2">
                          <h5 className="font-medium text-sm">Features Comparison</h5>
                          <p className="text-sm text-muted-foreground">
                            {alternative.features_comparison}
                          </p>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex gap-3 pt-2">
                        {alternative.website_url && (
                          <Button
                            size="sm"
                            onClick={() => window.open(alternative.website_url, '_blank')}
                            className="gap-2"
                          >
                            <Globe className="h-4 w-4" />
                            Visit Website
                            <ExternalLink className="h-3 w-3" />
                          </Button>
                        )}

                        {alternative.download_url && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.open(alternative.download_url, '_blank')}
                            className="gap-2"
                          >
                            <Download className="h-4 w-4" />
                            Download
                            <ExternalLink className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  )}

                  {alternative && alternative.alternative_name === "Not Found" && (
                    <div className="flex items-center gap-3 py-4">
                      <XCircle className="h-5 w-5 text-orange-500" />
                      <p className="text-sm text-muted-foreground">
                        No open-source alternative found for {software.name} in our database.
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            </TableCell>
          </TableRow>
        )}
      </AnimatePresence>
    </>
  );
}

export default function SoftwarePage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [softwareData, setSoftwareData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await scanService.getSoftware();
      const installed = data?.installed || [];
      // Filter out system components and updates
      const apps = installed.filter(sw => {
        if (!sw.name) return false;
        const nameLower = sw.name.toLowerCase();
        return (
          !nameLower.includes('microsoft visual c++') &&
          !nameLower.includes('microsoft .net') &&
          !nameLower.includes('update for') &&
          !nameLower.includes('security update') &&
          !nameLower.includes('kb') &&
          !nameLower.startsWith('update for windows') &&
          !nameLower.includes('service pack')
        );
      });
      setSoftwareData(apps);
    } catch (err) {
      if (err.response?.status === 404) {
        setError('No software data found. Please run a system scan first.');
      } else {
        setError(err.response?.data?.detail || err.message || 'Failed to load software data');
      }
    } finally {
      setLoading(false);
    }
  };

  const filteredSoftware = softwareData.filter(sw => {
    const search = searchTerm.toLowerCase();
    return (
      sw.name.toLowerCase().includes(search) ||
      (sw.vendor && sw.vendor.toLowerCase().includes(search)) ||
      (sw.publisher && sw.publisher.toLowerCase().includes(search)) ||
      (sw.version && sw.version.toLowerCase().includes(search))
    );
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground">Loading software...</p>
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Software Management</h1>
          <p className="text-muted-foreground">
            Discover open-source alternatives for your installed applications
          </p>
        </div>
        <Badge variant="outline" className="text-lg px-4 py-2">
          {softwareData.length} Applications
        </Badge>
      </div>

      {/* Info Card */}
      <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5">
        <CardContent className="py-4">
          <div className="flex items-start gap-3">
            <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <div className="space-y-1">
              <p className="font-medium">Find Open-Source Alternatives</p>
              <p className="text-sm text-muted-foreground">
                Click "Find Alternative" next to any software to discover free and open-source replacements.
                This helps improve your NIRD score and promotes digital freedom.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Search Software</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or publisher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Software Table */}
      <Card>
        <CardHeader>
          <CardTitle>Installed Applications</CardTitle>
          <CardDescription>
            {filteredSoftware.length} of {softwareData.length} applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead className="hidden md:table-cell">Version</TableHead>
                  <TableHead className="hidden lg:table-cell">Publisher</TableHead>
                  <TableHead className="w-[200px]">Alternative</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSoftware.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                      No software found matching your search.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredSoftware.map((software, idx) => (
                    <SoftwareRow key={idx} software={software} index={idx} />
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
