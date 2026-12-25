import type { Locale, UserProfile } from '../types';

/**
 * Integration seam for Fteen authentication.
 *
 * When porting this isolated frontend into the main Alwakil repository,
 * replace `signInWithGoogle` and `signOutSession` with the existing
 * Google OAuth / session handlers verbatim. No UI component calls
 * provider APIs directly.
 */
export const authAdapter = {
  async signInWithGoogle(locale: Locale): Promise<UserProfile> {
    await new Promise((resolve) => setTimeout(resolve, 260));
    return {
      id: 'usr-local-preview',
      name: locale === 'ar' ? 'أحمد السالم' : 'Alex Mercer',
      email: 'alex@fteen.app',
      role: locale === 'ar' ? 'المنتج والإدارة' : 'Product & management',
      provider: 'google',
      initials: locale === 'ar' ? 'أس' : 'AM',
      connectedAt: new Date().toISOString(),
      onboardingCompleted: false,
    };
  },

  async signOutSession(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 120));
  },
};
