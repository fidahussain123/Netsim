import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Database, Network as NetworkIcon, Server } from "lucide-react";
import { useVLANs, useSubnets, useDevices } from "@/hooks/use-network-data";
import { Skeleton } from "@/components/ui/skeleton";

export default function Tables() {
  const [activeTab, setActiveTab] = useState("vlans");
  
  const { data: vlanData = [], isLoading: vlansLoading } = useVLANs();
  const { data: subnetData = [], isLoading: subnetsLoading } = useSubnets();
  const { data: deviceData = [], isLoading: devicesLoading } = useDevices();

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
                      {vlansLoading ? (
                        Array.from({ length: 5 }).map((_, i) => (
                          <TableRow key={i}>
                            <TableCell><Skeleton className="h-5 w-12" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                            <TableCell><Skeleton className="h-6 w-20" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-48" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                          </TableRow>
                        ))
                      ) : vlanData.length > 0 ? (
                        vlanData.map((vlan) => (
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
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center text-muted-foreground">
                            No VLAN data available
                          </TableCell>
                        </TableRow>
                      )}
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
                      {subnetsLoading ? (
                        Array.from({ length: 5 }).map((_, i) => (
                          <TableRow key={i}>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-28" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-28" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                          </TableRow>
                        ))
                      ) : subnetData.length > 0 ? (
                        subnetData.map((subnet) => (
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
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={8} className="text-center text-muted-foreground">
                            No subnet data available
                          </TableCell>
                        </TableRow>
                      )}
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
                      {devicesLoading ? (
                        Array.from({ length: 5 }).map((_, i) => (
                          <TableRow key={i}>
                            <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                            <TableCell><Skeleton className="h-6 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-36" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                          </TableRow>
                        ))
                      ) : deviceData.length > 0 ? (
                        deviceData.map((device) => (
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
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center text-muted-foreground">
                            No device data available
                          </TableCell>
                        </TableRow>
                      )}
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
