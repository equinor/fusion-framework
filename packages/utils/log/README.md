# @equinor/fusion-log

Structured, level-filtered logging utilities for Fusion Framework applications. `@equinor/fusion-log`
provides the `ILogger` contract, a ready-made console logger, and helpers for resolving levels from
environment values.

Use it when framework code needs consistent local log output or a logger contract for dependency
injection. For application telemetry, traces, and production log export, use the framework
telemetry integration instead; `ConsoleLogger` writes to the console and is not a telemetry
transport.

```mermaid
flowchart LR
    A["Application or module"] --> B["ILogger calls"]
    B --> C["Log-level filter"]
    C --> D["ConsoleLogger"]
    D --> E["console.debug/info/warn/error"]
    B --> F["Custom ILogger implementation"]
```

## Installation

```bash
pnpm add @equinor/fusion-log
```

## Quick start

```typescript
import { ConsoleLogger, LogLevel } from '@equinor/fusion-log';

const logger = new ConsoleLogger('MyApp');
logger.level = LogLevel.Debug;

logger.debug('bootstrapping modules…');
logger.info('application ready');
logger.warn('deprecated API called');
logger.error('failed to fetch config', new Error('Invalid config'));

const router = logger.createSubLogger('Router');
router.debug('navigated to /dashboard');
```

`ConsoleLogger` formats a title prefix and sends messages to the matching console method.
Warnings and errors use bold title formatting. A sub-logger prefixes its title with the parent
title and inherits the parent's current level unless an override is passed.

> [!TIP]
> **For newcomers:** Create a `ConsoleLogger`, set its level, and create sub-loggers to identify
> which module produced a message.

## Log levels

Higher numeric values are more verbose. A logger emits messages at its configured level and all
less-verbose levels.

| Level | Value | Meaning |
|---|---:|---|
| `None` | 0 | Disable logging. |
| `Error` | 1 | An operation failed. |
| `Warning` | 2 | Something unexpected may need investigation. |
| `Info` | 3 | Routine operational confirmation. |
| `Debug` | 4 | Development diagnostics. |

### Configure from `FUSION_LOG_LEVEL`

`defaultLogLevel` is computed once at module load:

1. A parsable `FUSION_LOG_LEVEL` value is used.
2. If the variable is invalid and `NODE_ENV` is `development`, the fallback is `Debug`.
3. If the variable is absent or invalid outside development, the fallback is `Error`.

The value may be a numeric level (`0`–`4`), a numeric string, or a case-insensitive enum name:

```sh
FUSION_LOG_LEVEL=4
# or
FUSION_LOG_LEVEL=debug
```

Set the environment value before loading the module. Bundlers may replace `process.env` values at
build time.

Use `resolveLogLevel()` to validate a runtime setting:

```typescript
import { resolveLogLevel } from '@equinor/fusion-log';

logger.level = resolveLogLevel(process.env.MY_LOG_LEVEL ?? 'error');
```

## Child loggers

Pass a title, optional subtitle, and optional level override to `createSubLogger()`:

```typescript
const auth = logger.createSubLogger('Auth');
auth.info('token refreshed');

const quiet = logger.createSubLogger('Poller', undefined, LogLevel.Error);
quiet.info('suppressed at Error level');
```

The output title combines the parent and child titles with `::`; the child's subtitle defaults to
the parent's subtitle.

## Implement a custom destination

The public API exports the `ILogger` interface, not the internal abstract `Logger` base class.
Implement the interface directly when you need a test spy, in-memory sink, or another destination:

```typescript
import { type ILogger, LogLevel } from '@equinor/fusion-log';

class NoopLogger implements ILogger {
  level: LogLevel = LogLevel.None;
  debug(..._msg: unknown[]): void {}
  info(..._msg: unknown[]): void {}
  warn(..._msg: unknown[]): void {}
  error(..._msg: unknown[]): void {}
  createSubLogger(): ILogger { return this; }
}
```

`ILogger` defines `level`, `debug`, `info`, `warn`, `error`, and `createSubLogger`. Implementations
choose the arguments and behavior of their child logger.

## Public exports

| Export | Purpose |
|---|---|
| `ConsoleLogger` | Console-backed implementation with title and sub-logger support. |
| `ILogger` | Logger contract for dependency injection and custom destinations. |
| `LogLevel` | Numeric severity enum. |
| `defaultLogLevel` | Level resolved once from environment at module load. |
| `resolveLogLevel(value)` | Parse a number or string into a `LogLevel`. |
| `version` | Package version string. |

The package exposes these from the root entry point, `@equinor/fusion-log`.

> [!NOTE]
> **For experts:** `defaultLogLevel` is resolved once when the module loads. Use `resolveLogLevel`
> when you need to parse a value at runtime.

## FAQ

### Which levels are available?

`None` (0), `Error` (1), `Warning` (2), `Info` (3), and `Debug` (4). A logger set to a level
emits that level and less-verbose levels.

### What does `defaultLogLevel` use?

It reads `FUSION_LOG_LEVEL` at module load. An invalid value falls back to `Debug` only when
`NODE_ENV=development`; otherwise the fallback is `Error`.

### Can `resolveLogLevel()` parse aliases such as `"warn"`?

It accepts numeric values, numeric strings, and case-insensitive enum member names. Use `"Warning"`
for the warning level; unknown names throw.

### How do I add a child logger?

Call `createSubLogger(title, subtitle?, logLevel?)`. `ConsoleLogger` inherits the current parent
level unless the optional level is provided.

## Further reading

- [Observable state and RxJS integration](../observable/README.md)
- [Query lifecycle events](../query/docs/observables-and-events.md)
