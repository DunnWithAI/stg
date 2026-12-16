export default {
  worker: {
    name: 'stg-calendar',
    entrypoint: './production/index.mjs',
    compatibilityDate: '2026-12-15',
    workersDev: false,
    previewUrls: false,
    observability: {
      enabled: true,
      logs: { enabled: true, headSamplingRate: 0.1 },
      traces: { enabled: true, headSamplingRate: 0.01 },
    },
  },
}
