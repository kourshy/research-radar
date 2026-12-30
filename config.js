// Research Radar — configuration of the installable app. Public values only: never put a key, token or
// password in this file (it is served to every visitor). The owner fills this in once and pushes.
window.RR_APP = {
  // Apps Script web-app deployment that serves the data API:
  //   Deploy → New deployment → ⚙ Web app → Execute as me: Me · Who has access: Anyone
  //   (run ResearchRadar_enablePwaBackend() in the script editor BEFORE creating that deployment).
  // The address ends with /exec.
  backendUrl: 'https://script.google.com/macros/s/AKfycbxhMJjPrdRwQpwJ2ccKi1c9C00eOqyrS3a6o1bAvndwohHtImg38xuhzstn_HZSkbfn/exec',

  // Google OAuth client ID used only to render "Sign in with Google". Its "Authorized JavaScript origins"
  // must contain the origin of this site (e.g. https://kourshy.github.io). The same ID must be passed to
  // ResearchRadar_enablePwaBackend() in the script — the backend accepts only tokens issued for it.
  googleClientId: '134016424882-4hpp7tu4f530vu44ng44e9kq8b3buej7.apps.googleusercontent.com'
};
