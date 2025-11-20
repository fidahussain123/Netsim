import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Network, Menu, X, Download } from "lucide-react";
import { useState } from "react";
import { useConfigurations } from "@/hooks/use-network-data";
import { downloadAllConfigs } from "@/lib/downloads";
import { useToast } from "@/hooks/use-toast";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: configurations } = useConfigurations();
  const { toast } = useToast();

  const handleDownloadAll = () => {
    if (configurations && configurations.length > 0) {
      downloadAllConfigs(configurations);
      toast({
        title: "Download started",
        description: `Downloading ${configurations.length} configuration files`,
      });
    } else {
      toast({
        title: "No configurations available",
        description: "Configuration files are being loaded",
        variant: "destructive",
      });
    }
  };

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/network-design", label: "Network Design" },
    { path: "/configurations", label: "Configurations" },
    { path: "/tables", label: "Tables" },
    { path: "/documentation", label: "Documentation" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link 
              href="/"
              className="flex items-center gap-2 hover-elevate rounded-md px-3 py-2"
              data-testid="link-home"
            >
              <Network className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg hidden sm:inline-block">Corporate Network Sim</span>
              <span className="font-bold text-lg sm:hidden">Network Sim</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <Button
                    variant={location === item.path ? "secondary" : "ghost"}
                    data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
            </nav>

            <div className="hidden md:block">
              <Button onClick={handleDownloadAll} data-testid="button-download-all">
                <Download className="mr-2 h-4 w-4" />
                Download All Configs
              </Button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t md:hidden">
            <nav className="flex flex-col gap-1 p-4">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <Button
                    variant={location === item.path ? "secondary" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid={`nav-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main>{children}</main>

      <footer className="border-t bg-muted/30 py-12 mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Network className="h-5 w-5 text-primary" />
                <span className="font-semibold">Corporate Network Simulation</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Enterprise network infrastructure portfolio project demonstrating professional networking skills
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Quick Links</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/network-design" className="hover:text-foreground">
                    Network Topology
                  </Link>
                </li>
                <li>
                  <Link href="/configurations" className="hover:text-foreground">
                    Configuration Files
                  </Link>
                </li>
                <li>
                  <Link href="/tables" className="hover:text-foreground">
                    VLAN & Subnet Tables
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Technologies</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>Cisco IOS Routing & Switching</li>
                <li>VLANs & Inter-VLAN Routing</li>
                <li>DHCP & DNS Services</li>
                <li>IPSec VPN Configuration</li>
                <li>Access Control Lists (ACLs)</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>Built with Cisco networking best practices for IT infrastructure portfolio</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
