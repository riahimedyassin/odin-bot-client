import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';
import ScanControl from './ScanControl';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [scanDialogOpen, setScanDialogOpen] = useState(false);

  const handleScanClick = () => {
    setScanDialogOpen(true);
  };

  const handleScanComplete = () => {
    setScanDialogOpen(false);
    // Optionally trigger a data refresh
    window.location.reload();
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <TopNavbar
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          onScanClick={handleScanClick}
          scanning={false}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto p-4 lg:p-6 xl:p-8">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Scan Dialog */}
      <Dialog open={scanDialogOpen} onOpenChange={setScanDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>System Scan</DialogTitle>
            <DialogDescription>
              Trigger a new system scan to update your data
            </DialogDescription>
          </DialogHeader>
          <ScanControl onScanComplete={handleScanComplete} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
