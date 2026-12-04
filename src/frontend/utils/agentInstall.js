export const LIVE_AGENT_VERSION = 'v1.1.0-live.4-instant'

export const getDefaultAgentVersion = (targetOs, instance = '') =>
  targetOs === 'linux' && !String(instance).trim() ? LIVE_AGENT_VERSION : ''

export const usesLiveAgent = (targetOs, version, instance = '') => {
  const value = String(version || '').trim()
  return Boolean(getDefaultAgentVersion(targetOs, instance)) && (!value || value === LIVE_AGENT_VERSION)
}

export const getInstallVersion = (targetOs, version, instance) => {
  const value = String(version || '').trim()
  // Named instances require the upstream multi-instance installer.
  if (targetOs === 'linux' && String(instance || '').trim() && value === LIVE_AGENT_VERSION) return ''
  return value
}
