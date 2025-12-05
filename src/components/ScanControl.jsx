import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { scanService } from '@/services/api';
import { RefreshCw, PlayCircle, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function ScanControl({ onScanComplete }) {
  const [scanning, setScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState(null);
  const [error, setError] = useState(null);
  const [lastScan, setLastScan] = useState(null);

  useEffect(() => {
    checkScanStatus();
  }, []);

  const checkScanStatus = async () => {
    try {
      const status = await scanService.getStatus();
      setScanStatus(status);
      if (status.last_scan_date) {
        setLastScan(new Date(status.last_scan_date));
      }
    } catch (err) {
      console.error('Failed to check scan status:', err);
    }
  };

  const handleScan = async () => {
    setScanning(true);
    setError(null);

    try {
      const result = await scanService.triggerScan('complete');
      
      if (result.success) {
        setLastScan(new Date(result.timestamp));
        setScanStatus({ has_scan: true, has_software: true, has_hardware: true });
        
        if (onScanComplete) {
          onScanComplete(result.data);
        }
      }
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to complete scan');
    } finally {
      setScanning(false);
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3 md:pb-4">
        <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
          <PlayCircle className="h-4 w-4 md:h-5 md:w-5" />
          System Scan
        </CardTitle>
        <CardDescription className="text-xs md:text-sm">
          Scan your system for software and hardware information
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 md:space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-xs md:text-sm">{error}</AlertDescription>
          </Alert>
        )}

        {scanStatus?.has_scan && lastScan && (
          <Alert>
            <CheckCircle2 className="h-4 w-4" />
            <AlertDescription className="text-xs md:text-sm">
              Last scan completed: {lastScan.toLocaleString()}
            </AlertDescription>
          </Alert>
        )}

        <div className="flex gap-3">
          <Button
            onClick={handleScan}
            disabled={scanning}
            className="flex-1"
            size="default"
          >
            {scanning ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Scanning System...
              </>
            ) : (
              <>
                <PlayCircle className="mr-2 h-4 w-4" />
                {scanStatus?.has_scan ? 'Refresh Scan' : 'Start Scan'}
              </>
            )}
          </Button>
        </div>

        {scanning && (
          <div className="space-y-2">
            <div className="text-xs md:text-sm text-muted-foreground">
              Please wait while we scan your system. This may take a few moments...
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs md:text-sm">
                <div className="h-2 w-2 bg-primary rounded-full animate-pulse" />
                Scanning software...
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-2 w-2 bg-primary rounded-full animate-pulse" />
                Scanning hardware...
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-2 w-2 bg-primary rounded-full animate-pulse" />
                Calculating NIRD score...
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
