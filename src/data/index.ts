import type { Locale, SiteText, SharedData } from './types';
import { sharedData } from './shared';
import { enText } from './en';
import { idText } from './id';

export function getShared(): SharedData {
  return sharedData;
}

export function getText(locale: Locale): SiteText {
  return locale === 'id' ? idText : enText;
}

export * from './types';
