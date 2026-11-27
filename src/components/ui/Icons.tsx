"use client";

import React from "react";

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number;
}

export type LucideIcon = React.FC<IconProps>;

function createIcon(
  name: string,
  paths: React.ReactNode,
  defaultViewBox = "0 0 24 24"
): React.FC<IconProps> {
  const Component: React.FC<IconProps> = ({
    className = "w-5 h-5",
    size,
    strokeWidth = 2,
    fill = "none",
    ...props
  }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={defaultViewBox}
      width={size}
      height={size}
      fill={fill}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="butt"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {paths}
    </svg>
  );
  Component.displayName = name;
  return Component;
}

function createSolidIcon(
  name: string,
  paths: React.ReactNode,
  defaultViewBox = "0 0 24 24"
): React.FC<IconProps> {
  const Component: React.FC<IconProps> = ({
    className = "w-5 h-5",
    size,
    strokeWidth: _sw,
    fill = "currentColor",
    ...props
  }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={defaultViewBox}
      width={size}
      height={size}
      fill={fill}
      aria-hidden="true"
      className={className}
      {...props}
    >
      {paths}
    </svg>
  );
  Component.displayName = name;
  return Component;
}

// Navigation & Arrows
export const ArrowLeft = createIcon("ArrowLeft", <path d="M19 12H5M11 18l-6-6 6-6" />);
export const ArrowRight = createIcon("ArrowRight", <path d="M5 12h14M13 6l6 6-6 6" />);
export const ArrowLeftRight = createIcon("ArrowLeftRight", <path d="M7 16l-4-4 4-4M3 12h18M17 8l4 4-4 4" />);
export const ArrowUpDown = createIcon("ArrowUpDown", <path d="M7 15l5 5 5-5M7 9l5-5 5 5" />);
export const ArrowUpRight = createIcon("ArrowUpRight", <path d="M7 17L17 7M9 7h8v8" />);
export const ArrowDownToLine = createIcon("ArrowDownToLine", <path d="M12 3v12m0 0l-5-5m5 5l5-5M4 20h16" />);
export const ChevronDown = createIcon("ChevronDown", <path d="M6 9l6 6 6-6" />);
export const ChevronUp = createIcon("ChevronUp", <path d="M18 15l-6-6-6 6" />);
export const ChevronLeft = createIcon("ChevronLeft", <path d="M15 18l-6-6 6-6" />);
export const ChevronRight = createIcon("ChevronRight", <path d="M9 18l6-6-6-6" />);
export const ExternalLink = createIcon("ExternalLink", <path d="M14 4h6v6M10 14L20 4M18 13v6a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h6" />);

