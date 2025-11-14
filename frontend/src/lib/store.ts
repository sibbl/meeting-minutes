import { Store } from '@tauri-apps/plugin-store';

const store = new Store('.settings.dat');

export const getThemePreference = async (): Promise<string | null> => {
  return await store.get('theme');
};

export const setThemePreference = async (theme: string) => {
  await store.set('theme', theme);
  await store.save();
};
