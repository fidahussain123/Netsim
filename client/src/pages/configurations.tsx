import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/code-block";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileCode, Router, Network, Server } from "lucide-react";
import { useConfigurations } from "@/hooks/use-network-data";
import { Skeleton } from "@/components/ui/skeleton";

export default function Configurations() {
  const [activeCategory, setActiveCategory] = useState("routers");
  const { data: configurationsData = [], isLoading } = useConfigurations();

  const configurations = {
    routers: [
      {
        name: "HQ-Core-Router-01",
        description: "Main headquarters router with static and dynamic routing",
        filename: "HQ-Core-Router-01.txt",
        config: `!
version 15.1
service timestamps debug datetime msec
service timestamps log datetime msec
no service password-encryption
!
hostname HQ-Core-Router-01
!
enable secret cisco123
!
interface GigabitEthernet0/0
 description WAN Connection to ISP
 ip address 203.0.113.2 255.255.255.252
 no shutdown
!
interface GigabitEthernet0/1
 description LAN Connection to Core Switch
 ip address 192.168.1.1 255.255.255.0
 no shutdown
!
! Static Route to Internet
ip route 0.0.0.0 0.0.0.0 203.0.113.1
!
! Access Control List for Security
access-list 100 deny ip 192.168.0.0 0.0.255.255 10.0.0.0 0.255.255.255
access-list 100 permit ip any any
!
interface GigabitEthernet0/1
 ip access-group 100 in
!
line console 0
 password cisco
 login
line vty 0 4
 password cisco
 login
!
end`,
      },
      {
        name: "Factory-Edge-Router-01",
        description: "Factory site edge router with VPN configuration",
        filename: "Factory-Edge-Router-01.txt",
        config: `!
version 15.1
hostname Factory-Edge-Router-01
!
enable secret cisco123
!
interface GigabitEthernet0/0
 description WAN Connection
 ip address 203.0.113.10 255.255.255.252
 no shutdown
!
interface GigabitEthernet0/1
 description Factory LAN
 ip address 192.168.2.1 255.255.255.0
 no shutdown
!
! IPSec VPN Configuration to HQ
crypto isakmp policy 10
 encryption aes 256
 authentication pre-share
 group 5
!
crypto isakmp key VPNKey123 address 203.0.113.2
!
crypto ipsec transform-set TSET esp-aes 256 esp-sha-hmac
!
crypto map VPNMAP 10 ipsec-isakmp
 set peer 203.0.113.2
 set transform-set TSET
 match address 110
!
interface GigabitEthernet0/0
 crypto map VPNMAP
!
access-list 110 permit ip 192.168.2.0 0.0.0.255 192.168.1.0 0.0.0.255
!
ip route 0.0.0.0 0.0.0.0 203.0.113.9
!
end`,
      },
      {
        name: "Branch-Edge-Router-01",
        description: "Branch office router with VPN to headquarters",
        filename: "Branch-Edge-Router-01.txt",
        config: `!
version 15.1
hostname Branch-Edge-Router-01
!
enable secret cisco123
!
interface GigabitEthernet0/0
 description WAN to Internet
 ip address 203.0.113.18 255.255.255.252
 no shutdown
!
interface GigabitEthernet0/1
 description Branch LAN
 ip address 192.168.3.1 255.255.255.0
 no shutdown
!
! Default Route
ip route 0.0.0.0 0.0.0.0 203.0.113.17
!
! DHCP Relay to HQ DHCP Server
interface GigabitEthernet0/1
 ip helper-address 192.168.4.10
!
end`,
      },
    ],
    switches: [
      {
        name: "HQ-Core-Switch-01",
        description: "Layer 3 core switch with inter-VLAN routing",
        filename: "HQ-Core-Switch-01.txt",
        config: `!
version 15.0
hostname HQ-Core-Switch-01
!
enable secret cisco123
!
vlan 10
 name IT-Department
vlan 20
 name HR-Department
vlan 30
 name Sales-Department
vlan 40
 name Admin-Department
vlan 50
 name Guest-Network
!
! Inter-VLAN Routing Configuration
ip routing
!
interface Vlan10
 description IT Department
 ip address 192.168.10.1 255.255.255.0
 no shutdown
!
interface Vlan20
 description HR Department
 ip address 192.168.20.1 255.255.255.0
 no shutdown
!
interface Vlan30
 description Sales Department
 ip address 192.168.30.1 255.255.255.0
 no shutdown
!
interface Vlan40
 description Admin Department
 ip address 192.168.40.1 255.255.255.0
 no shutdown
!
interface Vlan50
 description Guest Network
 ip address 192.168.50.1 255.255.255.0
 no shutdown
!
! Trunk to Access Switches
interface GigabitEthernet0/1
 description Trunk to HQ-Access-Switch-01
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30,40,50
!
interface GigabitEthernet0/2
 description Trunk to HQ-Access-Switch-02
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30,40,50
!
! Uplink to Router
interface GigabitEthernet0/24
 description Uplink to HQ-Core-Router-01
 no switchport
 ip address 192.168.1.2 255.255.255.0
!
ip route 0.0.0.0 0.0.0.0 192.168.1.1
!
end`,
      },
      {
        name: "HQ-Access-Switch-01",
        description: "Access layer switch for IT, HR, and Sales departments",
        filename: "HQ-Access-Switch-01.txt",
        config: `!
version 15.0
hostname HQ-Access-Switch-01
!
enable secret cisco123
!
vlan 10
 name IT-Department
vlan 20
 name HR-Department
vlan 30
 name Sales-Department
!
! Access Ports Configuration
interface range FastEthernet0/1-8
 description IT Department
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
!
interface range FastEthernet0/9-16
 description HR Department
 switchport mode access
 switchport access vlan 20
 spanning-tree portfast
!
interface range FastEthernet0/17-24
 description Sales Department
 switchport mode access
 switchport access vlan 30
 spanning-tree portfast
!
! Trunk to Core Switch
interface GigabitEthernet0/1
 description Trunk to HQ-Core-Switch-01
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30
!
end`,
      },
    ],
    dhcp: [
      {
        name: "DHCP Server Configuration",
        description: "DHCP pools for all VLANs and locations",
        filename: "DHCP-Server-Config.txt",
        config: `!
! DHCP Server Configuration
!
ip dhcp excluded-address 192.168.10.1 192.168.10.10
ip dhcp excluded-address 192.168.20.1 192.168.20.10
ip dhcp excluded-address 192.168.30.1 192.168.30.10
ip dhcp excluded-address 192.168.40.1 192.168.40.10
ip dhcp excluded-address 192.168.50.1 192.168.50.10
!
! IT Department VLAN 10
ip dhcp pool IT-VLAN10
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 192.168.4.11
 domain-name company.local
 lease 7
!
! HR Department VLAN 20
ip dhcp pool HR-VLAN20
 network 192.168.20.0 255.255.255.0
 default-router 192.168.20.1
 dns-server 192.168.4.11
 domain-name company.local
 lease 7
!
! Sales Department VLAN 30
ip dhcp pool Sales-VLAN30
 network 192.168.30.0 255.255.255.0
 default-router 192.168.30.1
 dns-server 192.168.4.11
 domain-name company.local
 lease 7
!
! Admin Department VLAN 40
ip dhcp pool Admin-VLAN40
 network 192.168.40.0 255.255.255.0
 default-router 192.168.40.1
 dns-server 192.168.4.11
 domain-name company.local
 lease 7
!
! Guest Network VLAN 50
ip dhcp pool Guest-VLAN50
 network 192.168.50.0 255.255.255.0
 default-router 192.168.50.1
 dns-server 8.8.8.8
 domain-name guest.local
 lease 1
!
! Factory Site
ip dhcp pool Factory-Production
 network 192.168.2.0 255.255.255.0
 default-router 192.168.2.1
 dns-server 192.168.4.11
 domain-name company.local
!
! Branch Office
ip dhcp pool Branch-Sales
 network 192.168.3.0 255.255.255.0
 default-router 192.168.3.1
 dns-server 192.168.4.11
 domain-name company.local
!
end`,
      },
    ],
    dns: [
      {
        name: "DNS Server Configuration",
        description: "DNS zones and records for internal name resolution",
        filename: "DNS-Server-Config.txt",
        config: `# DNS Server Configuration
# Bind9 Configuration for company.local

zone "company.local" {
    type master;
    file "/etc/bind/zones/db.company.local";
};

zone "1.168.192.in-addr.arpa" {
    type master;
    file "/etc/bind/zones/db.192.168.1";
};

# Zone File: db.company.local
$TTL    604800
@       IN      SOA     dns.company.local. admin.company.local. (
                              3         ; Serial
                         604800         ; Refresh
                          86400         ; Retry
                        2419200         ; Expire
                         604800 )       ; Negative Cache TTL
;
@       IN      NS      dns.company.local.
dns     IN      A       192.168.4.11
dhcp    IN      A       192.168.4.10
fileserver IN   A       192.168.4.12
webserver  IN   A       192.168.4.21
hq-router  IN   A       192.168.1.1
factory-router IN A     192.168.2.1
branch-router  IN A     192.168.3.1
!
# Forward lookup zone complete
# Reverse lookup zone for 192.168.1.0/24
$TTL    604800
@       IN      SOA     dns.company.local. admin.company.local. (
                              3         ; Serial
                         604800         ; Refresh
                          86400         ; Retry
                        2419200         ; Expire
                         604800 )       ; Negative Cache TTL
;
@       IN      NS      dns.company.local.
1       IN      PTR     hq-router.company.local.
11      IN      PTR     dns.company.local.
10      IN      PTR     dhcp.company.local.`,
      },
    ],
    acl: [
      {
        name: "Security ACLs",
        description: "Access Control Lists for network security",
        filename: "Security-ACLs.txt",
        config: `!
! Standard ACL - Deny specific host
access-list 10 deny host 192.168.10.50
access-list 10 permit any
!
! Extended ACL - Block Guest VLAN from accessing internal servers
access-list 100 deny ip 192.168.50.0 0.0.0.255 192.168.4.0 0.0.0.255
access-list 100 permit ip any any
!
! Extended ACL - Permit only HTTP/HTTPS from Sales to Web Server
access-list 110 permit tcp 192.168.30.0 0.0.0.255 host 192.168.4.21 eq 80
access-list 110 permit tcp 192.168.30.0 0.0.0.255 host 192.168.4.21 eq 443
access-list 110 deny ip 192.168.30.0 0.0.0.255 192.168.4.0 0.0.0.255
access-list 110 permit ip any any
!
! Extended ACL - Restrict IT VLAN access to servers only for management
access-list 120 permit ip 192.168.10.0 0.0.0.255 192.168.4.0 0.0.0.255
access-list 120 permit ip 192.168.10.0 0.0.0.255 any
!
! Named ACL for VPN Traffic
ip access-list extended VPN-TRAFFIC
 permit ip 192.168.2.0 0.0.0.255 192.168.1.0 0.0.0.255
 permit ip 192.168.3.0 0.0.0.255 192.168.1.0 0.0.0.255
 deny ip any any
!
! Apply ACLs to interfaces
interface Vlan50
 description Guest Network
 ip access-group 100 in
!
interface Vlan30
 description Sales Department
 ip access-group 110 in
!
end`,
      },
    ],
  };

  const categories = [
    { key: "routers", label: "Routers", icon: Router },
    { key: "switches", label: "Switches", icon: Network },
    { key: "dhcp", label: "DHCP", icon: Server },
    { key: "dns", label: "DNS", icon: Server },
    { key: "acl", label: "Security ACLs", icon: FileCode },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="mb-4 text-4xl font-bold" data-testid="heading-configurations">
            Network Configurations
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-config-description">
            Complete router, switch, and server configurations ready for implementation
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12">
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5" data-testid="tabs-config-categories">
            {categories.map(({ key, label, icon: Icon }) => (
              <TabsTrigger key={key} value={key} data-testid={`tab-${key}`}>
                <Icon className="mr-2 h-4 w-4" />
                {label}
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(configurations).map(([category, configs]) => (
            <TabsContent key={category} value={category} className="space-y-6">
              <div className="grid gap-6">
                {configs.map((config, idx) => (
                  <Card key={idx}>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <CardTitle className="text-xl font-mono" data-testid={`heading-config-${category}-${idx}`}>
                            {config.name}
                          </CardTitle>
                          <CardDescription className="mt-1" data-testid={`text-config-desc-${category}-${idx}`}>
                            {config.description}
                          </CardDescription>
                        </div>
                        <Badge variant="secondary" data-testid={`badge-filename-${category}-${idx}`}>
                          {config.filename}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CodeBlock
                        code={config.config}
                        filename={config.filename}
                        language="cisco"
                      />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