// Actions & UI Controls
export const Menu = createIcon("Menu", <path d="M3 6h18M3 12h18M3 18h18" />);
export const PanelLeftClose = createIcon("PanelLeftClose", <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M9 4v16M15 9l-3 3 3 3" /></>);
export const X = createIcon("X", <path d="M18 6L6 18M6 6l12 12" />);
export const Plus = createIcon("Plus", <path d="M12 5v14M5 12h14" />);
export const PlusCircle = createIcon("PlusCircle", <><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></>);
export const Check = createIcon("Check", <path d="M5 13l4 4L19 7" />);
export const Search = createIcon("Search", <><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></>);
export const SearchX = createIcon("SearchX", <><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21M8.5 8.5l4 4M12.5 8.5l-4 4" /></>);
export const Filter = createSolidIcon("Filter", <path d="M3 5a1 1 0 011-1h16a1 1 0 01.8 1.6L15 13.3V19a1 1 0 01-1.45.89l-4-2A1 1 0 019 17v-3.7L3.2 5.6A1 1 0 013 5z" />);
export const SlidersHorizontal = createIcon("SlidersHorizontal", <><path d="M4 7h16M4 17h16M8 4v6M16 14v6" /></>);
export const RotateCcw = createIcon("RotateCcw", <path d="M3 12a9 9 0 103-6.7L3 8m0-5v5h5" />);
export const RefreshCw = createIcon("RefreshCw", <path d="M21 12a9 9 0 11-2.64-6.36L21 8m0-5v5h-5" />);
export const MoreHorizontal = createSolidIcon("MoreHorizontal", <><circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /></>);
export const Download = createIcon("Download", <path d="M12 4v11m0 0l-4-4m4 4l4-4M4 19h16" />);
export const Upload = createIcon("Upload", <path d="M12 16V5m0 0l-4 4m4-4l4 4M4 19h16" />);
export const UploadCloud = createIcon("UploadCloud", <><path d="M16 16l-4-4-4 4M12 12v9" /><path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3" /></>);
export const Printer = createIcon("Printer", <><path d="M6 9V3h12v6M6 18H4a1 1 0 01-1-1v-6a1 1 0 011-1h16a1 1 0 011 1v6a1 1 0 01-1 1h-2" /><rect x="6" y="14" width="12" height="7" /></>);
export const Save = createIcon("Save", <><path d="M19 21H5a1 1 0 01-1-1V4a1 1 0 011-1h11l4 4v13a1 1 0 01-1 1z" /><path d="M17 21v-8H7v8M7 3v5h8" /></>);
export const Trash2 = createIcon("Trash2", <><path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7" /></>);
export const Pencil = createIcon("Pencil", <path d="M16.5 3.5l4 4L7 21H3v-4L16.5 3.5z" />);
export const Edit3 = createIcon("Edit3", <path d="M12 20h9M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />);
export const Eye = createIcon("Eye", <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></>);
export const EyeOff = createIcon("EyeOff", <><path d="M17.94 17.94A10.07 10.07 0 0112 19c-6.4 0-10-7-10-7a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c6.4 0 10 7 10 7a18.5 18.5 0 01-2.16 3.19M3 3l18 18" /></>);
export const Play = createSolidIcon("Play", <path d="M7 4l13 8-13 8V4z" />);
export const Send = createIcon("Send", <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />);
export const Share2 = createIcon("Share2", <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" /></>);
export const LogOut = createIcon("LogOut", <path d="M9 21H5a1 1 0 01-1-1V4a1 1 0 011-1h4M16 17l5-5-5-5M21 12H9" />);
export const Loader2 = createIcon("Loader2", <path d="M12 2a10 10 0 1010 10" />);

// Status & Feedback
export const CheckCircle2 = createIcon("CheckCircle2", <><circle cx="12" cy="12" r="9" /><path d="M8.5 12.5l2.5 2.5 4.5-5" /></>);
export const XCircle = createIcon("XCircle", <><circle cx="12" cy="12" r="9" /><path d="M9 9l6 6M15 9l-6 6" /></>);
export const AlertCircle = createIcon("AlertCircle", <><circle cx="12" cy="12" r="9" /><path d="M12 8v4M12 16h.01" /></>);
export const AlertTriangle = createIcon("AlertTriangle", <><path d="M12 3L2 20h20L12 3z" /><path d="M12 10v4M12 17h.01" /></>);
export const Info = createIcon("Info", <><circle cx="12" cy="12" r="9" /><path d="M12 16v-4M12 8h.01" /></>);
export const BadgeCheck = createSolidIcon("BadgeCheck", <path d="M12 2l2.4 2.1 3.1-.3 1.1 2.9 2.7 1.6-.6 3.1 1.6 2.7-2.2 2.2.3 3.1-2.9 1.1-1.6 2.7-3.1-.6-2.7 1.6-2.2-2.2-3.1.3-1.1-2.9-2.7-1.6.6-3.1-1.6-2.7 2.2-2.2-.3-3.1 2.9-1.1 1.6-2.7 3.1.6L12 2zm-1.2 13.2l5.2-5.2-1.4-1.4-3.8 3.8-1.8-1.8-1.4 1.4 3.2 3.2z" />);
export const Shield = createIcon("Shield", <path d="M12 2l8 4v6c0 5.5-3.8 9.7-8 10-4.2-.3-8-4.5-8-10V6l8-4z" />);
export const ShieldCheck = createIcon("ShieldCheck", <><path d="M12 2l8 4v6c0 5.5-3.8 9.7-8 10-4.2-.3-8-4.5-8-10V6l8-4z" /><path d="M8.5 12.5l2.5 2.5 4.5-5" /></>);
export const Lock = createIcon("Lock", <><rect x="5" y="11" width="14" height="10" rx="1" /><path d="M8 11V7a4 4 0 018 0v4" /></>);
export const KeyRound = createIcon("KeyRound", <><circle cx="7.5" cy="15.5" r="4.5" /><path d="M11 12l9-9M17 6l3 3" /></>);
export const Star = createSolidIcon("Star", <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />);
export const Award = createIcon("Award", <><circle cx="12" cy="8" r="5" /><path d="M8.5 12.5L7 21l5-2.5L17 21l-1.5-8.5" /></>);
export const Bell = createIcon("Bell", <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />);
export const HelpCircle = createIcon("HelpCircle", <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 015 0c0 1.8-2.5 2.2-2.5 3.5M12 16.5h.01" /></>);

// Domain & Enterprise Objects
export const Home = createIcon("Home", <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" />);
export const LayoutDashboard = createSolidIcon("LayoutDashboard", <><rect x="3" y="3" width="8" height="9" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="14" width="8" height="7" rx="1.5" /></>);
export const LayoutGrid = createSolidIcon("LayoutGrid", <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /><rect x="13" y="13" width="8" height="8" rx="1.5" /></>);
export const List = createIcon("List", <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />);
export const Layers = createIcon("Layers", <path d="M12 2L2 7l10 5 10-5-10-5zM2 12l10 5 10-5M2 17l10 5 10-5" />);
export const FolderKanban = createIcon("FolderKanban", <><path d="M3 5h6l2 2h10v12H3V5z" /><path d="M8 11v4M12 11v2M16 11v5" /></>);
export const Briefcase = createIcon("Briefcase", <><rect x="2" y="7" width="20" height="14" rx="1.5" /><path d="M8 7V4a1 1 0 011-1h6a1 1 0 011 1v3M2 12h20" /></>);
export const Building2 = createIcon("Building2", <><path d="M4 21V5a1 1 0 011-1h8a1 1 0 011 1v16M14 9h5a1 1 0 011 1v11M2 21h20M8 8h2M8 12h2M8 16h2" /></>);
export const Landmark = createIcon("Landmark", <path d="M3 21h18M4 18h16M6 18V9M10 18V9M14 18V9M18 18V9M12 3L2 8h20L12 3z" />);
export const Scale = createIcon("Scale", <path d="M12 3v18M5 7h14M5 7l-3 7h6l-3-7zM19 7l-3 7h6l-3-7zM8 21h8" />);
export const Bookmark = createIcon("Bookmark", <path d="M6 3h12v18l-6-4-6 4V3z" />);
export const BookmarkCheck = createIcon("BookmarkCheck", <><path d="M6 3h12v18l-6-4-6 4V3z" /><path d="M9.5 10.5l2 2 3.5-3.5" /></>);
export const BookOpen = createIcon("BookOpen", <path d="M2 4h7a3 3 0 013 3v13a2 2 0 00-2-2H2V4zM22 4h-7a3 3 0 00-3 3v13a2 2 0 012-2h8V4z" />);
export const GraduationCap = createIcon("GraduationCap", <path d="M22 10L12 5 2 10l10 5 10-5zM6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />);

// Files & Documents
export const FileText = createIcon("FileText", <><path d="M14 2H5a1 1 0 00-1 1v18a1 1 0 001 1h14a1 1 0 001-1V8l-6-6z" /><path d="M14 2v6h6M8 13h8M8 17h6" /></>);
export const FileBadge = createIcon("FileBadge", <><path d="M14 2H5a1 1 0 00-1 1v18a1 1 0 001 1h14a1 1 0 001-1V8l-6-6z" /><circle cx="12" cy="14" r="3" /></>);
export const FileCheck = createIcon("FileCheck", <><path d="M14 2H5a1 1 0 00-1 1v18a1 1 0 001 1h14a1 1 0 001-1V8l-6-6z" /><path d="M9 15l2 2 4-4" /></>);
export const FileCheck2 = FileCheck;
export const FileEdit = createIcon("FileEdit", <><path d="M14 2H5a1 1 0 00-1 1v18a1 1 0 001 1h14a1 1 0 001-1V8l-6-6z" /><path d="M9 16l5-5 2 2-5 5H9v-2z" /></>);
export const FilePlus2 = createIcon("FilePlus2", <><path d="M14 2H5a1 1 0 00-1 1v18a1 1 0 001 1h14a1 1 0 001-1V8l-6-6z" /><path d="M12 11v6M9 14h6" /></>);
export const FileQuestion = createIcon("FileQuestion", <><path d="M14 2H5a1 1 0 00-1 1v18a1 1 0 001 1h14a1 1 0 001-1V8l-6-6z" /><path d="M10.5 12a1.5 1.5 0 013 0c0 1-1.5 1.3-1.5 2.5M12 17h.01" /></>);

// People & Communication
export const User = createIcon("User", <><circle cx="12" cy="8" r="4" /><path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" /></>);
export const Users = createIcon("Users", <><circle cx="9" cy="8" r="3.5" /><path d="M2 20c0-3 3.1-5.5 7-5.5s7 2.5 7 5.5" /><circle cx="17" cy="9" r="2.5" /><path d="M18 14.5c2.5.4 4 2 4 4.5" /></>);
export const UserPlus = createIcon("UserPlus", <><circle cx="9" cy="8" r="4" /><path d="M2 20c0-3.3 3.1-6 7-6s7 2.7 7 6M19 8v6M16 11h6" /></>);
export const UserSearch = createIcon("UserSearch", <><circle cx="10" cy="7" r="4" /><path d="M3 20c0-3.3 3.1-6 7-6" /><circle cx="17" cy="17" r="3" /><path d="M19.5 19.5L22 22" /></>);
export const Mail = createIcon("Mail", <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 6l9 7 9-7" /></>);
export const Phone = createIcon("Phone", <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" />);
export const MessageSquare = createIcon("MessageSquare", <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" />);
export const MessageSquareDot = createIcon("MessageSquareDot", <><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h10" /><circle cx="19" cy="5" r="2.5" fill="currentColor" /></>);
export const Camera = createIcon("Camera", <><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2v11z" /><circle cx="12" cy="13" r="4" /></>);

// Finance, Analytics, Time & Location
export const CreditCard = createIcon("CreditCard", <><rect x="2" y="5" width="20" height="14" rx="1.5" /><path d="M2 10h20M6 15h4" /></>);
export const IndianRupee = createIcon("IndianRupee", <path d="M6 4h12M6 9h12M14 4c0 3.5-2.5 5-6 5l7 11" />);
export const DollarSign = createIcon("DollarSign", <path d="M12 2v20M17 6H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />);
export const BarChart3 = createSolidIcon("BarChart3", <><rect x="4" y="11" width="4" height="9" rx="1" /><rect x="10" y="6" width="4" height="14" rx="1" /><rect x="16" y="3" width="4" height="17" rx="1" /></>);
export const Activity = createIcon("Activity", <path d="M22 12h-4l-3 9-6-18-3 9H2" />);
export const TrendingDown = createIcon("TrendingDown", <path d="M23 18l-9.5-9.5-5 5L1 6M17 18h6v-6" />);
export const Clock = createIcon("Clock", <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>);
export const Calendar = createIcon("Calendar", <><rect x="3" y="5" width="18" height="16" rx="1.5" /><path d="M16 3v4M8 3v4M3 10h18" /></>);
export const MapPin = createIcon("MapPin", <><path d="M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>);
