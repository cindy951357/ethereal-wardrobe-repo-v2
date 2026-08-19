// Some locked-down containers do not expose RSS metrics. Next.js treats that
// platform limitation as fatal during build, so return a conservative value
// only when Node cannot read the metric. Normal environments use native data.
const nativeMemoryUsage = process.memoryUsage.bind(process);
const nativeRss = process.memoryUsage.rss.bind(process.memoryUsage);

function safeMemoryUsage() {
  try {
    return nativeMemoryUsage();
  } catch {
    return { rss: 0, heapTotal: 0, heapUsed: 0, external: 0, arrayBuffers: 0 };
  }
}

safeMemoryUsage.rss = function safeRss() {
  try {
    return nativeRss();
  } catch {
    return 0;
  }
};

Object.defineProperty(process, "memoryUsage", { value: safeMemoryUsage });
