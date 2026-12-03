import React, { useMemo } from 'react';
import { eventConfig, type EventConfig } from '../config/eventConfig';
import { clubEventConfig } from '../config/clubConfig';
import {
  teacherEventConfig,
  teacherPersonalizedOverrides,
} from '../config/teacherConfig';
import {
  InvitationContext,
  type InvitationAudience,
  type InvitationContextValue,
} from './useInvitation';

function cleanQueryParam(value: string | null, maxLength: number): string | null {
  if (!value) return null;
  const cleaned = value.replace(/\s+/g, ' ').trim();
  return cleaned ? cleaned.slice(0, maxLength) : null;
}

function readPersonalizedParams(): { guestName: string | null; explicitPronoun: string | null } {
  if (typeof window === 'undefined') {
    return { guestName: null, explicitPronoun: null };
  }

  const params = new URLSearchParams(window.location.search);
  const guestName = cleanQueryParam(
    params.get('kinhmoi') ??
      params.get('ten') ??
      params.get('khach') ??
      params.get('guest'),
    80
  );
  const explicitPronoun = cleanQueryParam(
    params.get('xungho') ?? params.get('danhxung'),
    24
  );

  return { guestName, explicitPronoun };
}

function resolveGuestPronoun(
  audience: InvitationAudience,
  guestName: string | null,
  explicitPronoun: string | null,
  defaultSalutation: string
): string {
  if (explicitPronoun) return explicitPronoun;
  if (!guestName) return defaultSalutation;

  if (audience === 'teacher') {
    if (/^cô(?:\s|$)/iu.test(guestName)) return 'Cô';
    return 'Thầy';
  }

  if (/^anh(?:\s|$)/iu.test(guestName)) return 'Anh';
  if (/^chị(?:\s|$)/iu.test(guestName)) return 'Chị';
  if (/^bạn(?:\s|$)/iu.test(guestName)) return 'Bạn';
  if (/^em(?:\s|$)/iu.test(guestName)) return 'Em';
  return guestName;
}

function replaceGuestTokens(
  text: string,
  guestDisplay: string,
  guestPronoun: string
): string {
  return text
    .replaceAll('{guest}', guestDisplay)
    .replaceAll('{guestUpper}', guestDisplay.toLocaleUpperCase('vi-VN'))
    .replaceAll('{pronoun}', guestPronoun)
    .replaceAll('{pronounUpper}', guestPronoun.toLocaleUpperCase('vi-VN'));
}

function applyGuestPersonalization(
  baseConfig: EventConfig,
  guestDisplay: string,
  guestPronoun: string
): EventConfig {
  const fmt = (text: string) => replaceGuestTokens(text, guestDisplay, guestPronoun);

  return {
    ...baseConfig,
    envelope: {
      ...baseConfig.envelope,
      cardSubtitle: fmt(baseConfig.envelope.cardSubtitle),
      hintText: fmt(baseConfig.envelope.hintText),
    },
    event: {
      ...baseConfig.event,
      dateSubtitle: fmt(baseConfig.event.dateSubtitle),
      sectionSubtitle: fmt(baseConfig.event.sectionSubtitle),
    },
    invitation: {
      ...baseConfig.invitation,
      body: fmt(baseConfig.invitation.body),
      subText: fmt(baseConfig.invitation.subText),
    },
    countdown: {
      ...baseConfig.countdown,
      activeMessage: fmt(baseConfig.countdown.activeMessage),
      bannerNote: fmt(baseConfig.countdown.bannerNote),
    },
    rsvp: {
      ...baseConfig.rsvp,
      description: fmt(baseConfig.rsvp.description),
      nameRequiredError: fmt(baseConfig.rsvp.nameRequiredError),
      successMessages: {
        yes: fmt(baseConfig.rsvp.successMessages.yes),
        maybe: fmt(baseConfig.rsvp.successMessages.maybe),
        no: fmt(baseConfig.rsvp.successMessages.no),
      },
    },
    thanks: {
      ...baseConfig.thanks,
      title: fmt(baseConfig.thanks.title),
      message: fmt(baseConfig.thanks.message),
      subMessage: fmt(baseConfig.thanks.subMessage),
    },
  };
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
    const rawBaseConfig =
      audience === 'teacher'
        ? teacherEventConfig
        : audience === 'club'
          ? clubEventConfig
          : eventConfig;
    const { guestName, explicitPronoun } = readPersonalizedParams();
    const baseConfig: EventConfig =
      audience === 'teacher' && guestName
        ? {
            ...rawBaseConfig,
            invitation: {
              ...rawBaseConfig.invitation,
              ...teacherPersonalizedOverrides.invitation,
            },
            countdown: {
              ...rawBaseConfig.countdown,
              ...teacherPersonalizedOverrides.countdown,
            },
            thanks: {
              ...rawBaseConfig.thanks,
              ...teacherPersonalizedOverrides.thanks,
            },
          }
        : rawBaseConfig;
    const defaultSalutation =
      audience === 'teacher'
        ? 'quý\u00A0Thầy/Cô'
        : audience === 'club'
          ? 'Quý\u00A0CLB'
          : 'Anh/Chị';
    const guestDisplay = guestName ?? defaultSalutation;
    const guestPronoun = resolveGuestPronoun(
      audience,
      guestName,
      explicitPronoun,
      defaultSalutation
    );
    const config = applyGuestPersonalization(baseConfig, guestDisplay, guestPronoun);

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
