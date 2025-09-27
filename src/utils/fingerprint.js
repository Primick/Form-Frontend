export async function getDeviceFP() {
  if (!window.FingerprintJS) return 'unknown-fp';
  const fp = await window.FingerprintJS.load();
  const result = await fp.get();
  return result.visitorId || 'unknown-fp';
}