# Credential-store requirements for MSAL Node

`@equinor/fusion-framework-module-msal-node` uses the optional `@azure/msal-node-extensions` package to persist the MSAL cache for the current operating-system user. The extension relies on native credential-store support; Linux environments commonly need `libsecret` and a running, unlocked desktop keyring.

This requirement applies to modes that create a persistent MSAL client with `setClientConfig` (interactive, device-code, and silent). `token_only` does not load the cache extension.

> [!NOTE]
> Headless Linux services may not have a desktop keyring. Use a deployment-supported credential store or a non-caching authentication mode rather than assuming a keyring is available.

## Linux prerequisites

Install the system development libraries required by the native credential-store dependency. Package names vary by distribution:

| Distribution | Packages |
|---|---|
| Debian or Ubuntu | `libsecret-1-0`, `libsecret-1-dev` |
| Fedora | `libsecret`, `libsecret-devel` |
| Arch Linux | `libsecret` |

For Debian or Ubuntu:

```sh
sudo apt-get update
sudo apt-get install -y libsecret-1-0 libsecret-1-dev
```

Then install the project dependencies with pnpm:

```sh
pnpm install
```

If the optional native package was present but its build did not complete, rebuild it after installing the system libraries:

```sh
pnpm rebuild @azure/msal-node-extensions
```

The OS keyring service must also be running and unlocked for the current user. This is often not true in containers, minimal Linux images, or non-interactive service accounts.

## Windows and macOS

Windows Credential Manager and macOS Keychain are the expected native credential stores. If the optional extension reports a native-module load error, verify the project uses a supported Node.js runtime and that the package's native install completed. On macOS, Xcode Command Line Tools may be needed to build native dependencies from source.

## Diagnose failures

If authentication fails while constructing the cache-backed client:

1. Confirm `@azure/msal-node-extensions` is installed as the optional dependency.
2. Confirm the OS credential store is available to the process user.
3. On Linux, install the distribution's `libsecret` runtime and development packages and ensure a keyring service is active.
4. Re-run `pnpm install` or `pnpm rebuild @azure/msal-node-extensions`.
5. For CI without an interactive keychain, use `token_only` if the pipeline supplies a token, or use an approved external credential provider.

The module reports a contextual load error when the optional extension cannot be imported. Do not log token cache contents or access tokens while diagnosing this failure.
