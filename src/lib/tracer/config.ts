export interface TracerConfig {
  enabled: boolean;
  batchSize: number;        // flush after N events
  flushInterval: number;    // flush every N ms
  transport: 'console' | 'cloudflare-d1';
  trackScroll: boolean;
  trackSectionViews: boolean;
  trackFormInteractions: boolean;
  trackToolUsage: boolean;
  sampleRate: number;       // 0-1, for future load control
}

const DEFAULT_CONFIG: TracerConfig = {
  enabled: true,
  batchSize: 10,
  flushInterval: 5000,
  transport: 'console',     // ← CHANGE THIS ONE LINE to 'cloudflare-d1'
  trackScroll: false,       // too noisy
  trackSectionViews: true,
  trackFormInteractions: true,
  trackToolUsage: true,
  sampleRate: 1.0,
};

class ConfigManager {
  private config: TracerConfig;

  constructor() {
    this.config = { ...DEFAULT_CONFIG };
  }

  get(): TracerConfig {
    return { ...this.config };
  }

  update(partial: Partial<TracerConfig>): void {
    this.config = { ...this.config, ...partial };
  }

  reset(): void {
    this.config = { ...DEFAULT_CONFIG };
  }
}

// Singleton
let instance: ConfigManager | null = null;

export function getTracerConfig(): TracerConfig {
  if (!instance) {
    instance = new ConfigManager();
  }
  return instance.get();
}

export function updateTracerConfig(partial: Partial<TracerConfig>): void {
  if (!instance) {
    instance = new ConfigManager();
  }
  instance.update(partial);
}

export function resetTracerConfig(): void {
  if (!instance) {
    instance = new ConfigManager();
  }
  instance.reset();
}
