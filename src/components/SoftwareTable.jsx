import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Package } from 'lucide-react';

export default function SoftwareTable({ softwareData }) {
  const [searchTerm, setSearchTerm] = useState('');

  if (!softwareData || !softwareData.software) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Installed Software</CardTitle>
          <CardDescription>No software data available</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const filteredSoftware = softwareData.software.filter((software) => {
    const search = searchTerm.toLowerCase();
    return (
      software.name?.toLowerCase().includes(search) ||
      software.vendor?.toLowerCase().includes(search) ||
      software.version?.toLowerCase().includes(search)
    );
  });

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex-shrink-0 pb-3 md:pb-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
              <Package className="h-4 w-4 md:h-5 md:w-5" />
              Installed Software
            </CardTitle>
            <CardDescription className="text-xs md:text-sm">
              {softwareData.total_software} applications detected
            </CardDescription>
          </div>
          <Badge variant="outline" className="text-sm">
            {new Date(softwareData.scan_date).toLocaleDateString()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col min-h-0">
        <div className="space-y-3 md:space-y-4 flex flex-col h-full">
          {/* Search */}
          <div className="relative flex-shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
            <Input
              placeholder="Search software..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Table */}
          <div className="rounded-md border flex-1 min-h-0">
            <div className="h-full overflow-auto">
              <Table>
                <TableHeader className="sticky top-0 bg-background z-10">
                  <TableRow>
                    <TableHead className="text-xs md:text-sm">Name</TableHead>
                    <TableHead className="text-xs md:text-sm hidden sm:table-cell">Vendor</TableHead>
                    <TableHead className="text-xs md:text-sm">Version</TableHead>
                    <TableHead className="text-xs md:text-sm hidden md:table-cell">Install Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSoftware.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center text-muted-foreground">
                        No software found matching "{searchTerm}"
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredSoftware.map((software, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium text-xs md:text-sm">{software.name || 'Unknown'}</TableCell>
                        <TableCell className="text-muted-foreground text-xs md:text-sm hidden sm:table-cell">
                          {software.vendor || '-'}
                        </TableCell>
                        <TableCell className="text-xs md:text-sm">
                          <Badge variant="secondary" className="text-xs">{software.version || '-'}</Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground text-xs md:text-sm hidden md:table-cell">
                          {software.install_date || '-'}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          {filteredSoftware.length > 0 && (
            <p className="text-sm text-muted-foreground text-center">
              Showing {filteredSoftware.length} of {softwareData.total_software} applications
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
