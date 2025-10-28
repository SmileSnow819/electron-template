/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly MAIN_VITE_FRONTEND_ADDRESS: string
  readonly MAIN_VITE_BACKEND_ADDRESS: string
  readonly RENDERER_VITE_AUTHOR_NAME: string
  readonly RENDERER_VITE_AUTHOR_EMAIL: string
  readonly RENDERER_VITE_AUTHOR_GITHUB: string
  readonly RENDERER_VITE_HELP_URL: string
  readonly RENDERER_VITE_ISSUE_URL: string
  // more env variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
