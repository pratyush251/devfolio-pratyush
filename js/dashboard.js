export function initDashboard() {
  const geminiLatencyEl = document.getElementById('geminiLatency');
  const tokenThroughputEl = document.getElementById('tokenThroughput');
  const apiSuccessEl = document.getElementById('apiSuccess');

  if (geminiLatencyEl && tokenThroughputEl && apiSuccessEl) {
    function updatePerformanceStats() {
      const latency = 60 + Math.floor(Math.random() * 40);
      const throughput = 110 + Math.floor(Math.random() * 30);
      const successRate = (99.95 + Math.random() * 0.04).toFixed(2);

      geminiLatencyEl.textContent = `${latency} ms`;
      tokenThroughputEl.textContent = `${throughput} tok/s`;
      apiSuccessEl.textContent = `${successRate} %`;
    }
    updatePerformanceStats();
    setInterval(updatePerformanceStats, 3000);
  }
}
