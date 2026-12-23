import { useEffect, useState } from 'react';

export default function useStoredPreference(
  key,
  primary,
  alternate,
  getDefault
) {
  // Match the server render until browser preferences are available.
  const [value, setValue] = useState(primary);

  useEffect(() => {
    let saved;
    try {
      saved = window.localStorage.getItem(key);
    } catch {
      // Storage can be blocked by browser privacy settings.
    }
    setValue(saved === primary || saved === alternate ? saved : getDefault());
  }, [key, primary, alternate, getDefault]);

  function savePreference(next) {
    setValue(next);
    try {
      window.localStorage.setItem(key, next);
    } catch {
      // Keep the selection in memory when storage is unavailable.
    }
  }

  return [value, savePreference];
}
