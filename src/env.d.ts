/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  readonly PUBLIC_CV_URL?: string;
  readonly PUBLIC_CV_URL_ID?: string;
  readonly PUBLIC_CV_URL_EN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
