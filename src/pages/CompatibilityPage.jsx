import CompatibilityChecker from '@/components/CompatibilityChecker';

export default function CompatibilityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Compatibility Analysis</h1>
        <p className="text-muted-foreground">
          Check if your hardware can run your installed software smoothly
        </p>
      </div>

      <CompatibilityChecker />
    </div>
  );
}
