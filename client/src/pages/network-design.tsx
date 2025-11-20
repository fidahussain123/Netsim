import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { NetworkDiagram } from "@/components/network-diagram";
import { Badge } from "@/components/ui/badge";
import { Building2, Factory, Store, HardDrive } from "lucide-react";

export default function NetworkDesign() {
  const [activeTab, setActiveTab] = useState("hq");

  const networkData = {
    hq: {
      name: "Headquarters",
      icon: Building2,
      description: "Main office network infrastructure with core routing, switching, and all departmental VLANs",
      devices: ["HQ-Core-Router-01", "HQ-Core-Switch-01", "HQ-Access-Switch-01", "HQ-Access-Switch-02"],
      vlans: ["VLAN 10 (IT)", "VLAN 20 (HR)", "VLAN 30 (Sales)", "VLAN 40 (Admin)", "VLAN 50 (Guest)"],
      diagram: `
                                    INTERNET
                                       |
                                  [Firewall]
                                       |
                              +--------+--------+
                              |                 |
                      [HQ-Core-Router-01]   [ISP Router]
                      192.168.1.1/24           
                              |
                              |
                      [HQ-Core-Switch-01]
                      (Layer 3 Switch)
                              |
              +---------------+---------------+
              |                               |
      [HQ-Access-Switch-01]          [HQ-Access-Switch-02]
              |                               |
     +--------+--------+              +-------+-------+
     |        |        |              |       |       |
  VLAN10  VLAN20  VLAN30          VLAN40  VLAN50  VLAN10
   (IT)    (HR)   (Sales)         (Admin) (Guest)  (IT)
     |        |        |              |       |       |
   [PCs]   [PCs]   [PCs]          [PCs]    [AP]   [PCs]
      `,
    },
    factory: {
      name: "Factory Site",
      icon: Factory,
      description: "Production facility network with industrial-grade equipment and VLAN segmentation",
      devices: ["Factory-Edge-Router-01", "Factory-Core-Switch-01", "Factory-Access-Switch-01"],
      vlans: ["VLAN 50 (Production)", "VLAN 40 (Admin)", "VLAN 10 (IT)"],
      diagram: `
                      [Internet/WAN]
                            |
                    [VPN Tunnel to HQ]
                            |
                [Factory-Edge-Router-01]
                   192.168.2.1/24
                            |
                            |
                [Factory-Core-Switch-01]
                   (Layer 3 Switch)
                            |
                            |
                [Factory-Access-Switch-01]
                            |
              +-------------+-------------+
              |             |             |
          VLAN50        VLAN40        VLAN10
       (Production)     (Admin)       (IT)
              |             |             |
      [Industrial PCs]  [Office PCs]  [Servers]
      `,
    },
    branch: {
      name: "Branch Office",
      icon: Store,
      description: "Remote branch office connected via VPN with essential network services",
      devices: ["Branch-Edge-Router-01", "Branch-Switch-01", "Branch-WiFi-AP-01"],
      vlans: ["VLAN 30 (Sales)", "VLAN 40 (Admin)", "VLAN 50 (Guest)"],
      diagram: `
                      [Internet/WAN]
                            |
                    [VPN Tunnel to HQ]
                            |
                [Branch-Edge-Router-01]
                   192.168.3.1/24
                            |
                            |
                    [Branch-Switch-01]
                   (Layer 2 Switch)
                            |
              +-------------+-------------+
              |             |             |
          VLAN30        VLAN40        VLAN50
          (Sales)       (Admin)      (Guest)
              |             |             |
           [PCs]         [PCs]    [WiFi-AP-01]
      `,
    },
    "server-room": {
      name: "Server Room",
      icon: HardDrive,
      description: "Centralized data center hosting DHCP, DNS, file servers, and core services",
      devices: ["Server-Switch-01", "DHCP-Server-01", "DNS-Server-01", "File-Server-01"],
      vlans: ["VLAN 100 (Servers)", "VLAN 10 (Management)"],
      diagram: `
                [HQ-Core-Router-01]
                        |
                        |
                [Server-Switch-01]
               (Layer 2 Switch)
                        |
         +--------------+--------------+
         |              |              |
      VLAN100       VLAN100        VLAN10
     (Servers)     (Servers)    (Management)
         |              |              |
    [DHCP-Server] [DNS-Server]  [File-Server]
    192.168.4.10  192.168.4.11  192.168.4.12
         |              |              |
    [Database]    [Web-Server]  [Backup-Server]
    192.168.4.20  192.168.4.21  192.168.4.22
      `,
    },
  };

  const currentLocation = networkData[activeTab as keyof typeof networkData];
  const Icon = currentLocation.icon;

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="mb-4 text-4xl font-bold" data-testid="heading-network-design">
            Network Design & Topology
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-design-description">
            Explore the complete network architecture across all locations
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4" data-testid="tabs-locations">
            <TabsTrigger value="hq" data-testid="tab-hq">
              <Building2 className="mr-2 h-4 w-4" />
              Headquarters
            </TabsTrigger>
            <TabsTrigger value="factory" data-testid="tab-factory">
              <Factory className="mr-2 h-4 w-4" />
              Factory
            </TabsTrigger>
            <TabsTrigger value="branch" data-testid="tab-branch">
              <Store className="mr-2 h-4 w-4" />
              Branch Office
            </TabsTrigger>
            <TabsTrigger value="server-room" data-testid="tab-server-room">
              <HardDrive className="mr-2 h-4 w-4" />
              Server Room
            </TabsTrigger>
          </TabsList>

          {Object.entries(networkData).map(([key, data]) => (
            <TabsContent key={key} value={key} className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10">
                      <data.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl" data-testid={`heading-location-${key}`}>
                        {data.name}
                      </CardTitle>
                      <CardDescription data-testid={`text-location-description-${key}`}>
                        {data.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg" data-testid={`heading-devices-${key}`}>
                      Network Devices
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {data.devices.map((device, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 rounded-md border bg-card p-3 text-sm font-mono"
                        data-testid={`device-${key}-${idx}`}
                      >
                        <div className="h-2 w-2 rounded-full bg-chart-1"></div>
                        {device}
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg" data-testid={`heading-vlans-${key}`}>
                      VLANs Configured
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {data.vlans.map((vlan, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="mr-2 mb-2 font-mono text-xs"
                        data-testid={`vlan-${key}-${idx}`}
                      >
                        {vlan}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div>
                <h3 className="mb-4 text-xl font-semibold" data-testid={`heading-topology-${key}`}>
                  Network Topology Diagram
                </h3>
                <NetworkDiagram location={key} ascii={data.diagram} />
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
