import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2, AlertCircle, Lightbulb, FileText, Wrench, Briefcase } from "lucide-react";

export default function Documentation() {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="mb-4 text-4xl font-bold" data-testid="heading-documentation">
            Project Documentation
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-doc-description">
            Complete setup instructions, troubleshooting guides, and professional context
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 py-12 space-y-12">
        <section>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <FileText className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl" data-testid="heading-readme">
                  Project Overview
                </CardTitle>
              </div>
              <CardDescription>Understanding the corporate network infrastructure simulation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 leading-relaxed">
              <div>
                <h3 className="text-lg font-semibold mb-3">Network Architecture</h3>
                <p className="text-muted-foreground mb-4">
                  This enterprise network simulation demonstrates a complete multi-location corporate infrastructure
                  spanning four sites: Headquarters, Factory, Branch Office, and a centralized Server Room. The design
                  showcases professional network engineering principles including VLAN segmentation, hierarchical routing,
                  security implementation, and centralized services.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Key Features</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-chart-1 mt-0.5 flex-shrink-0" />
                    <span><strong>VLAN Segmentation:</strong> Five VLANs (IT, HR, Sales, Admin, Production) providing network isolation and security</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-chart-1 mt-0.5 flex-shrink-0" />
                    <span><strong>Inter-VLAN Routing:</strong> Layer 3 switching enabling communication between departments while maintaining security</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-chart-1 mt-0.5 flex-shrink-0" />
                    <span><strong>Static & Dynamic Routing:</strong> Mixed routing approach with static routes for WAN and OSPF for internal optimization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-chart-1 mt-0.5 flex-shrink-0" />
                    <span><strong>DHCP Services:</strong> Centralized IP address management with DHCP pools for all VLANs and locations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-chart-1 mt-0.5 flex-shrink-0" />
                    <span><strong>DNS Infrastructure:</strong> Internal DNS server providing name resolution for company resources</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-chart-1 mt-0.5 flex-shrink-0" />
                    <span><strong>Security ACLs:</strong> Access Control Lists restricting traffic between VLANs and protecting server infrastructure</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-chart-1 mt-0.5 flex-shrink-0" />
                    <span><strong>VPN Connectivity:</strong> Site-to-site IPSec VPN tunnels connecting remote locations to headquarters</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-chart-1 mt-0.5 flex-shrink-0" />
                    <span><strong>Wireless Guest Network:</strong> Isolated guest WiFi with restricted access to internal resources</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Technical Specifications</h3>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-md border bg-muted/30 p-4">
                    <div className="text-sm font-medium mb-1">Network Devices</div>
                    <div className="text-2xl font-bold text-primary">36+</div>
                    <div className="text-xs text-muted-foreground">Routers, Switches, Servers, APs</div>
                  </div>
                  <div className="rounded-md border bg-muted/30 p-4">
                    <div className="text-sm font-medium mb-1">VLANs Configured</div>
                    <div className="text-2xl font-bold text-primary">5</div>
                    <div className="text-xs text-muted-foreground">Department Segmentation</div>
                  </div>
                  <div className="rounded-md border bg-muted/30 p-4">
                    <div className="text-sm font-medium mb-1">Subnets Planned</div>
                    <div className="text-2xl font-bold text-primary">9</div>
                    <div className="text-xs text-muted-foreground">With /24 and /30 masks</div>
                  </div>
                  <div className="rounded-md border bg-muted/30 p-4">
                    <div className="text-sm font-medium mb-1">Locations</div>
                    <div className="text-2xl font-bold text-primary">4</div>
                    <div className="text-xs text-muted-foreground">HQ, Factory, Branch, Data Center</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Wrench className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl" data-testid="heading-setup">
                  Setup Instructions
                </CardTitle>
              </div>
              <CardDescription>Step-by-step guide to implement this network in Cisco Packet Tracer</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <Lightbulb className="h-4 w-4" />
                <AlertTitle>Prerequisites</AlertTitle>
                <AlertDescription>
                  You'll need Cisco Packet Tracer 7.3 or higher to implement this network simulation
                </AlertDescription>
              </Alert>

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="step1" data-testid="accordion-step1">
                  <AccordionTrigger>
                    <div className="flex items-center gap-3">
                      <Badge>Step 1</Badge>
                      <span>Create Network Topology</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 text-muted-foreground">
                    <p>1. Open Cisco Packet Tracer and create a new project</p>
                    <p>2. Add devices from the device palette:</p>
                    <ul className="list-disc list-inside pl-4 space-y-1">
                      <li>3x Cisco 2911 Routers (HQ, Factory, Branch)</li>
                      <li>4x Cisco Catalyst 3750 Layer 3 Switches (Core switches)</li>
                      <li>4x Cisco Catalyst 2960 Layer 2 Switches (Access switches)</li>
                      <li>3x Cisco Aironet Access Points (WiFi)</li>
                      <li>3x Generic Servers (DHCP, DNS, File Server)</li>
                    </ul>
                    <p>3. Arrange devices according to the network diagrams provided</p>
                    <p>4. Connect devices using appropriate cables (copper straight-through for switch-to-device, crossover for switch-to-switch if needed)</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="step2" data-testid="accordion-step2">
                  <AccordionTrigger>
                    <div className="flex items-center gap-3">
                      <Badge>Step 2</Badge>
                      <span>Configure Routers</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 text-muted-foreground">
                    <p>1. Access each router's CLI (click device → CLI tab)</p>
                    <p>2. Copy and paste the router configuration from the Configurations page:</p>
                    <ul className="list-disc list-inside pl-4 space-y-1">
                      <li>HQ-Core-Router-01 configuration</li>
                      <li>Factory-Edge-Router-01 configuration</li>
                      <li>Branch-Edge-Router-01 configuration</li>
                    </ul>
                    <p>3. Verify routing tables with <code className="bg-muted px-2 py-1 rounded">show ip route</code></p>
                    <p>4. Test connectivity between routers using <code className="bg-muted px-2 py-1 rounded">ping</code></p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="step3" data-testid="accordion-step3">
                  <AccordionTrigger>
                    <div className="flex items-center gap-3">
                      <Badge>Step 3</Badge>
                      <span>Configure Switches & VLANs</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 text-muted-foreground">
                    <p>1. Configure VLANs on each switch using the provided configurations</p>
                    <p>2. Set up trunk ports between switches for VLAN traffic</p>
                    <p>3. Configure access ports and assign them to appropriate VLANs</p>
                    <p>4. Enable inter-VLAN routing on Layer 3 switches</p>
                    <p>5. Verify VLAN configuration with <code className="bg-muted px-2 py-1 rounded">show vlan brief</code></p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="step4" data-testid="accordion-step4">
                  <AccordionTrigger>
                    <div className="flex items-center gap-3">
                      <Badge>Step 4</Badge>
                      <span>Configure DHCP & DNS Servers</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 text-muted-foreground">
                    <p>1. Click on DHCP-Server-01 → Desktop tab → IP Configuration</p>
                    <p>2. Set static IP: 192.168.4.10</p>
                    <p>3. Go to Services → DHCP and configure pools using the DHCP configuration provided</p>
                    <p>4. Configure DNS-Server-01 with IP 192.168.4.11</p>
                    <p>5. Add DNS records from the DNS configuration file</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="step5" data-testid="accordion-step5">
                  <AccordionTrigger>
                    <div className="flex items-center gap-3">
                      <Badge>Step 5</Badge>
                      <span>Apply Security ACLs</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 text-muted-foreground">
                    <p>1. Copy ACL configurations from the Security ACLs page</p>
                    <p>2. Apply them to appropriate interfaces as specified</p>
                    <p>3. Test ACL functionality by attempting blocked connections</p>
                    <p>4. Verify with <code className="bg-muted px-2 py-1 rounded">show access-lists</code></p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="step6" data-testid="accordion-step6">
                  <AccordionTrigger>
                    <div className="flex items-center gap-3">
                      <Badge>Step 6</Badge>
                      <span>Test & Verify</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 text-muted-foreground">
                    <p>1. Add PCs to each VLAN and verify DHCP assignment</p>
                    <p>2. Test inter-VLAN communication</p>
                    <p>3. Verify DNS resolution by pinging server hostnames</p>
                    <p>4. Test guest WiFi isolation</p>
                    <p>5. Verify VPN connectivity between sites</p>
                    <p>6. Save the completed project as a .pkt file</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </section>

        <section>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <AlertCircle className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl" data-testid="heading-troubleshooting">
                  Troubleshooting Guide
                </CardTitle>
              </div>
              <CardDescription>Common issues and their solutions</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="issue1" data-testid="accordion-issue1">
                  <AccordionTrigger>
                    <span className="text-left">Devices not receiving IP addresses from DHCP</span>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-2 text-muted-foreground">
                    <p><strong>Symptoms:</strong> PCs show 0.0.0.0 or APIPA addresses (169.254.x.x)</p>
                    <p><strong>Solutions:</strong></p>
                    <ul className="list-disc list-inside pl-4 space-y-1">
                      <li>Verify DHCP server is running and configured correctly</li>
                      <li>Check that router has <code className="bg-muted px-1 rounded">ip helper-address</code> configured on VLAN interfaces</li>
                      <li>Ensure VLAN is properly configured and trunked to DHCP server location</li>
                      <li>Verify excluded address ranges don't overlap with pool ranges</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="issue2" data-testid="accordion-issue2">
                  <AccordionTrigger>
                    <span className="text-left">Inter-VLAN routing not working</span>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-2 text-muted-foreground">
                    <p><strong>Symptoms:</strong> PCs in different VLANs cannot ping each other</p>
                    <p><strong>Solutions:</strong></p>
                    <ul className="list-disc list-inside pl-4 space-y-1">
                      <li>Verify <code className="bg-muted px-1 rounded">ip routing</code> is enabled on Layer 3 switch</li>
                      <li>Check VLAN interfaces (SVIs) are configured with IP addresses and in 'up' state</li>
                      <li>Ensure VLANs are created and have ports assigned</li>
                      <li>Verify no ACLs are blocking inter-VLAN traffic</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="issue3" data-testid="accordion-issue3">
                  <AccordionTrigger>
                    <span className="text-left">VPN tunnel not establishing</span>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-2 text-muted-foreground">
                    <p><strong>Symptoms:</strong> Remote sites cannot communicate with HQ</p>
                    <p><strong>Solutions:</strong></p>
                    <ul className="list-disc list-inside pl-4 space-y-1">
                      <li>Verify crypto map is applied to correct interface</li>
                      <li>Check that pre-shared keys match on both ends</li>
                      <li>Ensure interesting traffic (ACL 110) is correctly defined</li>
                      <li>Verify WAN connectivity exists before IPSec negotiation</li>
                      <li>Use <code className="bg-muted px-1 rounded">show crypto isakmp sa</code> to check tunnel status</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="issue4" data-testid="accordion-issue4">
                  <AccordionTrigger>
                    <span className="text-left">Trunk ports not passing VLAN traffic</span>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-2 text-muted-foreground">
                    <p><strong>Symptoms:</strong> Devices on same VLAN across different switches cannot communicate</p>
                    <p><strong>Solutions:</strong></p>
                    <ul className="list-disc list-inside pl-4 space-y-1">
                      <li>Verify trunk encapsulation is set (dot1q or ISL)</li>
                      <li>Check <code className="bg-muted px-1 rounded">switchport mode trunk</code> is configured</li>
                      <li>Ensure allowed VLAN list includes the necessary VLANs</li>
                      <li>Verify native VLAN matches on both ends of trunk</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="issue5" data-testid="accordion-issue5">
                  <AccordionTrigger>
                    <span className="text-left">DNS name resolution failing</span>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-2 text-muted-foreground">
                    <p><strong>Symptoms:</strong> Ping by IP works but ping by hostname fails</p>
                    <p><strong>Solutions:</strong></p>
                    <ul className="list-disc list-inside pl-4 space-y-1">
                      <li>Verify DNS server IP is correctly configured in DHCP pools</li>
                      <li>Check DNS server has correct zone files and records</li>
                      <li>Ensure DNS service is running on the server</li>
                      <li>Test with <code className="bg-muted px-1 rounded">nslookup</code> from client PC</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </section>

        <section>
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-background">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Briefcase className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl" data-testid="heading-it-role">
                  Why This Demonstrates IT Infrastructure Skills
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                This corporate network simulation project showcases the <strong>practical skills and knowledge</strong> essential
                for IT Infrastructure and Network Engineering roles. Here's how it aligns with industry requirements:
              </p>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">✓ Enterprise Network Design</h4>
                  <p className="text-sm">
                    Demonstrates understanding of hierarchical network design principles (Core, Distribution, Access layers),
                    multi-site connectivity, and scalable architecture suitable for real-world corporate environments.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">✓ VLAN Implementation & Management</h4>
                  <p className="text-sm">
                    Shows proficiency in network segmentation for security and performance, departmental isolation,
                    and inter-VLAN routing configuration — critical skills for maintaining organized enterprise networks.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">✓ Routing & Switching Expertise</h4>
                  <p className="text-sm">
                    Proves hands-on knowledge of static routing, dynamic routing protocols, Layer 2/3 switching,
                    and trunk configuration — fundamental competencies for network administrators and engineers.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">✓ Network Services Configuration</h4>
                  <p className="text-sm">
                    Demonstrates ability to deploy and manage essential services (DHCP, DNS) that are the backbone
                    of any enterprise network, showing readiness for service deployment responsibilities.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">✓ Security Implementation</h4>
                  <p className="text-sm">
                    Showcases understanding of network security through ACL implementation, guest network isolation,
                    and VPN configuration — addressing modern cybersecurity requirements in IT infrastructure.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">✓ Site-to-Site Connectivity</h4>
                  <p className="text-sm">
                    Illustrates capability to design and implement VPN solutions connecting remote sites,
                    a critical requirement for distributed organizations and remote work scenarios.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">✓ Documentation & Troubleshooting</h4>
                  <p className="text-sm">
                    Provides comprehensive documentation, configuration files, and troubleshooting guides —
                    demonstrating professional communication skills and systematic problem-solving approach valued by employers.
                  </p>
                </div>
              </div>

              <Alert className="mt-6">
                <Lightbulb className="h-4 w-4" />
                <AlertTitle>Portfolio Impact</AlertTitle>
                <AlertDescription>
                  This project demonstrates not just theoretical knowledge, but <strong>practical implementation skills</strong> with
                  industry-standard Cisco equipment and protocols. It shows employers you can design, deploy, and document
                  enterprise-grade network infrastructure from day one.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
