import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Database, Network as NetworkIcon, Server } from "lucide-react";

export default function Tables() {
  const [activeTab, setActiveTab] = useState("vlans");

  const vlanData = [
    { id: 10, name: "IT-Department", department: "IT", purpose: "IT staff workstations and servers", subnet: "192.168.10.0/24", location: "HQ" },
    { id: 20, name: "HR-Department", department: "HR", purpose: "Human resources workstations", subnet: "192.168.20.0/24", location: "HQ" },
    { id: 30, name: "Sales-Department", department: "Sales", purpose: "Sales team workstations and CRM", subnet: "192.168.30.0/24", location: "HQ, Branch" },
    { id: 40, name: "Admin-Department", department: "Admin", purpose: "Administrative staff", subnet: "192.168.40.0/24", location: "HQ, Factory, Branch" },
    { id: 50, name: "Production", department: "Production", purpose: "Factory floor equipment", subnet: "192.168.2.0/24", location: "Factory" },
    { id: 60, name: "Guest-Network", department: "Guest", purpose: "Guest WiFi and visitor access", subnet: "192.168.50.0/24", location: "HQ, Branch" },
    { id: 100, name: "Servers", department: "IT", purpose: "Data center server infrastructure", subnet: "192.168.4.0/24", location: "Server Room" },
  ];

  const subnetData = [
    {
      id: "1",
      location: "HQ",
      vlan: "VLAN 10 (IT)",
      networkId: "192.168.10.0",
      subnetMask: "255.255.255.0",
      cidr: "/24",
      defaultGateway: "192.168.10.1",
      usableHostRange: "192.168.10.2 - 192.168.10.254",
      broadcastAddress: "192.168.10.255",
      totalHosts: 256,
      usableHosts: 254,
    },
    {
      id: "2",
      location: "HQ",
      vlan: "VLAN 20 (HR)",
      networkId: "192.168.20.0",
      subnetMask: "255.255.255.0",
      cidr: "/24",
      defaultGateway: "192.168.20.1",
      usableHostRange: "192.168.20.2 - 192.168.20.254",
      broadcastAddress: "192.168.20.255",
      totalHosts: 256,
      usableHosts: 254,
    },
    {
      id: "3",
      location: "HQ",
      vlan: "VLAN 30 (Sales)",
      networkId: "192.168.30.0",
      subnetMask: "255.255.255.0",
      cidr: "/24",
      defaultGateway: "192.168.30.1",
      usableHostRange: "192.168.30.2 - 192.168.30.254",
      broadcastAddress: "192.168.30.255",
      totalHosts: 256,
      usableHosts: 254,
    },
    {
      id: "4",
      location: "HQ",
      vlan: "VLAN 40 (Admin)",
      networkId: "192.168.40.0",
      subnetMask: "255.255.255.0",
      cidr: "/24",
      defaultGateway: "192.168.40.1",
      usableHostRange: "192.168.40.2 - 192.168.40.254",
      broadcastAddress: "192.168.40.255",
      totalHosts: 256,
      usableHosts: 254,
    },
    {
      id: "5",
      location: "HQ",
      vlan: "VLAN 50 (Guest)",
      networkId: "192.168.50.0",
      subnetMask: "255.255.255.0",
      cidr: "/24",
      defaultGateway: "192.168.50.1",
      usableHostRange: "192.168.50.2 - 192.168.50.254",
      broadcastAddress: "192.168.50.255",
      totalHosts: 256,
      usableHosts: 254,
    },
    {
      id: "6",
      location: "Factory",
      vlan: "VLAN 50 (Production)",
      networkId: "192.168.2.0",
      subnetMask: "255.255.255.0",
      cidr: "/24",
      defaultGateway: "192.168.2.1",
      usableHostRange: "192.168.2.2 - 192.168.2.254",
      broadcastAddress: "192.168.2.255",
      totalHosts: 256,
      usableHosts: 254,
    },
    {
      id: "7",
      location: "Branch",
      vlan: "VLAN 30 (Sales)",
      networkId: "192.168.3.0",
      subnetMask: "255.255.255.0",
      cidr: "/24",
      defaultGateway: "192.168.3.1",
      usableHostRange: "192.168.3.2 - 192.168.3.254",
      broadcastAddress: "192.168.3.255",
      totalHosts: 256,
      usableHosts: 254,
    },
    {
      id: "8",
      location: "Server Room",
      vlan: "VLAN 100 (Servers)",
      networkId: "192.168.4.0",
      subnetMask: "255.255.255.0",
      cidr: "/24",
      defaultGateway: "192.168.4.1",
      usableHostRange: "192.168.4.2 - 192.168.4.254",
      broadcastAddress: "192.168.4.255",
      totalHosts: 256,
      usableHosts: 254,
    },
    {
      id: "9",
      location: "HQ",
      vlan: "WAN Link",
      networkId: "203.0.113.0",
      subnetMask: "255.255.255.252",
      cidr: "/30",
      defaultGateway: "203.0.113.1",
      usableHostRange: "203.0.113.1 - 203.0.113.2",
      broadcastAddress: "203.0.113.3",
      totalHosts: 4,
      usableHosts: 2,
    },
  ];

  const deviceData = [
    { id: "1", name: "HQ-Core-Router-01", type: "Router", location: "HQ", ipAddress: "192.168.1.1", model: "Cisco 2911", vlan: "Management" },
    { id: "2", name: "HQ-Core-Switch-01", type: "Switch", location: "HQ", ipAddress: "192.168.1.2", model: "Cisco Catalyst 3750", vlan: "Management" },
    { id: "3", name: "HQ-Access-Switch-01", type: "Switch", location: "HQ", ipAddress: "192.168.1.3", model: "Cisco Catalyst 2960", vlan: "Management" },
    { id: "4", name: "HQ-Access-Switch-02", type: "Switch", location: "HQ", ipAddress: "192.168.1.4", model: "Cisco Catalyst 2960", vlan: "Management" },
    { id: "5", name: "HQ-WiFi-AP-01", type: "Access Point", location: "HQ", ipAddress: "192.168.50.2", model: "Cisco Aironet 3702", vlan: "VLAN 50" },
    { id: "6", name: "Factory-Edge-Router-01", type: "Router", location: "Factory", ipAddress: "192.168.2.1", model: "Cisco 2901", vlan: "Management" },
    { id: "7", name: "Factory-Core-Switch-01", type: "Switch", location: "Factory", ipAddress: "192.168.2.2", model: "Cisco Catalyst 3560", vlan: "Management" },
    { id: "8", name: "Factory-Access-Switch-01", type: "Switch", location: "Factory", ipAddress: "192.168.2.3", model: "Cisco Catalyst 2960", vlan: "Management" },
    { id: "9", name: "Branch-Edge-Router-01", type: "Router", location: "Branch", ipAddress: "192.168.3.1", model: "Cisco 1941", vlan: "Management" },
    { id: "10", name: "Branch-Switch-01", type: "Switch", location: "Branch", ipAddress: "192.168.3.2", model: "Cisco Catalyst 2960", vlan: "Management" },
    { id: "11", name: "Branch-WiFi-AP-01", type: "Access Point", location: "Branch", ipAddress: "192.168.3.3", model: "Cisco Aironet 2702", vlan: "VLAN 50" },
    { id: "12", name: "DHCP-Server-01", type: "Server", location: "Server Room", ipAddress: "192.168.4.10", model: "Dell PowerEdge R740", vlan: "VLAN 100" },
    { id: "13", name: "DNS-Server-01", type: "Server", location: "Server Room", ipAddress: "192.168.4.11", model: "Dell PowerEdge R740", vlan: "VLAN 100" },
    { id: "14", name: "File-Server-01", type: "Server", location: "Server Room", ipAddress: "192.168.4.12", model: "Dell PowerEdge R740", vlan: "VLAN 100" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="mb-4 text-4xl font-bold" data-testid="heading-tables">
            Network Tables & Documentation
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-tables-description">
            Detailed VLAN assignments, subnet planning, and device inventory
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-3" data-testid="tabs-table-types">
            <TabsTrigger value="vlans" data-testid="tab-vlans">
              <NetworkIcon className="mr-2 h-4 w-4" />
              VLAN Table
            </TabsTrigger>
            <TabsTrigger value="subnets" data-testid="tab-subnets">
              <Database className="mr-2 h-4 w-4" />
              Subnet Table
            </TabsTrigger>
            <TabsTrigger value="devices" data-testid="tab-devices">
              <Server className="mr-2 h-4 w-4" />
              Device Inventory
            </TabsTrigger>
          </TabsList>

          <TabsContent value="vlans" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle data-testid="heading-vlan-table">VLAN Configuration Table</CardTitle>
                <CardDescription data-testid="text-vlan-description">
                  Complete VLAN segmentation across all network locations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="font-semibold">VLAN ID</TableHead>
                        <TableHead className="font-semibold">Name</TableHead>
                        <TableHead className="font-semibold">Department</TableHead>
                        <TableHead className="font-semibold">Purpose</TableHead>
                        <TableHead className="font-semibold">Subnet</TableHead>
                        <TableHead className="font-semibold">Location</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {vlanData.map((vlan, idx) => (
                        <TableRow key={vlan.id} data-testid={`row-vlan-${vlan.id}`}>
                          <TableCell className="font-mono font-semibold">{vlan.id}</TableCell>
                          <TableCell className="font-mono text-sm">{vlan.name}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{vlan.department}</Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">{vlan.purpose}</TableCell>
                          <TableCell className="font-mono text-sm">{vlan.subnet}</TableCell>
                          <TableCell className="text-sm">{vlan.location}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="subnets" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle data-testid="heading-subnet-table">Subnet Planning Table</CardTitle>
                <CardDescription data-testid="text-subnet-description">
                  IP addressing scheme with network IDs, subnet masks, and usable host ranges
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="font-semibold">Location</TableHead>
                        <TableHead className="font-semibold">VLAN</TableHead>
                        <TableHead className="font-semibold">Network ID</TableHead>
                        <TableHead className="font-semibold">Subnet Mask</TableHead>
                        <TableHead className="font-semibold">CIDR</TableHead>
                        <TableHead className="font-semibold">Gateway</TableHead>
                        <TableHead className="font-semibold">Usable Host Range</TableHead>
                        <TableHead className="font-semibold">Usable Hosts</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {subnetData.map((subnet) => (
                        <TableRow key={subnet.id} data-testid={`row-subnet-${subnet.id}`}>
                          <TableCell className="text-sm">{subnet.location}</TableCell>
                          <TableCell className="text-sm">{subnet.vlan}</TableCell>
                          <TableCell className="font-mono text-sm">{subnet.networkId}</TableCell>
                          <TableCell className="font-mono text-sm">{subnet.subnetMask}</TableCell>
                          <TableCell className="font-mono font-semibold">{subnet.cidr}</TableCell>
                          <TableCell className="font-mono text-sm">{subnet.defaultGateway}</TableCell>
                          <TableCell className="font-mono text-xs">{subnet.usableHostRange}</TableCell>
                          <TableCell className="text-center">{subnet.usableHosts}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="devices" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle data-testid="heading-device-table">Device Inventory</CardTitle>
                <CardDescription data-testid="text-device-description">
                  Complete list of all network devices across all locations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="font-semibold">Device Name</TableHead>
                        <TableHead className="font-semibold">Type</TableHead>
                        <TableHead className="font-semibold">Location</TableHead>
                        <TableHead className="font-semibold">IP Address</TableHead>
                        <TableHead className="font-semibold">Model</TableHead>
                        <TableHead className="font-semibold">VLAN</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {deviceData.map((device) => (
                        <TableRow key={device.id} data-testid={`row-device-${device.id}`}>
                          <TableCell className="font-mono font-semibold">{device.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{device.type}</Badge>
                          </TableCell>
                          <TableCell className="text-sm">{device.location}</TableCell>
                          <TableCell className="font-mono text-sm">{device.ipAddress}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">{device.model}</TableCell>
                          <TableCell className="text-sm">{device.vlan}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
