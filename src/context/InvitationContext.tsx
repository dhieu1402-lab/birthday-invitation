import React, { useMemo } from 'react';
import { eventConfig } from '../config/eventConfig';
import { teacherEventConfig } from '../config/teacherConfig';
import {
  InvitationContext,
  type InvitationAudience,
  type InvitationContextValue,
} from './useInvitation';

function readPersonalizedGuestName(): string | null {
  if (typeof window === 'undefined') return null;

  const params = new URLSearchParams(window.location.search);
  const raw =
    params.get('kinhmoi') ??
    params.get('ten') ??
    params.get('khach') ??
    params.get('guest');

  if (!raw) return null;

  const cleaned = raw.replace(/\s+/g, ' ').trim();
  if (!cleaned) return null;

  return cleaned.slice(0, 80);
}

interface InvitationProviderProps {
  audience?: InvitationAudience;
  children: React.ReactNode;
}

export const InvitationProvider: React.FC<InvitationProviderProps> = ({
  audience = 'default',
  children,
}) => {
  const value = useMemo<InvitationContextValue>(() => {
    const config = audience === 'teacher' ? teacherEventConfig : eventConfig;
    const guestName = readPersonalizedGuestName();

    return {
      audience,
      config,
      guestName,
    };
  }, [audience]);

  return (
    <InvitationContext.Provider value={value}>
      {children}
    </InvitationContext.Provider>
  );
};
