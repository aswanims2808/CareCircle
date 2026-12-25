import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_MESSAGES,
  INITIAL_REQUESTS,
  INITIAL_SENIOR,
  INITIAL_VOLUNTEERS,
} from '../data/mockData';
import type {
  ChatMessage,
  HelpRequest,
  RequestStatus,
  SeniorProfile,
  TextSize,
  UserRole,
  VolunteerProfile,
} from '../types';

interface CareCircleContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  senior: SeniorProfile;
  volunteers: VolunteerProfile[];
  currentVolunteer: VolunteerProfile;
  updateVolunteerProfile: (updates: Partial<VolunteerProfile>) => void;
  requests: HelpRequest[];
  addRequest: (
    req: Omit<
      HelpRequest,
      'id' | 'seniorId' | 'seniorName' | 'status' | 'createdAt' | 'distanceMiles'
    >
  ) => HelpRequest;
  acceptRequest: (requestId: string) => void;
  updateRequestStatus: (
    requestId: string,
    status: RequestStatus,
    postVisitSummary?: string
  ) => void;
  messages: ChatMessage[];
  sendMessage: (requestId: string, text: string) => void;
  resetDemoData: () => void;
}

const CareCircleContext = createContext<CareCircleContextValue | undefined>(
  undefined
);

const STORAGE_KEYS = {
  ROLE: 'carecircle_role',
  TEXT_SIZE: 'carecircle_text_size',
  HIGH_CONTRAST: 'carecircle_high_contrast',
  REQUESTS: 'carecircle_requests',
  VOLUNTEERS: 'carecircle_volunteers',
  MESSAGES: 'carecircle_messages',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const CareCircleProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [role, setRole] = useState<UserRole>(() =>
    loadFromStorage<UserRole>(STORAGE_KEYS.ROLE, 'senior')
  );
  const [textSize, setTextSize] = useState<TextSize>(() =>
    loadFromStorage<TextSize>(STORAGE_KEYS.TEXT_SIZE, 'normal')
  );
  const [highContrast, setHighContrast] = useState<boolean>(() =>
    loadFromStorage<boolean>(STORAGE_KEYS.HIGH_CONTRAST, false)
  );
  const [requests, setRequests] = useState<HelpRequest[]>(() =>
    loadFromStorage<HelpRequest[]>(STORAGE_KEYS.REQUESTS, INITIAL_REQUESTS)
  );
  const [volunteers, setVolunteers] = useState<VolunteerProfile[]>(() =>
    loadFromStorage<VolunteerProfile[]>(
      STORAGE_KEYS.VOLUNTEERS,
      INITIAL_VOLUNTEERS
    )
  );
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    loadFromStorage<ChatMessage[]>(STORAGE_KEYS.MESSAGES, INITIAL_MESSAGES)
  );

  // Sync accessibility preferences to <html> attributes
  useEffect(() => {
    document.documentElement.setAttribute('data-text-size', textSize);
    localStorage.setItem(STORAGE_KEYS.TEXT_SIZE, JSON.stringify(textSize));
  }, [textSize]);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-high-contrast',
      String(highContrast)
    );
    localStorage.setItem(
      STORAGE_KEYS.HIGH_CONTRAST,
      JSON.stringify(highContrast)
    );
  }, [highContrast]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ROLE, JSON.stringify(role));
  }, [role]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.VOLUNTEERS, JSON.stringify(volunteers));
  }, [volunteers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
  }, [messages]);

  const currentVolunteer = volunteers[0];
  const senior = INITIAL_SENIOR;

  const updateVolunteerProfile = (updates: Partial<VolunteerProfile>) => {
    setVolunteers((prev) =>
      prev.map((vol, idx) => (idx === 0 ? { ...vol, ...updates } : vol))
    );
  };

  const addRequest: CareCircleContextValue['addRequest'] = (req) => {
    const newReq: HelpRequest = {
      ...req,
      id: `req-${Date.now()}`,
      seniorId: senior.id,
      seniorName: senior.name,
      status: 'Open',
      distanceMiles: 1.0,
      createdAt: new Date().toISOString(),
    };
    setRequests((prev) => [newReq, ...prev]);
    return newReq;
  };

  const acceptRequest = (requestId: string) => {
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: 'Accepted',
              volunteerId: currentVolunteer.id,
              checkInCode: code,
            }
          : r
      )
    );
  };

  const updateRequestStatus = (
    requestId: string,
    status: RequestStatus,
    postVisitSummary?: string
  ) => {
    const nowTime = new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });
    const nowDateTime = new Date().toLocaleDateString([], {
      month: 'short',
      day: 'numeric',
    }) + `, ${nowTime}`;
    setRequests((prev) =>
      prev.map((r) => {
        if (r.id !== requestId) return r;
        return {
          ...r,
          status,
          checkedInAt:
            status === 'In Progress' && !r.checkedInAt
              ? nowTime
              : r.checkedInAt,
          checkedOutAt: status === 'Completed' ? nowTime : r.checkedOutAt,
          completedAt: status === 'Completed' ? nowDateTime : r.completedAt,
          postVisitSummary:
            status === 'Completed' && postVisitSummary
              ? postVisitSummary
              : r.postVisitSummary,
        };
      })
    );
  };

  const sendMessage = (requestId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      requestId,
      senderRole: role,
      senderName: role === 'senior' ? senior.name : currentVolunteer.name,
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      }),
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  const resetDemoData = () => {
    setRequests(INITIAL_REQUESTS);
    setVolunteers(INITIAL_VOLUNTEERS);
    setMessages(INITIAL_MESSAGES);
    localStorage.removeItem(STORAGE_KEYS.REQUESTS);
    localStorage.removeItem(STORAGE_KEYS.VOLUNTEERS);
    localStorage.removeItem(STORAGE_KEYS.MESSAGES);
  };

  return (
    <CareCircleContext.Provider
      value={{
        role,
        setRole,
        textSize,
        setTextSize,
        highContrast,
        setHighContrast,
        senior,
        volunteers,
        currentVolunteer,
        updateVolunteerProfile,
        requests,
        addRequest,
        acceptRequest,
        updateRequestStatus,
        messages,
        sendMessage,
        resetDemoData,
      }}
    >
      {children}
    </CareCircleContext.Provider>
  );
};

export function useCareCircle() {
  const ctx = useContext(CareCircleContext);
  if (!ctx) {
    throw new Error('useCareCircle must be used within a CareCircleProvider');
  }
  return ctx;
}
