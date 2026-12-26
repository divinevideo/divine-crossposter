// ABOUTME: Type-level guard that the Worker source program has no Node.js globals.
// ABOUTME: Each @ts-expect-error turns into a tsc error if Node types leak into that program.

// wrangler.toml enables no nodejs_compat flag, so these throw ReferenceError in workerd.
// @ts-expect-error Buffer is a Node.js global
void Buffer
// @ts-expect-error process is a Node.js global
void process
// @ts-expect-error require is a Node.js global
void require

export {}
