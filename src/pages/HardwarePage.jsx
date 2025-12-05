import { useState, useEffect } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, AlertCircle } from 'lucide-react';
import HardwareSpecs from '@/components/HardwareSpecs';
import { scanService } from '@/services/api';

export default function HardwarePage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hardwareData, setHardwareData] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await scanService.getHardware();
      setHardwareData(data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError('No hardware data found. Please run a system scan first.');
      } else {
        setError(err.response?.data?.detail || err.message || 'Failed to load hardware data');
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
          <p className="text-muted-foreground">Loading hardware data...</p>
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
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Hardware Specifications</h1>
        <p className="text-muted-foreground">
          Detailed information about your system's hardware components
        </p>
      </div>

      <HardwareSpecs hardwareData={hardwareData} />
    </div>
  );
}
