/*
 * Inline SVG icons.
 *
 * These replace the Font Awesome CDN stylesheet: no extra network request,
 * no flash of missing glyphs, and the colour follows `currentColor` so the
 * icons inherit whatever the surrounding CSS sets.
 */

const strokeProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
  focusable: "false",
};

const brandProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": "true",
  focusable: "false",
};

export function IconHome() {
  return (
    <svg {...strokeProps}>
      <path d="M3 9.75 12 3l9 6.75V20a1 1 0 0 1-1 1h-5v-6.5H9V21H4a1 1 0 0 1-1-1z" />
    </svg>
  );
}

export function IconFile() {
  return (
    <svg {...strokeProps}>
      <path d="M14 2.75H6.5A1.75 1.75 0 0 0 4.75 4.5v15A1.75 1.75 0 0 0 6.5 21.25h11a1.75 1.75 0 0 0 1.75-1.75V8z" />
      <path d="M14 2.75V8h5.25" />
      <path d="M8.5 13h7M8.5 17h4.5" />
    </svg>
  );
}

export function IconMonitor() {
  return (
    <svg {...strokeProps}>
      <rect x="2.75" y="3.75" width="18.5" height="13" rx="1.75" />
      <path d="M8.5 20.25h7M12 16.75v3.5" />
    </svg>
  );
}

export function IconSmile() {
  return (
    <svg {...strokeProps} width={18} height={18}>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M8.5 14.25a4.5 4.5 0 0 0 7 0" />
      <path d="M9 9.75h.01M15 9.75h.01" />
    </svg>
  );
}

export function IconLinkedIn() {
  return (
    <svg {...brandProps}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14M7.12 20.45H3.55V9h3.57zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0" />
    </svg>
  );
}

export function IconGitHub() {
  return (
    <svg {...brandProps}>
      <path d="M12 .3a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .3" />
    </svg>
  );
}

export function IconFacebook() {
  return (
    <svg {...brandProps}>
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07" />
    </svg>
  );
}
