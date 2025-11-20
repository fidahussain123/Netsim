import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Network, Server, Shield, Database, Wifi, Download, ArrowRight, Building2, Factory, Store, HardDrive } from "lucide-react";
import { useNetworkStats, useNetworkLocations } from "@/hooks/use-network-data";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: networkStats, isLoading: statsLoading } = useNetworkStats();
  const { data: networkLocations = [], isLoading: locationsLoading } = useNetworkLocations();

  const locations = [
    {
      id: "hq",
      name: "Headquarters",
      icon: Building2,
      description: "Main office with core network infrastructure",
      devices: 12,
      vlans: 5,
    },
    {
      id: "factory",
      name: "Factory Site",
      icon: Factory,
      description: "Production facility with industrial network",
      devices: 8,
      vlans: 3,
    },
    {
      id: "branch",
      name: "Branch Office",
      icon: Store,
      description: "Remote office with VPN connectivity",
      devices: 6,
      vlans: 3,
    },
    {
      id: "server-room",
      name: "Server Room",
      icon: HardDrive,
      description: "Centralized data center and services",
      devices: 10,
      vlans: 4,
    },
  ];

  const features = [
    {
      icon: Network,
      title: "VLAN Segmentation",
      description: "5 VLANs across departments: IT, HR, Sales, Admin, and Production",
    },
    {
      icon: Server,
      title: "DHCP & DNS Services",
      description: "Automated IP assignment and name resolution infrastructure",
    },
    {
      icon: Shield,
      title: "Security ACLs",
      description: "Firewall rules and access control lists for network security",
    },
    {
      icon: Database,
      title: "Routing Protocols",
      description: "Static and dynamic routing with inter-VLAN routing",
    },
    {
      icon: Wifi,
      title: "Wireless Network",
      description: "Guest WiFi with isolated network access",
    },
    {
      icon: Download,
      title: "Complete Configs",
      description: "Downloadable router and switch configurations",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="text-center">
            <Badge variant="secondary" className="mb-6 text-xs font-medium uppercase tracking-wide" data-testid="badge-enterprise">
              Enterprise Network Infrastructure
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl" data-testid="heading-title">
              Corporate Network Simulation
            </h1>
            <p className="mx-auto mb-4 max-w-2xl text-lg leading-relaxed text-muted-foreground" data-testid="text-subtitle">
              Professional network infrastructure design showcasing enterprise-grade networking with VLANs, routing protocols, security configurations, and multi-location connectivity
            </p>
            <div className="mb-8 flex flex-wrap items-center justify-center gap-4 text-sm font-medium text-muted-foreground">
              {statsLoading ? (
                <>
                  <Skeleton className="h-5 w-24" />
                  <span className="text-border">•</span>
                  <Skeleton className="h-5 w-20" />
                  <span className="text-border">•</span>
                  <Skeleton className="h-5 w-32" />
                  <span className="text-border">•</span>
                  <Skeleton className="h-5 w-28" />
                </>
              ) : networkStats ? (
                <>
                  <span data-testid="stat-locations">{networkStats.totalLocations} Locations</span>
                  <span className="text-border">•</span>
                  <span data-testid="stat-vlans">{networkStats.totalVLANs} VLANs</span>
                  <span className="text-border">•</span>
                  <span data-testid="stat-devices">{networkStats.totalDevices}+ Network Devices</span>
                  <span className="text-border">•</span>
                  <span data-testid="stat-configs">{networkStats.configuredRouters + networkStats.configuredSwitches}+ Configurations</span>
                </>
              ) : (
                <>
                  <span data-testid="stat-locations">4 Locations</span>
                  <span className="text-border">•</span>
                  <span data-testid="stat-vlans">5 VLANs</span>
                  <span className="text-border">•</span>
                  <span data-testid="stat-devices">36+ Network Devices</span>
                  <span className="text-border">•</span>
                  <span data-testid="stat-configs">20+ Configurations</span>
                </>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/network-design">
                <Button size="lg" data-testid="button-view-topology">
                  View Network Topology
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/configurations">
                <Button size="lg" variant="outline" data-testid="button-browse-configs">
                  Browse Configurations
                </Button>
              </Link>
              <Link href="/documentation">
                <Button size="lg" variant="outline" data-testid="button-documentation">
                  Documentation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-2xl font-semibold" data-testid="heading-locations">
            Network Locations
          </h2>
          <p className="text-muted-foreground">
            Multi-site enterprise network spanning headquarters, factory, branch office, and data center
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {locations.map((location) => {
            const Icon = location.icon;
            return (
              <Card key={location.id} className="hover-elevate" data-testid={`card-location-${location.id}`}>
                <CardHeader className="gap-1 space-y-0 pb-2">
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-primary" />
                    <Badge variant="secondary" className="text-xs" data-testid={`badge-devices-${location.id}`}>
                      {location.devices} devices
                    </Badge>
                  </div>
                  <CardTitle className="text-xl" data-testid={`text-location-name-${location.id}`}>
                    {location.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-3" data-testid={`text-location-desc-${location.id}`}>
                    {location.description}
                  </CardDescription>
                  <div className="text-sm text-muted-foreground" data-testid={`text-vlans-${location.id}`}>
                    {location.vlans} VLANs configured
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <div className="bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-2xl font-semibold" data-testid="heading-features">
              Network Features & Technologies
            </h2>
            <p className="text-muted-foreground">
              Comprehensive network infrastructure with enterprise-grade features
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} data-testid={`card-feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg" data-testid={`text-feature-title-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription data-testid={`text-feature-desc-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-background">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl" data-testid="heading-cta">
              Ready to Explore?
            </CardTitle>
            <CardDescription className="text-base">
              Dive into the complete network infrastructure design, configurations, and documentation
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/network-design">
              <Button size="lg" data-testid="button-explore-topology">
                Explore Network Topology
                <Network className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/tables">
              <Button size="lg" variant="outline" data-testid="button-view-tables">
                View VLAN & Subnet Tables
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
