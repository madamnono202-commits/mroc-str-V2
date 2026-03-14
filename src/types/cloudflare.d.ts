// Extend CloudflareEnv with custom R2 bucket binding
declare global {
  interface CloudflareEnv {
    IMAGES_BUCKET?: R2Bucket;
  }
}

export {};
