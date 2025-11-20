import { useQuery } from "@tanstack/react-query";
import type { NetworkStats, NetworkLocation, VLAN, Subnet, Device, ConfigFile } from "@shared/schema";

export function useNetworkStats() {
  return useQuery<NetworkStats>({
    queryKey: ["/api/network/stats"],
  });
}

export function useNetworkLocations() {
  return useQuery<NetworkLocation[]>({
    queryKey: ["/api/network/locations"],
  });
}

export function useVLANs() {
  return useQuery<VLAN[]>({
    queryKey: ["/api/network/vlans"],
  });
}

export function useSubnets() {
  return useQuery<Subnet[]>({
    queryKey: ["/api/network/subnets"],
  });
}

export function useDevices() {
  return useQuery<Device[]>({
    queryKey: ["/api/network/devices"],
  });
}

export function useConfigurations() {
  return useQuery<ConfigFile[]>({
    queryKey: ["/api/network/configurations"],
  });
}

export function useConfigurationsByCategory(category: string) {
  return useQuery<ConfigFile[]>({
    queryKey: ["/api/network/configurations", category],
  });
}
