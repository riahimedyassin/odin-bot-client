import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Cpu, 
  MemoryStick, 
  HardDrive, 
  Monitor,
  Server
} from 'lucide-react';

const SpecItem = ({ icon: Icon, label, value, badge }) => (
  <div className="flex items-start gap-3 md:gap-4 p-3 md:p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
    <div className="rounded-full bg-primary/10 p-1.5 md:p-2">
      <Icon className="h-4 w-4 md:h-5 md:w-5 text-primary" />
    </div>
    <div className="flex-1 space-y-1">
      <p className="text-xs md:text-sm font-medium text-muted-foreground">{label}</p>
      <p className="text-base md:text-lg font-semibold break-words">{value}</p>
      {badge && <Badge variant="outline" className="text-xs">{badge}</Badge>}
    </div>
  </div>
);

export default function HardwareSpecs({ hardwareData }) {
  if (!hardwareData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Hardware Specifications</CardTitle>
          <CardDescription>No hardware data available</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const cpu = hardwareData.cpu || {};
  const ram = hardwareData.ram || {};
  const gpus = hardwareData.gpu || [];
  const storage = hardwareData.storage || [];

  return (
    <div className="space-y-4 md:space-y-6">
      {/* System Overview */}
      <Card>
        <CardHeader className="pb-3 md:pb-4">
          <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
            <Server className="h-4 w-4 md:h-5 md:w-5" />
            System Information
          </CardTitle>
          <CardDescription className="text-xs md:text-sm">
            {hardwareData.manufacturer} {hardwareData.model}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Operating System</span>
              <span className="font-medium">{hardwareData.os}</span>
            </div>
            {hardwareData.manufacturer && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Manufacturer</span>
                <span className="font-medium">{hardwareData.manufacturer}</span>
              </div>
            )}
            {hardwareData.model && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Model</span>
                <span className="font-medium">{hardwareData.model}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* CPU */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Cpu className="h-5 w-5" />
            Processor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <SpecItem
            icon={Cpu}
            label="CPU"
            value={cpu.name || 'Unknown'}
            badge={cpu.max_ghz ? `${cpu.max_ghz} GHz` : undefined}
          />
          <div className="grid grid-cols-2 gap-3 md:gap-4 mt-3 md:mt-4">
            <div className="text-center p-3 md:p-4 rounded-lg border bg-card">
              <p className="text-2xl md:text-3xl font-bold text-primary">{cpu.cores || 0}</p>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">Physical Cores</p>
            </div>
            <div className="text-center p-4 rounded-lg border bg-card">
              <p className="text-3xl font-bold text-primary">{cpu.threads || 0}</p>
              <p className="text-sm text-muted-foreground mt-1">Threads</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* RAM */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <MemoryStick className="h-5 w-5" />
            Memory
          </CardTitle>
        </CardHeader>
        <CardContent>
          <SpecItem
            icon={MemoryStick}
            label="Total RAM"
            value={`${ram.total_gb?.toFixed(2) || 0} GB`}
            badge={ram.type ? `${ram.type}${ram.speed_mhz ? ` @ ${ram.speed_mhz} MHz` : ''}` : undefined}
          />
        </CardContent>
      </Card>

      {/* GPU */}
      {gpus.length > 0 && (
        <Card>
          <CardHeader className="pb-3 md:pb-4">
            <CardTitle className="text-base md:text-lg flex items-center gap-2">
              <Monitor className="h-4 w-4 md:h-5 md:w-5" />
              Graphics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {gpus.map((gpu, index) => (
              <SpecItem
                key={index}
                icon={Monitor}
                label={`GPU ${index + 1}`}
                value={gpu.name || 'Unknown'}
                badge={gpu.vram_gb ? `${gpu.vram_gb} GB VRAM` : undefined}
              />
            ))}
          </CardContent>
        </Card>
      )}

      {/* Storage */}
      {storage.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <HardDrive className="h-5 w-5" />
              Storage Devices
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {storage.map((drive, index) => (
              <SpecItem
                key={index}
                icon={HardDrive}
                label={drive.type || 'Storage'}
                value={drive.model || 'Unknown'}
                badge={`${drive.size_gb?.toFixed(0) || 0} GB`}
              />
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
