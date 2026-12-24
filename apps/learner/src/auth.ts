import { createClient } from '@supabase/supabase-js';
import { Platform, AppState } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import { authStorage } from './auth-storage';
WebBrowser.maybeCompleteAuthSession();
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
export const configured = Boolean(url && key);
export const supabase = configured
  ? createClient(url!, key!, {
      auth: {
        storage: authStorage,
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: Platform.OS === 'web',
        flowType: 'pkce',
      },
    })
  : null;
export const redirectTo = () =>
  Platform.OS === 'web'
    ? `${window.location.origin}/?account=1`
    : Linking.createURL('auth/callback', { scheme: 'bubrolinguo' });
if (Platform.OS !== 'web')
  AppState.addEventListener('change', (state) => {
    if (state === 'active') supabase?.auth.startAutoRefresh();
    else supabase?.auth.stopAutoRefresh();
  });
export async function handleCallback(url: string) {
  const parsed = new URL(url);
  const code = parsed.searchParams.get('code');
  if (code) {
    const { error } = await supabase!.auth.exchangeCodeForSession(code);
    if (error) throw error;
  }
}
export async function signInGoogle() {
  if (!supabase) throw new Error('Backend configuration missing');
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: redirectTo(), skipBrowserRedirect: Platform.OS !== 'web' },
  });
  if (error) throw error;
  if (Platform.OS !== 'web' && data.url) {
    const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo());
    if (result.type === 'success') await handleCallback(result.url);
  }
}
