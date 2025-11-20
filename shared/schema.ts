import { z } from "zod";

// Network Location Schema
export const networkLocationSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  deviceCount: z.number(),
  vlanCount: z.number(),
});

export type NetworkLocation = z.infer<typeof networkLocationSchema>;

// VLAN Schema
export const vlanSchema = z.object({
  id: z.number(),
  name: z.string(),
  department: z.string(),
  purpose: z.string(),
  subnet: z.string(),
  location: z.string(),
});

export type VLAN = z.infer<typeof vlanSchema>;

// Subnet Schema
export const subnetSchema = z.object({
  id: z.string(),
  location: z.string(),
  vlan: z.string(),
  networkId: z.string(),
  subnetMask: z.string(),
  cidr: z.string(),
  defaultGateway: z.string(),
  usableHostRange: z.string(),
  broadcastAddress: z.string(),
  totalHosts: z.number(),
  usableHosts: z.number(),
});

export type Subnet = z.infer<typeof subnetSchema>;

// Device Schema
export const deviceSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.enum(['router', 'switch', 'server', 'access-point', 'firewall', 'pc', 'laptop']),
  location: z.string(),
  ipAddress: z.string().optional(),
  vlan: z.string().optional(),
  model: z.string(),
  status: z.enum(['online', 'offline', 'configured']),
});

export type Device = z.infer<typeof deviceSchema>;

// Configuration File Schema
export const configFileSchema = z.object({
  id: z.string(),
  deviceName: z.string(),
  deviceType: z.string(),
  location: z.string(),
  filename: z.string(),
  content: z.string(),
  description: z.string(),
  lastUpdated: z.string(),
});

export type ConfigFile = z.infer<typeof configFileSchema>;

// Documentation Schema
export const documentationSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.string(),
  content: z.string(),
  lastUpdated: z.string(),
});

export type Documentation = z.infer<typeof documentationSchema>;

// Network Statistics
export const networkStatsSchema = z.object({
  totalDevices: z.number(),
  totalVLANs: z.number(),
  totalSubnets: z.number(),
  totalLocations: z.number(),
  configuredRouters: z.number(),
  configuredSwitches: z.number(),
});

export type NetworkStats = z.infer<typeof networkStatsSchema>;
