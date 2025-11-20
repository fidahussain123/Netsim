# Corporate Network Simulation Portfolio

## Project Overview
A comprehensive enterprise network infrastructure simulation portfolio showcasing professional networking skills through interactive web interface and complete technical documentation.

## Purpose
This project serves as a technical portfolio piece demonstrating expertise in:
- Enterprise network design and architecture
- Cisco router and switch configuration
- VLAN implementation and inter-VLAN routing
- Network services (DHCP, DNS)
- Security implementation (ACLs, VPNs)
- Multi-site connectivity
- Professional documentation skills

## Target Audience
IT Infrastructure roles, Network Engineering positions, and System Administrator positions requiring hands-on networking knowledge.

## Project Structure

### Frontend (React + TypeScript + Tailwind CSS)
- **Home Page**: Hero section with network overview, location cards, and feature highlights
- **Network Design Page**: Interactive network topology diagrams for all 4 locations (HQ, Factory, Branch, Server Room)
- **Configurations Page**: Syntax-highlighted router, switch, DHCP, DNS, and ACL configurations with copy functionality
- **Tables Page**: VLAN table, Subnet planning table, and Device inventory
- **Documentation Page**: Complete setup instructions, troubleshooting guide, and IT role alignment explanation

### Components
- `Layout`: Main navigation and footer
- `NetworkDiagram`: ASCII art network topology display
- `CodeBlock`: Syntax-highlighted code viewer with copy-to-clipboard
- Shadcn UI components for consistent design system

### Network Infrastructure Simulated

**Locations (4):**
1. Headquarters - Main office with all departmental VLANs
2. Factory Site - Production facility with VPN to HQ
3. Branch Office - Remote sales office with VPN
4. Server Room - Centralized data center

**VLANs (5):**
- VLAN 10: IT Department (192.168.10.0/24)
- VLAN 20: HR Department (192.168.20.0/24)
- VLAN 30: Sales Department (192.168.30.0/24)
- VLAN 40: Admin Department (192.168.40.0/24)
- VLAN 50: Production/Guest (192.168.50.0/24 and 192.168.2.0/24)
- VLAN 100: Servers (192.168.4.0/24)

**Devices (36+):**
- 3x Edge Routers (Cisco 2911, 2901, 1941)
- 4x Core Switches (Cisco Catalyst 3750, 3560)
- 4x Access Switches (Cisco Catalyst 2960)
- 3x WiFi Access Points (Cisco Aironet)
- 3x Servers (DHCP, DNS, File Server)

**Technologies Implemented:**
- Static and Dynamic Routing
- Inter-VLAN Routing (Layer 3 Switching)
- DHCP Server Configuration
- DNS Server Configuration
- IPSec VPN (Site-to-Site)
- Access Control Lists (Security)
- Guest Wireless Network (Isolated)

## Design System
- **Colors**: Professional blue color scheme (210° hue) for technical credibility
- **Typography**: Inter for headings/body, JetBrains Mono for code blocks
- **Layout**: Clean, documentation-focused design inspired by Linear and GitHub
- **Components**: Shadcn UI for consistent, accessible interface

## Recent Changes
- Initial project setup with complete network simulation documentation
- All frontend components and pages implemented
- Comprehensive configuration files for routers, switches, DHCP, DNS, and ACLs
- Network topology diagrams for all locations
- VLAN and subnet planning tables
- Complete setup instructions and troubleshooting guide

## User Preferences
- Professional, technical documentation interface
- Emphasis on code readability and syntax highlighting
- Clean, organized navigation
- Downloadable configuration files
- Mobile-responsive design

## How This Aligns with IT Infrastructure Roles
This project demonstrates:
1. **Enterprise Network Design**: Multi-site, hierarchical architecture
2. **VLAN Management**: Department segmentation and security
3. **Routing Expertise**: Static, dynamic, and inter-VLAN routing
4. **Service Deployment**: DHCP and DNS configuration
5. **Security Implementation**: ACLs and VPN connectivity
6. **Documentation Skills**: Professional-grade technical writing
7. **Troubleshooting**: Systematic problem-solving approach

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
- **Routing**: Wouter
- **State Management**: TanStack Query
- **Build**: Vite
- **Backend**: Express.js (for serving configuration files)
- **Network Simulation**: Cisco Packet Tracer configurations

## Next Steps
- Implement backend API to serve configurations dynamically
- Add download functionality for all configuration files
- Consider adding interactive network diagram with clickable devices
- Add export to PDF functionality for documentation
