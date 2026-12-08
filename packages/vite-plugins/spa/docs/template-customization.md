# Customize the SPA HTML template

`fusionSpaPlugin` serves a built-in HTML template for Vite development. Pass
`PluginOptions.template` to replace it, or set `FusionTemplateEnv.bootstrap`
to choose a bootstrap module.

## Use the built-in template

The default template loads `%FUSION_SPA_BOOTSTRAP%`, sets the page title from
`%FUSION_SPA_TITLE%`, and includes the Equinor font stylesheet. The plugin
replaces these placeholders through Vite's HTML transform.

## Provide a custom template

Keep the bootstrap placeholder if the default initialization should still run:

```ts
fusionSpaPlugin({
  template: `<!doctype html>
    <html>
      <head>
        <title>%FUSION_SPA_TITLE%</title>
        <script type="module" src="%FUSION_SPA_BOOTSTRAP%"></script>
      </head>
      <body><main id="app"></main></body>
    </html>`,
  generateTemplateEnv: () => ({
    title: 'Custom app shell',
    // Include the remaining portal, MSAL, discovery, and worker settings.
  }),
});
```

A custom template replaces the built-in markup; it is responsible for a valid
document structure and for loading a bootstrap.

> [!TIP]
> **For newcomers:** Keep `%FUSION_SPA_BOOTSTRAP%` in the template when you want the
> default framework initialization to run.

## Select a custom bootstrap

`FusionTemplateEnv.bootstrap` defaults to `/@fusion-spa-bootstrap.js`. Set it
to an application-owned module when the default initialization is not
sufficient:

```ts
fusionSpaPlugin({
  generateTemplateEnv: () => ({
    title: 'Custom bootstrap',
    bootstrap: '/src/bootstrap.ts',
    // Supply the environment fields required by the custom module.
  }),
});
```

A custom bootstrap takes responsibility for framework initialization,
authentication, service discovery, portal loading, and service-worker setup.
The package root does not expose a helper API for composing those steps. The
public subpaths are `./bootstrap.js` and `./sw.js`; there is no public
`./html` subpath.

> [!NOTE]
> **For experts:** Setting a custom bootstrap changes the entry module, not just one
> initialization hook; that module owns the full startup sequence.

`templateEnvPrefix` changes the environment-variable names in the placeholders
and in `import.meta.env`. Keep the prefix and placeholder names aligned.

## Further reading

- [SPA environment configuration](configuration.md)
- [Advanced integration points](advanced-hooks.md)
- [Vite HTML handling](https://vite.dev/guide/features.html#html)
