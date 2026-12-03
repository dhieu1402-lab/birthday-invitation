import { createContext, useContext } from 'react';
import { eventConfig, type EventConfig } from '../config/eventConfig';

export type InvitationAudience = 'default' | 'teacher' | 'club';

export interface InvitationContextValue {
  audience: InvitationAudience;
  config: EventConfig;
  guestName: string | null;
}

export const InvitationContext = createContext<InvitationContextValue>({
  audience: 'default',
  config: eventConfig,
  guestName: null,
});

export function useInvitation(): InvitationContextValue {
  return useContext(InvitationContext);
}
