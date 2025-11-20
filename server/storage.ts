import type { VLAN, Subnet, Device, ConfigFile, NetworkLocation, NetworkStats } from "@shared/schema";

export interface IStorage {
  getNetworkStats(): Promise<NetworkStats>;
  getLocations(): Promise<NetworkLocation[]>;
  getVLANs(): Promise<VLAN[]>;
  getSubnets(): Promise<Subnet[]>;
  getDevices(): Promise<Device[]>;
  getConfigurations(): Promise<ConfigFile[]>;
  getConfigurationsByCategory(category: string): Promise<ConfigFile[]>;
}

export class MemStorage implements IStorage {
  private locations: NetworkLocation[];
  private vlans: VLAN[];
  private subnets: Subnet[];
  private devices: Device[];
  private configurations: ConfigFile[];

  constructor() {
    this.locations = [
      {
        id: "hq",
        name: "Headquarters",
        description: "Main office with core network infrastructure",
        deviceCount: 12,
        vlanCount: 5,
      },
      {
        id: "factory",
        name: "Factory Site",
        description: "Production facility with industrial network",
        deviceCount: 8,
        vlanCount: 3,
      },
      {
        id: "branch",
        name: "Branch Office",
        description: "Remote office with VPN connectivity",
        deviceCount: 6,
        vlanCount: 3,
      },
      {
        id: "server-room",
        name: "Server Room",
        description: "Centralized data center and services",
        deviceCount: 10,
        vlanCount: 4,
      },
    ];

    this.vlans = [
      { id: 10, name: "IT-Department", department: "IT", purpose: "IT staff workstations and servers", subnet: "192.168.10.0/24", location: "HQ" },
      { id: 20, name: "HR-Department", department: "HR", purpose: "Human resources workstations", subnet: "192.168.20.0/24", location: "HQ" },
      { id: 30, name: "Sales-Department", department: "Sales", purpose: "Sales team workstations and CRM", subnet: "192.168.30.0/24", location: "HQ, Branch" },
      { id: 40, name: "Admin-Department", department: "Admin", purpose: "Administrative staff", subnet: "192.168.40.0/24", location: "HQ, Factory, Branch" },
      { id: 50, name: "Production", department: "Production", purpose: "Factory floor equipment", subnet: "192.168.2.0/24", location: "Factory" },
      { id: 60, name: "Guest-Network", department: "Guest", purpose: "Guest WiFi and visitor access", subnet: "192.168.50.0/24", location: "HQ, Branch" },
      { id: 100, name: "Servers", department: "IT", purpose: "Data center server infrastructure", subnet: "192.168.4.0/24", location: "Server Room" },
    ];

    this.subnets = [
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

    this.devices = [
      { id: "1", name: "HQ-Core-Router-01", type: "router", location: "HQ", ipAddress: "192.168.1.1", model: "Cisco 2911", vlan: "Management", status: "configured" },
      { id: "2", name: "HQ-Core-Switch-01", type: "switch", location: "HQ", ipAddress: "192.168.1.2", model: "Cisco Catalyst 3750", vlan: "Management", status: "configured" },
      { id: "3", name: "HQ-Access-Switch-01", type: "switch", location: "HQ", ipAddress: "192.168.1.3", model: "Cisco Catalyst 2960", vlan: "Management", status: "configured" },
      { id: "4", name: "HQ-Access-Switch-02", type: "switch", location: "HQ", ipAddress: "192.168.1.4", model: "Cisco Catalyst 2960", vlan: "Management", status: "configured" },
      { id: "5", name: "HQ-WiFi-AP-01", type: "access-point", location: "HQ", ipAddress: "192.168.50.2", model: "Cisco Aironet 3702", vlan: "VLAN 50", status: "configured" },
      { id: "6", name: "Factory-Edge-Router-01", type: "router", location: "Factory", ipAddress: "192.168.2.1", model: "Cisco 2901", vlan: "Management", status: "configured" },
      { id: "7", name: "Factory-Core-Switch-01", type: "switch", location: "Factory", ipAddress: "192.168.2.2", model: "Cisco Catalyst 3560", vlan: "Management", status: "configured" },
      { id: "8", name: "Factory-Access-Switch-01", type: "switch", location: "Factory", ipAddress: "192.168.2.3", model: "Cisco Catalyst 2960", vlan: "Management", status: "configured" },
      { id: "9", name: "Branch-Edge-Router-01", type: "router", location: "Branch", ipAddress: "192.168.3.1", model: "Cisco 1941", vlan: "Management", status: "configured" },
      { id: "10", name: "Branch-Switch-01", type: "switch", location: "Branch", ipAddress: "192.168.3.2", model: "Cisco Catalyst 2960", vlan: "Management", status: "configured" },
      { id: "11", name: "Branch-WiFi-AP-01", type: "access-point", location: "Branch", ipAddress: "192.168.3.3", model: "Cisco Aironet 2702", vlan: "VLAN 50", status: "configured" },
      { id: "12", name: "DHCP-Server-01", type: "server", location: "Server Room", ipAddress: "192.168.4.10", model: "Dell PowerEdge R740", vlan: "VLAN 100", status: "configured" },
      { id: "13", name: "DNS-Server-01", type: "server", location: "Server Room", ipAddress: "192.168.4.11", model: "Dell PowerEdge R740", vlan: "VLAN 100", status: "configured" },
      { id: "14", name: "File-Server-01", type: "server", location: "Server Room", ipAddress: "192.168.4.12", model: "Dell PowerEdge R740", vlan: "VLAN 100", status: "configured" },
    ];

    this.configurations = [
      {
        id: "router-1",
        deviceName: "HQ-Core-Router-01",
        deviceType: "router",
        location: "HQ",
        filename: "HQ-Core-Router-01.txt",
        description: "Main headquarters router with static and dynamic routing",
        lastUpdated: "2025-11-20",
        content: `!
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
    ];
  }

  async getNetworkStats(): Promise<NetworkStats> {
    return {
      totalDevices: this.devices.length,
      totalVLANs: this.vlans.length,
      totalSubnets: this.subnets.length,
      totalLocations: this.locations.length,
      configuredRouters: this.devices.filter(d => d.type === 'router').length,
      configuredSwitches: this.devices.filter(d => d.type === 'switch').length,
    };
  }

  async getLocations(): Promise<NetworkLocation[]> {
    return this.locations;
  }

  async getVLANs(): Promise<VLAN[]> {
    return this.vlans;
  }

  async getSubnets(): Promise<Subnet[]> {
    return this.subnets;
  }

  async getDevices(): Promise<Device[]> {
    return this.devices;
  }

  async getConfigurations(): Promise<ConfigFile[]> {
    return this.configurations;
  }

  async getConfigurationsByCategory(category: string): Promise<ConfigFile[]> {
    return this.configurations.filter(config => config.deviceType === category);
  }
}

export const storage = new MemStorage();
