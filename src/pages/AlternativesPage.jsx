import OpenSourceAlternatives from '@/components/OpenSourceAlternatives';

export default function AlternativesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Discover Alternatives</h1>
        <p className="text-muted-foreground">
          Search for open-source alternatives to any proprietary software
        </p>
      </div>

      <OpenSourceAlternatives />
    </div>
  );
}
