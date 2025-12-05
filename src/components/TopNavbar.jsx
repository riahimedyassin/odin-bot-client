import { Menu, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const pageNames = {
  '/': 'Dashboard',
  '/nird': 'NIRD Analysis',
  '/software': 'Software Management',
  '/hardware': 'Hardware Specifications',
  '/compatibility': 'Compatibility Check',
  '/alternatives': 'Open Source Discovery',
};

export default function TopNavbar({ onMenuClick, onScanClick, scanning }) {
  const location = useLocation();
  const pageName = pageNames[location.pathname] || 'Dashboard';

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-30 h-16 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="flex h-full items-center justify-between px-4 lg:px-6">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="lg:hidden text-foreground"
          >
            <Menu className="h-5 w-5" />
          </Button>
          
          <div>
            <h2 className="text-lg lg:text-xl font-semibold">{pageName}</h2>
            <p className="text-xs text-muted-foreground hidden sm:block">
              System Analyzer Dashboard
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          <Button
            onClick={onScanClick}
            disabled={scanning}
            size="sm"
            className="gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${scanning ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">
              {scanning ? 'Scanning...' : 'Scan System'}
            </span>
          </Button>
          
          <Badge variant="outline" className="hidden md:flex">
            v1.0.0
          </Badge>
        </div>
      </div>
    </motion.header>
  );
}
