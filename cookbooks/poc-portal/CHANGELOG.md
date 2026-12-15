# poc-portal

## 1.1.131-next.0

### Patch Changes

- Updated dependencies [0f4a50a]
  - @equinor/fusion-framework@9.1.5-next.0
  - @equinor/fusion-framework-cli@15.9.0-next.2
  - @equinor/fusion-framework-react-app@14.5.0-next.2
  - @equinor/fusion-framework-module-app@8.4.0-next.2
  - @equinor/fusion-framework-module-service-discovery@10.3.4-next.0
  - @equinor/fusion-framework-react@9.0.7-next.0
  - @equinor/fusion-framework-module-msal@12.1.3-next.0
  - @equinor/fusion-framework-module-http@9.0.1-next.0

## 1.1.128-next.0

### Patch Changes

- Updated dependencies [0f31d32]
  - @equinor/fusion-framework-cli@15.9.0-next.1
  - @equinor/fusion-framework-module-app@8.4.0-next.1
  - @equinor/fusion-framework-react-app@14.5.0-next.1

## 1.1.130

### Patch Changes

- Updated dependencies [5a41e0c]
  - @equinor/fusion-framework@9.1.4
  - @equinor/fusion-framework-cli@15.8.6
  - @equinor/fusion-framework-react-app@14.4.4

## 1.1.129

### Patch Changes

- @equinor/fusion-framework-cli@15.8.5
  - @equinor/fusion-framework-react-app@14.4.3

## 1.1.128

### Patch Changes

- Updated dependencies [11527ee]
- Updated dependencies [11527ee]
- Updated dependencies [a9c9dfa]
- Updated dependencies [5f6fc9f]
  - @equinor/fusion-framework-cli@15.8.4
  - @equinor/fusion-framework-module-msal@12.1.2
  - @equinor/fusion-framework-react-app@14.4.3
  - @equinor/fusion-framework@9.1.3
  - @equinor/fusion-framework-module-app@8.3.2
  - @equinor/fusion-framework-module-service-discovery@10.3.3

## 1.1.127-next.0

### Patch Changes

- aaf4280: Internal: make the cookbook type-check on its own. `rootDir` now includes `app.config.ts`, and the bootloader uses the current module APIs: `configureMsal` takes a configure callback, and the removed `ModulesConfigurator.logger` setting is gone.
  
  refs equinor/fusion-core-tasks#1626
- Updated dependencies [29a3609]
- Updated dependencies [a86a017]
- Updated dependencies [b1b2c06]
  - @equinor/fusion-framework-cli@15.9.0-next.0
  - @equinor/fusion-framework-module-app@8.4.0-next.0
  - @equinor/fusion-framework-react-app@14.5.0-next.0
  - @equinor/fusion-framework-react@9.0.6

## 1.1.127

### Patch Changes

- @equinor/fusion-framework-cli@15.8.3
  - @equinor/fusion-framework-react-app@14.4.2

## 1.1.126

### Patch Changes

- Updated dependencies [bcbb145]
- Updated dependencies [0bacd0f]
- Updated dependencies [b344e3f]
- Updated dependencies [f317616]
  - @equinor/fusion-framework-cli@15.8.2
  - @equinor/fusion-framework-module-http@9.0.0
  - @equinor/fusion-framework-react-app@14.4.2
  - @equinor/fusion-framework@9.1.2
  - @equinor/fusion-framework-module-app@8.3.1
  - @equinor/fusion-framework-module-service-discovery@10.3.2

## 1.1.125

### Patch Changes

- Updated dependencies [4b55aa3]
- Updated dependencies [de95578]
  - @equinor/fusion-framework-cli@15.8.1
  - @equinor/fusion-framework@9.1.1
  - @equinor/fusion-framework-module@6.2.1
  - @equinor/fusion-framework-module-app@8.3.1
  - @equinor/fusion-framework-module-http@8.1.6
  - @equinor/fusion-framework-module-msal@12.1.1
  - @equinor/fusion-framework-module-service-discovery@10.3.1
  - @equinor/fusion-framework-react@9.0.6
  - @equinor/fusion-framework-react-app@14.4.1

## 1.1.124

### Patch Changes

- Updated dependencies [4573615]
- Updated dependencies [04e3f7c]
  - @equinor/fusion-framework-cli@15.8.0
  - @equinor/fusion-framework-react-app@14.4.0

## 1.1.123

### Patch Changes

- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
- Updated dependencies [e5180fc]
  - @equinor/fusion-framework@9.1.0
  - @equinor/fusion-framework-module-app@8.3.0
  - @equinor/fusion-framework-module-http@8.1.5
  - @equinor/fusion-framework-module-msal@12.1.0
  - @equinor/fusion-framework-module-service-discovery@10.3.0
  - @equinor/fusion-framework-module@6.2.0
  - @equinor/fusion-framework-react-app@14.3.9
  - @equinor/fusion-framework-cli@15.7.3
  - @equinor/fusion-framework-react@9.0.5

## 1.1.123-next.0

### Patch Changes

- b4c32d1: Internal: rebase the `next` pre-release line onto `main` after the stable release, so the `next` tag republishes these packages with the changes released on `latest`.
- Updated dependencies [daa0612]
- Updated dependencies [b4c32d1]
  - @equinor/fusion-framework@9.1.0-next.3
  - @equinor/fusion-framework-cli@15.7.3-next.0
  - @equinor/fusion-framework-module@6.2.0-next.1
  - @equinor/fusion-framework-module-app@8.3.0-next.1
  - @equinor/fusion-framework-module-http@8.1.5-next.1
  - @equinor/fusion-framework-module-msal@12.1.0-next.1
  - @equinor/fusion-framework-module-service-discovery@10.3.0-next.2
  - @equinor/fusion-framework-react@9.0.5-next.1
  - @equinor/fusion-framework-react-app@14.3.9-next.0

## 1.1.122

### Patch Changes

- b5a3976: Internal: remove the unused `is-mergeable-object` dependency, which was only needed by the CLI's former `deepmerge` dependency.
- Updated dependencies [26bce27]
- Updated dependencies [b5a3976]
- Updated dependencies [dd82e2f]
  - @equinor/fusion-framework-cli@15.7.2
  - @equinor/fusion-framework-react-app@14.3.8
  - @equinor/fusion-framework@9.0.7

## 1.1.122-next.2

### Patch Changes

- Updated dependencies [a27f40f]
  - @equinor/fusion-framework-module-service-discovery@10.3.0-next.1
  - @equinor/fusion-framework-cli@15.7.2-next.2
  - @equinor/fusion-framework@9.1.0-next.2
  - @equinor/fusion-framework-react-app@14.3.8-next.2

## 1.1.122-next.1

### Patch Changes

- @equinor/fusion-framework@9.1.0-next.1
  - @equinor/fusion-framework-react-app@14.3.8-next.1
  - @equinor/fusion-framework-cli@15.7.2-next.1

## 1.1.122-next.0

### Patch Changes

- Updated dependencies [6d7f155]
- Updated dependencies [f150ff4]
- Updated dependencies [d8b1f10]
- Updated dependencies [f150ff4]
- Updated dependencies [f150ff4]
- Updated dependencies [f150ff4]
- Updated dependencies [6d7f155]
- Updated dependencies [ef9d5f3]
  - @equinor/fusion-framework@9.1.0-next.0
  - @equinor/fusion-framework-module-app@8.3.0-next.0
  - @equinor/fusion-framework-module-http@8.1.5-next.0
  - @equinor/fusion-framework-module-msal@12.1.0-next.0
  - @equinor/fusion-framework-module-service-discovery@10.3.0-next.0
  - @equinor/fusion-framework-module@6.2.0-next.0
  - @equinor/fusion-framework-react-app@14.3.8-next.0
  - @equinor/fusion-framework-react@9.0.5-next.0
  - @equinor/fusion-framework-cli@15.7.2-next.0

## 1.1.121

### Patch Changes

- @equinor/fusion-framework@9.0.6
  - @equinor/fusion-framework-react-app@14.3.7
  - @equinor/fusion-framework-cli@15.7.1

## 1.1.120

### Patch Changes

- Updated dependencies [df90ccb]
  - @equinor/fusion-framework-cli@15.7.0
  - @equinor/fusion-framework-react-app@14.3.6

## 1.1.119

### Patch Changes

- @equinor/fusion-framework-react-app@14.3.6
  - @equinor/fusion-framework-cli@15.6.3

## 1.1.118

### Patch Changes

- 79014cd: Internal: centralize direct React runtime and type dependencies in a shared workspace
  catalog. Pin React and React DOM to the same 19.3.1 runtime version to prevent
  incompatible resolutions. Consumer-facing peer dependency ranges are unchanged.
- Updated dependencies [72f0bdc]
- Updated dependencies [79014cd]
- Updated dependencies [1aeab73]
  - @equinor/fusion-framework-module-app@8.2.2
  - @equinor/fusion-framework-react@9.0.4
  - @equinor/fusion-framework-react-app@14.3.5
  - @equinor/fusion-framework-cli@15.6.2
  - @equinor/fusion-framework@9.0.5
  - @equinor/fusion-framework-module-http@8.1.4
  - @equinor/fusion-framework-module@6.1.6

## 1.1.117

### Patch Changes

- @equinor/fusion-framework-cli@15.6.1
  - @equinor/fusion-framework-react-app@14.3.4

## 1.1.116

### Patch Changes

- Updated dependencies [df4548d]
  - @equinor/fusion-framework-cli@15.6.0
  - @equinor/fusion-framework-react-app@14.3.4

## 1.1.115

### Patch Changes

- Updated dependencies [f858a7d]
- Updated dependencies [f858a7d]
- Updated dependencies [f858a7d]
- Updated dependencies [f858a7d]
  - @equinor/fusion-framework-cli@15.5.4
  - @equinor/fusion-framework-module-service-discovery@10.2.0
  - @equinor/fusion-framework@9.0.4
  - @equinor/fusion-framework-react-app@14.3.4

## 1.1.114

### Patch Changes

- Updated dependencies [a23ec8a]
  - @equinor/fusion-framework-cli@15.5.3
  - @equinor/fusion-framework-react-app@14.3.3
  - @equinor/fusion-framework@9.0.3

## 1.1.113

### Patch Changes

- 0d1e372: Declare `"type": "module"` to match the framework packages.
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
- Updated dependencies [0d1e372]
  - @equinor/fusion-framework@9.0.2
  - @equinor/fusion-framework-module-app@8.2.1
  - @equinor/fusion-framework-module-msal@12.0.1
  - @equinor/fusion-framework-module-service-discovery@10.1.2
  - @equinor/fusion-framework-react@9.0.3
  - @equinor/fusion-framework-module-http@8.1.3
  - @equinor/fusion-framework-react-app@14.3.2
  - @equinor/fusion-framework-cli@15.5.2
  - @equinor/fusion-framework-module@6.1.5

## 1.1.112

### Patch Changes

- @equinor/fusion-framework-cli@15.5.1
  - @equinor/fusion-framework-react-app@14.3.1

## 1.1.111

### Patch Changes

- Updated dependencies [efdf820]
- Updated dependencies [9258fb1]
- Updated dependencies [efdf820]
  - @equinor/fusion-framework-react-app@14.3.1
  - @equinor/fusion-framework-cli@15.5.0

## 1.1.110

### Patch Changes

- @equinor/fusion-framework-react-app@14.3.0
  - @equinor/fusion-framework-cli@15.4.2

## 1.1.109

### Patch Changes

- Updated dependencies [43bc1f0]
- Updated dependencies [e1fab9c]
  - @equinor/fusion-framework@9.0.1
  - @equinor/fusion-framework-react-app@14.3.0
  - @equinor/fusion-framework-cli@15.4.1

## 1.1.108

### Patch Changes

- Updated dependencies [c1924f9]
- Updated dependencies [c1924f9]
- Updated dependencies [c1924f9]
  - @equinor/fusion-framework-cli@15.4.0
  - @equinor/fusion-framework@9.0.0
  - @equinor/fusion-framework-module-msal@12.0.0
  - @equinor/fusion-framework-module-app@8.2.0
  - @equinor/fusion-framework-react-app@14.2.2
  - @equinor/fusion-framework-react@9.0.2
  - @equinor/fusion-framework-module-http@8.1.2

## 1.1.107

### Patch Changes

- Updated dependencies [f0e9cc0]
  - @equinor/fusion-framework-react-app@14.2.1
  - @equinor/fusion-framework-cli@15.3.6
  - @equinor/fusion-framework@8.1.4

## 1.1.106

### Patch Changes

- Updated dependencies [e54d1ef]
- Updated dependencies [68a4439]
- Updated dependencies [e54d1ef]
  - @equinor/fusion-framework-module-app@8.2.0
  - @equinor/fusion-framework-module-msal@11.0.3
  - @equinor/fusion-framework-react-app@14.2.0
  - @equinor/fusion-framework-cli@15.3.5
  - @equinor/fusion-framework@8.1.3

## 1.1.105

### Patch Changes

- Updated dependencies [f7fceec]
- Updated dependencies [929b52c]
- Updated dependencies [9a9f107]
  - @equinor/fusion-framework-cli@15.3.4
  - @equinor/fusion-framework-module-app@8.1.2
  - @equinor/fusion-framework-react-app@14.1.3

## 1.1.104

### Patch Changes

- Updated dependencies [e3555f9]
  - @equinor/fusion-framework-cli@15.3.3
  - @equinor/fusion-framework-react-app@14.1.2

## 1.1.103

### Patch Changes

- 63a2f54: Internal: bump `@vitejs/plugin-react` from `6.0.5` to `6.1.1`.
- Updated dependencies [086fec5]
- Updated dependencies [98ff08c]
- Updated dependencies [9fc39ae]
- Updated dependencies [b5c6737]
- Updated dependencies [3acf1f7]
- Updated dependencies [86346d6]
  - @equinor/fusion-framework-cli@15.3.2
  - @equinor/fusion-framework-module-msal@11.0.2
  - @equinor/fusion-framework@8.1.2
  - @equinor/fusion-framework-react-app@14.1.2

## 1.1.102

### Patch Changes

- Updated dependencies [d04e564]
  - @equinor/fusion-framework-cli@15.3.1
  - @equinor/fusion-framework@8.1.1
  - @equinor/fusion-framework-module-app@8.1.1
  - @equinor/fusion-framework-module-http@8.1.1
  - @equinor/fusion-framework-module@6.1.4
  - @equinor/fusion-framework-module-msal@11.0.1
  - @equinor/fusion-framework-module-service-discovery@10.1.1
  - @equinor/fusion-framework-react-app@14.1.1
  - @equinor/fusion-framework-react@9.0.1

## 1.1.101

### Patch Changes

- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
- Updated dependencies [f663b46]
  - @equinor/fusion-framework-cli@15.3.0
  - @equinor/fusion-framework@8.1.0
  - @equinor/fusion-framework-module-service-discovery@10.1.0
  - @equinor/fusion-framework-module-msal@11.0.0
  - @equinor/fusion-framework-module-app@8.1.0
  - @equinor/fusion-framework-module-http@8.1.0
  - @equinor/fusion-framework-module@6.1.3
  - @equinor/fusion-framework-react-app@14.1.0
  - @equinor/fusion-framework-react@9.0.0

## 1.1.100

### Patch Changes

- @equinor/fusion-framework-react-app@14.0.3
  - @equinor/fusion-framework-cli@15.2.11
  - @equinor/fusion-framework@8.0.16

## 1.1.99

### Patch Changes

- Updated dependencies [4a00a7a]
  - @equinor/fusion-framework-module-app@8.0.5
  - @equinor/fusion-framework-react-app@14.0.2
  - @equinor/fusion-framework-cli@15.2.10

## 1.1.98

### Patch Changes

- @equinor/fusion-framework-cli@15.2.9

## 1.1.97

### Patch Changes

- @equinor/fusion-framework-cli@15.2.8

## 1.1.96

### Patch Changes

- @equinor/fusion-framework@8.0.15
- @equinor/fusion-framework-cli@15.2.7
- @equinor/fusion-framework-react-app@14.0.1

## 1.1.95

### Patch Changes

- @equinor/fusion-framework-cli@15.2.6

## 1.1.94

### Patch Changes

- @equinor/fusion-framework-cli@15.2.5
- @equinor/fusion-framework@8.0.14
- @equinor/fusion-framework-react-app@14.0.0

## 1.1.93

### Patch Changes

- Updated dependencies [b92698d]
- Updated dependencies [b92698d]
- Updated dependencies [0d9d876]
  - @equinor/fusion-framework-module@6.1.2
  - @equinor/fusion-framework-react-app@13.0.0
  - @equinor/fusion-framework-cli@15.2.4
  - @equinor/fusion-framework@8.0.13

## 1.1.92

### Patch Changes

- Updated dependencies [de2b4fb]
  - @equinor/fusion-framework-module-app@8.0.4
  - @equinor/fusion-framework-module-http@8.0.5
  - @equinor/fusion-framework-cli@15.2.3
  - @equinor/fusion-framework-react-app@12.0.5
  - @equinor/fusion-framework@8.0.12

## 1.1.91

### Patch Changes

- Updated dependencies [3dcaae6]
- Updated dependencies [642c3b2]
  - @equinor/fusion-framework-cli@15.2.2
  - @equinor/fusion-framework-react-app@12.0.4

## 1.1.90

### Patch Changes

- 80c3e4a: Internal: resolve `fusion-lint` warnings across `AppList.tsx`, `Framework.tsx`, and `portal/bootloader.ts`; minor `vite.config.server.ts` adjustment. No behavior change.
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
- Updated dependencies [80c3e4a]
  - @equinor/fusion-framework-cli@15.2.1
  - @equinor/fusion-framework@8.0.11
  - @equinor/fusion-framework-module-app@8.0.3
  - @equinor/fusion-framework-module-http@8.0.4
  - @equinor/fusion-framework-module-msal@10.0.2
  - @equinor/fusion-framework-module-service-discovery@10.0.2
  - @equinor/fusion-framework-module@6.1.1
  - @equinor/fusion-framework-react-app@12.0.3
  - @equinor/fusion-framework-react@8.0.1

## 1.1.89

### Patch Changes

- Updated dependencies [98d8f08]
  - @equinor/fusion-framework-cli@15.2.0
  - @equinor/fusion-framework-react-app@12.0.2

## 1.1.88

### Patch Changes

- Updated dependencies [48d55b4]
- Updated dependencies [7508555]
- Updated dependencies [841c728]
- Updated dependencies [c39af35]
  - @equinor/fusion-framework-cli@15.1.8
  - @equinor/fusion-framework-module-msal@10.0.1
  - @equinor/fusion-framework-react-app@12.0.2
  - @equinor/fusion-framework@8.0.10

## 1.1.87

### Patch Changes

- @equinor/fusion-framework-react-app@12.0.1
- @equinor/fusion-framework-cli@15.1.7

## 1.1.86

### Patch Changes

- @equinor/fusion-framework-cli@15.1.6

## 1.1.85

### Patch Changes

- @equinor/fusion-framework-cli@15.1.5

## 1.1.84

### Patch Changes

- Updated dependencies [4f0a4cd]
  - @equinor/fusion-framework-cli@15.1.4

## 1.1.83

### Patch Changes

- Updated dependencies [d7eefd7]
  - @equinor/fusion-framework-react-app@12.0.1

## 1.1.82

### Patch Changes

- @equinor/fusion-framework-react-app@12.0.0
- @equinor/fusion-framework-cli@15.1.3
- @equinor/fusion-framework@8.0.9
- @equinor/fusion-framework-module-msal@10.0.0
- @equinor/fusion-framework-module-app@8.0.2
- @equinor/fusion-framework-module-http@8.0.3
- @equinor/fusion-framework-react@8.0.0

## 1.1.81

### Patch Changes

- @equinor/fusion-framework-react-app@11.0.1
- @equinor/fusion-framework-cli@15.1.2
- @equinor/fusion-framework@8.0.8

## 1.1.80

### Patch Changes

- Updated dependencies [68ca7f6]
- Updated dependencies [5b4699b]
- Updated dependencies [b7b1d9a]
- Updated dependencies [b7b1d9a]
- Updated dependencies [b7b1d9a]
- Updated dependencies [e4969db]
  - @equinor/fusion-framework-cli@15.1.1
  - @equinor/fusion-framework-module@6.1.0
  - @equinor/fusion-framework-react-app@11.0.0
  - @equinor/fusion-framework@8.0.7
  - @equinor/fusion-framework-module-msal@9.0.0
  - @equinor/fusion-framework-module-app@8.0.2
  - @equinor/fusion-framework-module-http@8.0.2
  - @equinor/fusion-framework-react@8.0.0

## 1.1.79

### Patch Changes

- Updated dependencies [c0a1cd5]
  - @equinor/fusion-framework-cli@15.1.0

## 1.1.78

### Patch Changes

- Updated dependencies [730d51a]
  - @equinor/fusion-framework-module-msal@8.0.5
  - @equinor/fusion-framework@8.0.6
  - @equinor/fusion-framework-react-app@10.0.8
  - @equinor/fusion-framework-cli@15.0.6

## 1.1.77

### Patch Changes

- @equinor/fusion-framework-react-app@10.0.7
- @equinor/fusion-framework-cli@15.0.5

## 1.1.76

### Patch Changes

- @equinor/fusion-framework-cli@15.0.4

## 1.1.75

### Patch Changes

- @equinor/fusion-framework-cli@15.0.3

## 1.1.74

### Patch Changes

- Updated dependencies [f045ac0]
- Updated dependencies [f045ac0]
  - @equinor/fusion-framework-module-msal@8.0.4
  - @equinor/fusion-framework-module-app@8.0.2
  - @equinor/fusion-framework-module-http@8.0.1
  - @equinor/fusion-framework-module-service-discovery@10.0.1
  - @equinor/fusion-framework-cli@15.0.2
  - @equinor/fusion-framework@8.0.5
  - @equinor/fusion-framework-react-app@10.0.7

## 1.1.73

### Patch Changes

- Updated dependencies [a00ba38]
- Updated dependencies [51e6e50]
- Updated dependencies [51e6e50]
  - @equinor/fusion-framework-cli@15.0.1
  - @equinor/fusion-framework-module-msal@8.0.3
  - @equinor/fusion-framework@8.0.4
  - @equinor/fusion-framework-react-app@10.0.6

## 1.1.72

### Patch Changes

- Updated dependencies [7b2f40f]
  - @equinor/fusion-framework-react-app@10.0.5

## 1.1.71

### Patch Changes

- Updated dependencies [8d7b8a1]
- Updated dependencies [4711dbc]
  - @equinor/fusion-framework-cli@15.0.0

## 1.1.70

### Patch Changes

- Updated dependencies [3005189]
  - @equinor/fusion-framework-cli@14.2.7

## 1.1.69

### Patch Changes

- @equinor/fusion-framework-cli@14.2.6

## 1.1.68

### Patch Changes

- Updated dependencies [a6355fe]
  - @equinor/fusion-framework-module-app@8.0.1
  - @equinor/fusion-framework-cli@14.2.5
  - @equinor/fusion-framework-react-app@10.0.4
  - @equinor/fusion-framework@8.0.3

## 1.1.67

### Patch Changes

- Updated dependencies [4f71408]
- Updated dependencies [ee9c669]
- Updated dependencies [02a5859]
  - @equinor/fusion-framework-cli@14.2.4
  - @equinor/fusion-framework-module-msal@8.0.2
  - @equinor/fusion-framework-react-app@10.0.3
  - @equinor/fusion-framework@8.0.2

## 1.1.66

### Patch Changes

- Updated dependencies [b2ee9f1]
  - @equinor/fusion-framework-cli@14.2.3

## 1.1.65

### Patch Changes

- Updated dependencies [53b725f]
  - @equinor/fusion-framework-cli@14.2.2

## 1.1.64

### Patch Changes

- Updated dependencies [5823e72]
  - @equinor/fusion-framework-cli@14.2.1
  - @equinor/fusion-framework-react-app@10.0.2

## 1.1.63

### Patch Changes

- Updated dependencies [8c5d77a]
  - @equinor/fusion-framework-cli@14.2.0

## 1.1.62

### Patch Changes

- Updated dependencies [8f16c97]
- Updated dependencies [fe63b78]
- Updated dependencies [244b995]
  - @equinor/fusion-framework-cli@14.1.1
  - @equinor/fusion-framework-module-msal@8.0.1
  - @equinor/fusion-framework@8.0.1
  - @equinor/fusion-framework-react-app@10.0.1

## 1.1.61

### Patch Changes

- Updated dependencies [d63c376]
  - @equinor/fusion-framework-cli@14.1.0

## 1.1.60

### Patch Changes

- Updated dependencies [0e29f2a]
  - @equinor/fusion-framework-cli@14.0.3

## 1.1.59

### Patch Changes

- @equinor/fusion-framework-cli@14.0.2

## 1.1.58

### Patch Changes

- Updated dependencies [9fceca5]
  - @equinor/fusion-framework-cli@14.0.1

## 1.1.57

### Patch Changes

- aa35c46: chore: bump @vitejs/plugin-react from 5.1.4 to 6.0.1
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [ae92f13]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [abffa53]
- Updated dependencies [aaa3f74]
- Updated dependencies [8f30948]
- Updated dependencies [c123c39]
- Updated dependencies [3de232c]
- Updated dependencies [32bcf83]
  - @equinor/fusion-framework@8.0.0
  - @equinor/fusion-framework-cli@14.0.0
  - @equinor/fusion-framework-module@6.0.0
  - @equinor/fusion-framework-module-app@8.0.0
  - @equinor/fusion-framework-module-http@8.0.0
  - @equinor/fusion-framework-module-msal@8.0.0
  - @equinor/fusion-framework-module-service-discovery@10.0.0
  - @equinor/fusion-framework-react@8.0.0
  - @equinor/fusion-framework-react-app@10.0.0

## 1.1.56

### Patch Changes

- Updated dependencies [[`35afdc9`](https://github.com/equinor/fusion-framework/commit/35afdc9d818818f86d2dc8f985466771cd05e7e5)]:
  - @equinor/fusion-framework-cli@13.3.18

## 1.1.55

### Patch Changes

- Updated dependencies [[`e2fb579`](https://github.com/equinor/fusion-framework/commit/e2fb579f82bf54c3631ac736583d6766450d9d8e)]:
  - @equinor/fusion-framework-cli@13.3.17

## 1.1.54

### Patch Changes

- [#4157](https://github.com/equinor/fusion-framework/pull/4157) [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581) Thanks [@Noggling](https://github.com/Noggling)! - Internal: patch release to align TypeScript types across packages for consistent type compatibility.

- Updated dependencies [[`0a3a23c`](https://github.com/equinor/fusion-framework/commit/0a3a23c230778d64c23fa3008d59d80908d44f45), [`5cc81f5`](https://github.com/equinor/fusion-framework/commit/5cc81f58ad159f9308b1fe028f04629c407dac37), [`9d4d520`](https://github.com/equinor/fusion-framework/commit/9d4d520e9d3c3a3c4ef68a96952fbbc6f6d34720), [`40328c3`](https://github.com/equinor/fusion-framework/commit/40328c3a1489ad29c7bbc03fa283e1daa9a9ee2e), [`0dc5e05`](https://github.com/equinor/fusion-framework/commit/0dc5e058d4adb28ee72a1aac6dbdbc4da84741e9), [`6aa8e1f`](https://github.com/equinor/fusion-framework/commit/6aa8e1f5c9d852b25e97aa7d98a63008c64d4581), [`db8fa81`](https://github.com/equinor/fusion-framework/commit/db8fa8134b77a628b15e06f7f72b50f04ef97458)]:
  - @equinor/fusion-framework-cli@13.3.16
  - @equinor/fusion-framework@7.4.13
  - @equinor/fusion-framework-module-app@7.4.1
  - @equinor/fusion-framework-module-http@7.0.8
  - @equinor/fusion-framework-module@5.0.6
  - @equinor/fusion-framework-module-msal@7.3.1
  - @equinor/fusion-framework-module-service-discovery@9.1.1
  - @equinor/fusion-framework-react-app@9.0.8
  - @equinor/fusion-framework-react@7.4.20

## 1.1.53

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-app@9.0.7
  - @equinor/fusion-framework-cli@13.3.15

## 1.1.52

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@13.3.14

## 1.1.51

### Patch Changes

- Updated dependencies [[`ec7d2ce`](https://github.com/equinor/fusion-framework/commit/ec7d2ce0ed3f1d447b8cf410d2ef94fb1b557bbb)]:
  - @equinor/fusion-framework-module-msal@7.3.0
  - @equinor/fusion-framework@7.4.12
  - @equinor/fusion-framework-react-app@9.0.7
  - @equinor/fusion-framework-cli@13.3.13

## 1.1.50

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@13.3.12
  - @equinor/fusion-framework-react-app@9.0.6

## 1.1.49

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@13.3.11
  - @equinor/fusion-framework@7.4.11
  - @equinor/fusion-framework-react-app@9.0.6

## 1.1.48

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-app@9.0.5
  - @equinor/fusion-framework-cli@13.3.10

## 1.1.47

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-react-app@9.0.5
  - @equinor/fusion-framework-cli@13.3.9

## 1.1.46

### Patch Changes

- Updated dependencies [[`c8e27eb`](https://github.com/equinor/fusion-framework/commit/c8e27eb3a119b4077effe20a10dfb2dfd3dc865e)]:
  - @equinor/fusion-framework-module-msal@7.2.2
  - @equinor/fusion-framework@7.4.10
  - @equinor/fusion-framework-react-app@9.0.5
  - @equinor/fusion-framework-cli@13.3.8

## 1.1.45

### Patch Changes

- Updated dependencies [[`1594ed8`](https://github.com/equinor/fusion-framework/commit/1594ed879579d0db6e42c5052a33174f7bf9346c), [`1594ed8`](https://github.com/equinor/fusion-framework/commit/1594ed879579d0db6e42c5052a33174f7bf9346c)]:
  - @equinor/fusion-framework-module-msal@7.2.1
  - @equinor/fusion-framework@7.4.9
  - @equinor/fusion-framework-react-app@9.0.4
  - @equinor/fusion-framework-cli@13.3.7

## 1.1.44

### Patch Changes

- Updated dependencies [[`dcf51aa`](https://github.com/equinor/fusion-framework/commit/dcf51aa87ac79200893ec4909632554464e75055)]:
  - @equinor/fusion-framework-module-msal@7.2.0
  - @equinor/fusion-framework@7.4.8
  - @equinor/fusion-framework-react-app@9.0.3
  - @equinor/fusion-framework-cli@13.3.6

## 1.1.43

### Patch Changes

- Updated dependencies [[`0b34d5d`](https://github.com/equinor/fusion-framework/commit/0b34d5d895c740a77fc995abeca910fdca1cf633)]:
  - @equinor/fusion-framework-module-msal@7.1.0
  - @equinor/fusion-framework@7.4.7
  - @equinor/fusion-framework-react-app@9.0.2
  - @equinor/fusion-framework-cli@13.3.5

## 1.1.42

### Patch Changes

- Updated dependencies [[`bd539b5`](https://github.com/equinor/fusion-framework/commit/bd539b5355db0cdec7569e9a09f4e8dce2a9a05c)]:
  - @equinor/fusion-framework-react-app@9.0.1

## 1.1.41

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@13.3.4

## 1.1.40

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@13.3.3
  - @equinor/fusion-framework@7.4.6

## 1.1.39

### Patch Changes

- Updated dependencies [[`5f6831f`](https://github.com/equinor/fusion-framework/commit/5f6831f0032ea5667bb1935883c85b6870133a5d), [`434ce70`](https://github.com/equinor/fusion-framework/commit/434ce707d237b399f8438eebe742641b2a81b11f)]:
  - @equinor/fusion-framework-cli@13.3.2
  - @equinor/fusion-framework-module-service-discovery@9.1.0
  - @equinor/fusion-framework@7.4.5

## 1.1.38

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework@7.4.4
  - @equinor/fusion-framework-module-app@7.4.0
  - @equinor/fusion-framework-react-app@9.0.0
  - @equinor/fusion-framework-react@7.4.19
  - @equinor/fusion-framework-cli@13.3.1

## 1.1.37

### Patch Changes

- Updated dependencies [[`8719068`](https://github.com/equinor/fusion-framework/commit/8719068b723975db90a1b4bee59808734eb87e20), [`8719068`](https://github.com/equinor/fusion-framework/commit/8719068b723975db90a1b4bee59808734eb87e20), [`cb37cae`](https://github.com/equinor/fusion-framework/commit/cb37cae45e06778e8d1ea20faed31b582e49fcae)]:
  - @equinor/fusion-framework-cli@13.3.0
  - @equinor/fusion-framework-module-msal@7.0.0
  - @equinor/fusion-framework@7.4.3
  - @equinor/fusion-framework-module-app@7.4.0
  - @equinor/fusion-framework-module-http@7.0.7
  - @equinor/fusion-framework-react-app@9.0.0
  - @equinor/fusion-framework-react@7.4.19

## 1.1.36

### Patch Changes

- Updated dependencies [[`5211e98`](https://github.com/equinor/fusion-framework/commit/5211e98f65edb5292345d45757c5af740e04fffc), [`69b658a`](https://github.com/equinor/fusion-framework/commit/69b658a7bc0741512b0a8fb56d6424405701d336)]:
  - @equinor/fusion-framework-cli@13.2.1

## 1.1.35

### Patch Changes

- Updated dependencies [[`54702d7`](https://github.com/equinor/fusion-framework/commit/54702d78e8d868d490817c015471e11ee648a98a)]:
  - @equinor/fusion-framework-module-app@7.4.0
  - @equinor/fusion-framework-cli@13.2.0

## 1.1.34

### Patch Changes

- Updated dependencies [[`343f5f9`](https://github.com/equinor/fusion-framework/commit/343f5f9cc0acbd8e69b62cc73dda577c9015a620), [`5121c48`](https://github.com/equinor/fusion-framework/commit/5121c48020accfa0b91415ddafb61ea82b3b24b6), [`343f5f9`](https://github.com/equinor/fusion-framework/commit/343f5f9cc0acbd8e69b62cc73dda577c9015a620)]:
  - @equinor/fusion-framework-module-app@7.3.0
  - @equinor/fusion-framework-cli@13.2.0

## 1.1.33

### Patch Changes

- Updated dependencies [[`d34ebd8`](https://github.com/equinor/fusion-framework/commit/d34ebd82c93acabc88f88e44a725f084af3af5ec), [`37f63d5`](https://github.com/equinor/fusion-framework/commit/37f63d5b9646d0b19c98041e0897d6e1abf69dcf), [`f70d66f`](https://github.com/equinor/fusion-framework/commit/f70d66f1bc826e614140adb2c6ee052f98e3b3da)]:
  - @equinor/fusion-framework-cli@13.1.1
  - @equinor/fusion-framework-module-app@7.2.2
  - @equinor/fusion-framework-module-http@7.0.6
  - @equinor/fusion-framework-module-msal@6.0.5
  - @equinor/fusion-framework-module-service-discovery@9.0.5

## 1.1.32

### Patch Changes

- Updated dependencies [[`4eae807`](https://github.com/equinor/fusion-framework/commit/4eae8070c1ad48eaa7d83a9aecfe5588c6aec41c), [`19ee28f`](https://github.com/equinor/fusion-framework/commit/19ee28fc0f6108fc59f0098b449a511221d2d860), [`8796e99`](https://github.com/equinor/fusion-framework/commit/8796e994173ff1757b557d096a7a95915785dcc1), [`b8ab0b7`](https://github.com/equinor/fusion-framework/commit/b8ab0b72d422996d38fae3e6d82cecfa77686487), [`9fff06a`](https://github.com/equinor/fusion-framework/commit/9fff06a2327fe569a62418eb2b65a0ec9e2e69f5), [`f382399`](https://github.com/equinor/fusion-framework/commit/f38239914070dce4f5701c09f6c28336ad5ed73a), [`15aaa87`](https://github.com/equinor/fusion-framework/commit/15aaa87e6a8b391c0672db0dcdca4c1cac3b50a7)]:
  - @equinor/fusion-framework-cli@13.1.0

## 1.1.31

### Patch Changes

- Updated dependencies [[`037e2e2`](https://github.com/equinor/fusion-framework/commit/037e2e29b6696e8925f054f5a1656ece24e55878), [`528c7d7`](https://github.com/equinor/fusion-framework/commit/528c7d7f4fd93a72878e38843a2efb011a976ae6)]:
  - @equinor/fusion-framework-cli@13.0.1

## 1.1.30

### Patch Changes

- Updated dependencies [[`7caca57`](https://github.com/equinor/fusion-framework/commit/7caca573584ae4daedfb17e287d0329c2633771a)]:
  - @equinor/fusion-framework-react-app@8.2.0

## 1.1.29

### Patch Changes

- Updated dependencies [[`e2d2a76`](https://github.com/equinor/fusion-framework/commit/e2d2a76d08b86c3a9d8783fed1606551df9d5633)]:
  - @equinor/fusion-framework-cli@13.0.0

## 1.1.28

### Patch Changes

- Updated dependencies [[`5114ac4`](https://github.com/equinor/fusion-framework/commit/5114ac4f71a60935d0194b9b2766f95adff0ba1e)]:
  - @equinor/fusion-framework-module-app@7.2.1
  - @equinor/fusion-framework-react-app@8.1.1
  - @equinor/fusion-framework-cli@12.5.1

## 1.1.27

### Patch Changes

- Updated dependencies [[`d38cd60`](https://github.com/equinor/fusion-framework/commit/d38cd60472380d60282c2a5672dc6e3bba3e7ca9)]:
  - @equinor/fusion-framework-module-app@7.2.0
  - @equinor/fusion-framework-react-app@8.1.0
  - @equinor/fusion-framework-cli@12.5.0

## 1.1.26

### Patch Changes

- Updated dependencies [[`244d615`](https://github.com/equinor/fusion-framework/commit/244d615195721541870c98754ee37baca96b8584), [`41f8e9b`](https://github.com/equinor/fusion-framework/commit/41f8e9b7a9b2680553e089d04095a9db7821567e)]:
  - @equinor/fusion-framework-module-msal@6.0.4
  - @equinor/fusion-framework-cli@12.4.6

## 1.1.25

### Patch Changes

- Updated dependencies [[`655ab0e`](https://github.com/equinor/fusion-framework/commit/655ab0ea9568090271225cb51285e78c2d08941e)]:
  - @equinor/fusion-framework-module-msal@6.0.3
  - @equinor/fusion-framework-cli@12.4.5

## 1.1.24

### Patch Changes

- Updated dependencies [[`b8c8149`](https://github.com/equinor/fusion-framework/commit/b8c814938be4543d2522566ece10ebc6feefee75)]:
  - @equinor/fusion-framework-module-msal@6.0.2
  - @equinor/fusion-framework-cli@12.4.4

## 1.1.23

### Patch Changes

- Updated dependencies [[`9b6fc05`](https://github.com/equinor/fusion-framework/commit/9b6fc05d8305b179f11ed9f0bc993f2d88305136), [`28cffb2`](https://github.com/equinor/fusion-framework/commit/28cffb2d0a779bc190eb6d615f4bf6f86bb001c3), [`e8d6784`](https://github.com/equinor/fusion-framework/commit/e8d67848d53b8e733ddb60335fedeae637131c8d), [`ee6aa77`](https://github.com/equinor/fusion-framework/commit/ee6aa7764776000edab9233ad9a4716b2d85c4eb)]:
  - @equinor/fusion-framework-module-app@7.1.1
  - @equinor/fusion-framework-cli@12.4.3
  - @equinor/fusion-framework-module-msal@6.0.1

## 1.1.22

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@12.4.2

## 1.1.21

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@12.4.1

## 1.1.20

### Patch Changes

- Updated dependencies [[`393f163`](https://github.com/equinor/fusion-framework/commit/393f1637ed33b84a6330b5eb122ab549805416bd)]:
  - @equinor/fusion-framework-cli@12.4.0

## 1.1.19

### Patch Changes

- Updated dependencies [[`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8), [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8), [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8), [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8), [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8), [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8), [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8), [`11fe961`](https://github.com/equinor/fusion-framework/commit/11fe961794e4960ccb987bc320268cc9b263f1f8)]:
  - @equinor/fusion-framework-cli@12.3.10
  - @equinor/fusion-framework-module-http@7.0.5
  - @equinor/fusion-framework@7.4.2
  - @equinor/fusion-framework-module-msal@6.0.0
  - @equinor/fusion-framework-react-app@8.0.0
  - @equinor/fusion-framework-react@7.4.19
  - @equinor/fusion-framework-module-app@7.1.0

## 1.1.18

### Patch Changes

- Updated dependencies [[`eaa6871`](https://github.com/equinor/fusion-framework/commit/eaa6871edc07054138e88bc706a4137a3fcc261a)]:
  - @equinor/fusion-framework-module-app@7.1.0
  - @equinor/fusion-framework-cli@12.3.9

## 1.1.17

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@12.3.8

## 1.1.16

### Patch Changes

- Updated dependencies [[`e48c54b`](https://github.com/equinor/fusion-framework/commit/e48c54bdbbca0068859b843f00e753974a33dd13), [`86d081b`](https://github.com/equinor/fusion-framework/commit/86d081bcaf17b7713fd352ea838d605ef12b9a09), [`f5b88e7`](https://github.com/equinor/fusion-framework/commit/f5b88e7ff8e896624de67bdf29091ba44bf8a628), [`67bcfa2`](https://github.com/equinor/fusion-framework/commit/67bcfa20f01cb8f209806905874ab594cb43538e), [`1706e4c`](https://github.com/equinor/fusion-framework/commit/1706e4c503d8ef4db46a9572392d23e9c081c82c), [`cd06a8a`](https://github.com/equinor/fusion-framework/commit/cd06a8a8de86a44edf349103fb9da6c8615a1d59), [`fb6ee63`](https://github.com/equinor/fusion-framework/commit/fb6ee637a1fbf90831a0a3b901520a76a440d4c9), [`af2cad4`](https://github.com/equinor/fusion-framework/commit/af2cad4417e7ba403bf7300a49c688b9b5ef3f1b), [`443414f`](https://github.com/equinor/fusion-framework/commit/443414fe0351b529cecf0a667383640567d05e74)]:
  - @equinor/fusion-framework-cli@12.3.7
  - @equinor/fusion-framework-module-app@7.0.3
  - @equinor/fusion-framework-module@5.0.5
  - @equinor/fusion-framework-module-msal@5.1.2
  - @equinor/fusion-framework-module-http@7.0.4
  - @equinor/fusion-framework-module-service-discovery@9.0.4

## 1.1.15

### Patch Changes

- [#3652](https://github.com/equinor/fusion-framework/pull/3652) [`8d50adc`](https://github.com/equinor/fusion-framework/commit/8d50adc17e81fc46da81795125832af8add5f678) Thanks [@dependabot](https://github.com/apps/dependabot)! - **Security:** Update Vite to v7.1.12

  This update addresses a security vulnerability in Vite's development server and includes bug fixes for improved compatibility. The update ensures secure development environments and better plugin ecosystem compatibility.

  **Changes:**
  - Updated Vite from v7.1.10 to v7.1.12
  - Includes security fix for development server file system checks
  - Includes compatibility fix for CommonJS plugin
  - No breaking changes or API modifications

  **Security Fix (v7.1.11):**
  - **dev**: trim trailing slash before `server.fs.deny` check ([#20968](https://github.com/vitejs/vite/issues/20968))
    - Prevents potential path traversal vulnerability in development server
    - Only affects development environment, not production builds

  **Bug Fix (v7.1.12):**
  - **deps**: downgrade commonjs plugin to 28.0.6 to avoid rollup/plugins issues ([#20990](https://github.com/vitejs/vite/issues/20990))
    - Improves compatibility with Rollup plugin ecosystem
    - Prevents potential build issues

  All packages using Vite as a development dependency are updated to the latest secure version. This is a patch-level security and bug fix update that maintains full compatibility with existing functionality.

  closes: https://github.com/equinor/fusion/issues/723

- Updated dependencies [[`8d50adc`](https://github.com/equinor/fusion-framework/commit/8d50adc17e81fc46da81795125832af8add5f678)]:
  - @equinor/fusion-framework-cli@12.3.6

## 1.1.14

### Patch Changes

- Updated dependencies [[`c5a952c`](https://github.com/equinor/fusion-framework/commit/c5a952cb223ca2c6e723186b1a5a477dbec6c95d), [`6900d98`](https://github.com/equinor/fusion-framework/commit/6900d98142c84f4703095f8d03b09af57a1d7d2e), [`e1a94c5`](https://github.com/equinor/fusion-framework/commit/e1a94c5a1df4ac2ec92ed25b75648397a3dbfa7b), [`e1a94c5`](https://github.com/equinor/fusion-framework/commit/e1a94c5a1df4ac2ec92ed25b75648397a3dbfa7b), [`0bc6b38`](https://github.com/equinor/fusion-framework/commit/0bc6b38e61c98a2f9dea7b55fa9983f268f860be), [`b55c08b`](https://github.com/equinor/fusion-framework/commit/b55c08b59635fca51ba643f9081321514d306911), [`0dd31cd`](https://github.com/equinor/fusion-framework/commit/0dd31cd1078b383ddab4a8cf1bb03d502e214715), [`a13de68`](https://github.com/equinor/fusion-framework/commit/a13de68b2f196a779ea850af055d8db7926941ce)]:
  - @equinor/fusion-framework-cli@12.3.5
  - @equinor/fusion-framework-module-http@7.0.3
  - @equinor/fusion-framework-module@5.0.4
  - @equinor/fusion-framework-module-msal@5.1.1
  - @equinor/fusion-framework@7.4.1
  - @equinor/fusion-framework-react-app@7.0.1
  - @equinor/fusion-framework-module-service-discovery@9.0.3

## 1.1.13

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@12.3.4

## 1.1.12

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@12.3.3

## 1.1.11

### Patch Changes

- Updated dependencies [[`39e989f`](https://github.com/equinor/fusion-framework/commit/39e989f6ab477047d82740b2d96b757c90b10f74), [`b42b116`](https://github.com/equinor/fusion-framework/commit/b42b11616487c534e8e01f2df126e2ad05ce6a8f), [`2d90f8b`](https://github.com/equinor/fusion-framework/commit/2d90f8b3806aa3deec5ca60142d38118748b1d3e)]:
  - @equinor/fusion-framework-cli@12.3.2
  - @equinor/fusion-framework-module-msal@5.1.0

## 1.1.10

### Patch Changes

- Updated dependencies [[`6667a4e`](https://github.com/equinor/fusion-framework/commit/6667a4ee24a5374a02ec76952f440d495d62dbc3), [`8694e5b`](https://github.com/equinor/fusion-framework/commit/8694e5bb9bb1249dc52853dc6a5048f81ed9ab9c), [`f343b89`](https://github.com/equinor/fusion-framework/commit/f343b89a5716cc76ed5c8c0b714612c97100cf7a)]:
  - @equinor/fusion-framework-cli@12.3.1

## 1.1.9

### Patch Changes

- Updated dependencies [[`4717aab`](https://github.com/equinor/fusion-framework/commit/4717aab6b50d0a795255f7615bb334eae8dc9d3f), [`99a3c26`](https://github.com/equinor/fusion-framework/commit/99a3c26275c2089c3708124f5819ce383d8dc3dc), [`99a3c26`](https://github.com/equinor/fusion-framework/commit/99a3c26275c2089c3708124f5819ce383d8dc3dc)]:
  - @equinor/fusion-framework-cli@12.3.0

## 1.1.8

### Patch Changes

- Updated dependencies [[`6f17817`](https://github.com/equinor/fusion-framework/commit/6f17817d3e1290d0befca8bb528728128612f8f1), [`8049b43`](https://github.com/equinor/fusion-framework/commit/8049b43847370c73814939f258a86723329b6b3c), [`45954e5`](https://github.com/equinor/fusion-framework/commit/45954e5db471a2faa24e88e41fc6d6c18817d6d1), [`a66d70a`](https://github.com/equinor/fusion-framework/commit/a66d70a9fa40ab14f2534be4f22b6d1f602097a0), [`7ba4713`](https://github.com/equinor/fusion-framework/commit/7ba47139a8d7cfbb757bd4626425c611e22c2126), [`45954e5`](https://github.com/equinor/fusion-framework/commit/45954e5db471a2faa24e88e41fc6d6c18817d6d1), [`63ecde5`](https://github.com/equinor/fusion-framework/commit/63ecde5c29e775b341c3fac0c1eeb7123db5e2db)]:
  - @equinor/fusion-framework-cli@12.2.0
  - @equinor/fusion-framework@7.4.0
  - @equinor/fusion-framework-module-http@7.0.2
  - @equinor/fusion-framework-module@5.0.3
  - @equinor/fusion-framework-module-app@7.0.2
  - @equinor/fusion-framework-module-service-discovery@9.0.2

## 1.1.7

### Patch Changes

- Updated dependencies [[`df88854`](https://github.com/equinor/fusion-framework/commit/df888548eb50dd2d130e6651596ab4f7fac41f2c)]:
  - @equinor/fusion-framework@7.3.20
  - @equinor/fusion-framework-cli@12.1.3

## 1.1.6

### Patch Changes

- Updated dependencies [[`56c27ec`](https://github.com/equinor/fusion-framework/commit/56c27ec9de03e07e725eecfdf2c028a1e29b6ece)]:
  - @equinor/fusion-framework-cli@12.1.2

## 1.1.5

### Patch Changes

- Updated dependencies [[`5ab3d2d`](https://github.com/equinor/fusion-framework/commit/5ab3d2d7e28b4266a0e65b0834889b6269881d23)]:
  - @equinor/fusion-framework-cli@12.1.1

## 1.1.4

### Patch Changes

- Updated dependencies [[`58b5cee`](https://github.com/equinor/fusion-framework/commit/58b5ceeba5c6488a459ecaa22013823d3310ebc9)]:
  - @equinor/fusion-framework-cli@12.1.0

## 1.1.3

### Patch Changes

- Updated dependencies [[`528d72c`](https://github.com/equinor/fusion-framework/commit/528d72c04066f93fca1fa6469f33ec8d5383dcdc)]:
  - @equinor/fusion-framework-cli@12.0.2

## 1.1.2

### Patch Changes

- [#3442](https://github.com/equinor/fusion-framework/pull/3442) [`3b614f8`](https://github.com/equinor/fusion-framework/commit/3b614f87138f5a52f8ccc50ca8c6598ef3db37d6) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Update biome to latest version

- Updated dependencies [[`41cc520`](https://github.com/equinor/fusion-framework/commit/41cc520707c37672c59855ed53a0d4cedae0ec61), [`3b614f8`](https://github.com/equinor/fusion-framework/commit/3b614f87138f5a52f8ccc50ca8c6598ef3db37d6), [`1700ca8`](https://github.com/equinor/fusion-framework/commit/1700ca8851fa108e55e9729fd24f595272766e63)]:
  - @equinor/fusion-framework-cli@12.0.1
  - @equinor/fusion-framework-module@5.0.2
  - @equinor/fusion-framework-module-msal@5.0.1
  - @equinor/fusion-framework-module-service-discovery@9.0.1
  - @equinor/fusion-framework-module-http@7.0.1
  - @equinor/fusion-framework-module-app@7.0.1

## 1.1.1

### Patch Changes

- Updated dependencies [[`6426d40`](https://github.com/equinor/fusion-framework/commit/6426d4051d153a01f2bc37ba7e7f4d0e85a82753), [`c222c67`](https://github.com/equinor/fusion-framework/commit/c222c673bc7cdefff6eb0cd9436bfa3d1f185295), [`c222c67`](https://github.com/equinor/fusion-framework/commit/c222c673bc7cdefff6eb0cd9436bfa3d1f185295), [`c222c67`](https://github.com/equinor/fusion-framework/commit/c222c673bc7cdefff6eb0cd9436bfa3d1f185295), [`c222c67`](https://github.com/equinor/fusion-framework/commit/c222c673bc7cdefff6eb0cd9436bfa3d1f185295), [`c222c67`](https://github.com/equinor/fusion-framework/commit/c222c673bc7cdefff6eb0cd9436bfa3d1f185295)]:
  - @equinor/fusion-framework-cli@12.0.0
  - @equinor/fusion-framework-module-app@7.0.0
  - @equinor/fusion-framework-module-http@7.0.0
  - @equinor/fusion-framework-module-msal@5.0.0
  - @equinor/fusion-framework-module-service-discovery@9.0.0
  - @equinor/fusion-framework-react-app@7.0.0
  - @equinor/fusion-framework-react@7.4.18
  - @equinor/fusion-framework@7.3.19

## 1.1.0

### Minor Changes

- [#3349](https://github.com/equinor/fusion-framework/pull/3349) [`c511123`](https://github.com/equinor/fusion-framework/commit/c511123c835e24e9ddefcc4c47c2455f5df12087) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump vite from 6.x to 7.1.5

  Major version update of Vite build tool across all packages. This update includes:
  - Enhanced build performance and caching
  - Better error reporting with code frames
  - Improved TypeScript integration
  - Updated plugin ecosystem compatibility
  - New development server features

  ### Links
  - [Vite 7.1.5 Release Notes](https://github.com/vitejs/vite/releases/tag/v7.1.5)
  - [Vite 7.x Migration Guide](https://vitejs.dev/guide/migration)

### Patch Changes

- Updated dependencies [[`db19291`](https://github.com/equinor/fusion-framework/commit/db192912ec35b41a10f0324ee70ecc85a686d4fa), [`7792659`](https://github.com/equinor/fusion-framework/commit/7792659bf2ade10dba5e54c610d5abff522324b6), [`bd8360e`](https://github.com/equinor/fusion-framework/commit/bd8360e6b93704b3f8ba4eb0d7fd142e27c01ef9), [`e7de2b7`](https://github.com/equinor/fusion-framework/commit/e7de2b7c1114094da445625a761fc9a3be6bdf87), [`29f6710`](https://github.com/equinor/fusion-framework/commit/29f6710238baf9b29f42394b30cb8b97f25462c3), [`d740b78`](https://github.com/equinor/fusion-framework/commit/d740b7829694efb73edcd32006ec1f26e0075e9a), [`da373ad`](https://github.com/equinor/fusion-framework/commit/da373ade663898b2628e28529b6e3dea3b91ed43), [`11143fa`](https://github.com/equinor/fusion-framework/commit/11143fa3002fb8a6c095052a04c7e596c56bafa8), [`c511123`](https://github.com/equinor/fusion-framework/commit/c511123c835e24e9ddefcc4c47c2455f5df12087), [`7792659`](https://github.com/equinor/fusion-framework/commit/7792659bf2ade10dba5e54c610d5abff522324b6)]:
  - @equinor/fusion-framework-cli@11.4.0
  - @equinor/fusion-framework-module-app@6.1.19
  - @equinor/fusion-framework-module-msal@4.1.0
  - @equinor/fusion-framework@7.3.18

## 1.0.69

### Patch Changes

- Updated dependencies [[`96d319c`](https://github.com/equinor/fusion-framework/commit/96d319c64e2ccb0ad080d633b74b76cbc4f48083), [`bae9c95`](https://github.com/equinor/fusion-framework/commit/bae9c9554f335d0384b864436874bded47d00ed8), [`3049232`](https://github.com/equinor/fusion-framework/commit/30492326336bea0d1af683b89e62a18eceec4402), [`07cc985`](https://github.com/equinor/fusion-framework/commit/07cc9857e1427b574e011cc319518e701dba784d)]:
  - @equinor/fusion-framework-cli@11.3.1
  - @equinor/fusion-framework-module@5.0.1
  - @equinor/fusion-framework-module-http@6.3.5

## 1.0.68

### Patch Changes

- Updated dependencies [[`70638da`](https://github.com/equinor/fusion-framework/commit/70638da56c0dad3f349a2d063e8d8bcea3b71b12), [`7983d30`](https://github.com/equinor/fusion-framework/commit/7983d302f5269d70646c3c5231944b8081844e86), [`70638da`](https://github.com/equinor/fusion-framework/commit/70638da56c0dad3f349a2d063e8d8bcea3b71b12), [`70638da`](https://github.com/equinor/fusion-framework/commit/70638da56c0dad3f349a2d063e8d8bcea3b71b12), [`70638da`](https://github.com/equinor/fusion-framework/commit/70638da56c0dad3f349a2d063e8d8bcea3b71b12)]:
  - @equinor/fusion-framework-cli@11.3.0

## 1.0.67

### Patch Changes

- Updated dependencies [[`6151ff4`](https://github.com/equinor/fusion-framework/commit/6151ff429fc5dc221a4cb43f11362cf39c2a3136), [`0b53fa8`](https://github.com/equinor/fusion-framework/commit/0b53fa8dcd31b0b333a172bfcc15b342c5548bf9)]:
  - @equinor/fusion-framework-cli@11.2.0

## 1.0.66

### Patch Changes

- Updated dependencies [[`2e47652`](https://github.com/equinor/fusion-framework/commit/2e47652aba8ab14dea62307953666d8f136d7ca0), [`2ea9fb6`](https://github.com/equinor/fusion-framework/commit/2ea9fb63bdf967e0d010ddae2af9f6fb32077240)]:
  - @equinor/fusion-framework-cli@11.1.4
  - @equinor/fusion-framework-module-app@6.1.18

## 1.0.65

### Patch Changes

- Updated dependencies [[`cd09bef`](https://github.com/equinor/fusion-framework/commit/cd09befcdab4162a38d4dfd14f280ce228ea97d9), [`cd09bef`](https://github.com/equinor/fusion-framework/commit/cd09befcdab4162a38d4dfd14f280ce228ea97d9), [`33054ac`](https://github.com/equinor/fusion-framework/commit/33054ac27b309e9d0301dd1f1d63639dac27f00b), [`cd09bef`](https://github.com/equinor/fusion-framework/commit/cd09befcdab4162a38d4dfd14f280ce228ea97d9), [`cd09bef`](https://github.com/equinor/fusion-framework/commit/cd09befcdab4162a38d4dfd14f280ce228ea97d9), [`cd09bef`](https://github.com/equinor/fusion-framework/commit/cd09befcdab4162a38d4dfd14f280ce228ea97d9), [`68dc22f`](https://github.com/equinor/fusion-framework/commit/68dc22f582bb68fbc94f29ad053122f81c049405)]:
  - @equinor/fusion-framework-cli@11.1.3
  - @equinor/fusion-framework-module-msal@4.0.9

## 1.0.64

### Patch Changes

- Updated dependencies [[`3590104`](https://github.com/equinor/fusion-framework/commit/3590104bdf3bba3386cdec7e2692078e6a92bd01)]:
  - @equinor/fusion-framework-cli@11.1.2

## 1.0.63

### Patch Changes

- Updated dependencies [[`d362359`](https://github.com/equinor/fusion-framework/commit/d362359507e7c55f568ede09cc8e66feb197596a)]:
  - @equinor/fusion-framework-react-app@6.2.7

## 1.0.62

### Patch Changes

- Updated dependencies [[`22d6d3b`](https://github.com/equinor/fusion-framework/commit/22d6d3b7753da8ad30054839e8a6083850a208fa)]:
  - @equinor/fusion-framework-cli@11.1.1

## 1.0.61

### Patch Changes

- Updated dependencies [[`8b2633d`](https://github.com/equinor/fusion-framework/commit/8b2633dca8e61e18f19e605f5338a9925a8588ab), [`8b2633d`](https://github.com/equinor/fusion-framework/commit/8b2633dca8e61e18f19e605f5338a9925a8588ab), [`8b2633d`](https://github.com/equinor/fusion-framework/commit/8b2633dca8e61e18f19e605f5338a9925a8588ab), [`8b2633d`](https://github.com/equinor/fusion-framework/commit/8b2633dca8e61e18f19e605f5338a9925a8588ab)]:
  - @equinor/fusion-framework-cli@11.1.0

## 1.0.60

### Patch Changes

- Updated dependencies [[`00c1851`](https://github.com/equinor/fusion-framework/commit/00c1851c1f80a89531796fb7487176867a4af533)]:
  - @equinor/fusion-framework-cli@11.0.2

## 1.0.59

### Patch Changes

- Updated dependencies [[`7832bd7`](https://github.com/equinor/fusion-framework/commit/7832bd78843621ca95373596761bec29d4bdbbb8), [`29efd10`](https://github.com/equinor/fusion-framework/commit/29efd10c48f9d11ba5aa7246d3217c5ea81ddc14), [`219c449`](https://github.com/equinor/fusion-framework/commit/219c4492cb9d8925cdf73f31fd6d6ad2507ed971)]:
  - @equinor/fusion-framework-cli@11.0.1

## 1.0.58

### Patch Changes

- Updated dependencies [[`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253), [`8fffbfb`](https://github.com/equinor/fusion-framework/commit/8fffbfb12daa9748bf5290e5084cd4d409aed253)]:
  - @equinor/fusion-framework-react-app@6.2.6
  - @equinor/fusion-framework-cli@11.0.0
  - @equinor/fusion-framework-module-http@6.3.4
  - @equinor/fusion-framework-module@5.0.0
  - @equinor/fusion-framework-module-app@6.1.17
  - @equinor/fusion-framework-module-msal@4.0.8
  - @equinor/fusion-framework-module-service-discovery@8.0.18
  - @equinor/fusion-framework@7.3.17
  - @equinor/fusion-framework-react@7.4.17

## 1.0.57

### Patch Changes

- Updated dependencies [[`7ef5afc`](https://github.com/equinor/fusion-framework/commit/7ef5afc96a8c2cebecedc85703be820d84e3885a), [`7ef5afc`](https://github.com/equinor/fusion-framework/commit/7ef5afc96a8c2cebecedc85703be820d84e3885a)]:
  - @equinor/fusion-framework-cli@10.7.6
  - @equinor/fusion-framework-react-app@6.2.5

## 1.0.56

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.7.5
  - @equinor/fusion-framework@7.3.16
  - @equinor/fusion-framework-react@7.4.16
  - @equinor/fusion-framework-react-app@6.2.5

## 1.0.55

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.7.5
  - @equinor/fusion-framework-react-app@6.2.4

## 1.0.54

### Patch Changes

- Updated dependencies [[`31e4477`](https://github.com/equinor/fusion-framework/commit/31e447749cffc6d05e9dc3aef8ec49bd29751714)]:
  - @equinor/fusion-framework-cli@10.7.5

## 1.0.53

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.7.4
  - @equinor/fusion-framework-react-app@6.2.3

## 1.0.52

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.7.4
  - @equinor/fusion-framework-react-app@6.2.2

## 1.0.51

### Patch Changes

- Updated dependencies [[`7441b13`](https://github.com/equinor/fusion-framework/commit/7441b13aa50dd7362d1629086a27b6b4e571575d)]:
  - @equinor/fusion-framework-react@7.4.15
  - @equinor/fusion-framework-module-http@6.3.3
  - @equinor/fusion-framework-module-msal@4.0.7
  - @equinor/fusion-framework-module-app@6.1.16
  - @equinor/fusion-framework-react-app@6.2.1
  - @equinor/fusion-framework-cli@10.7.4
  - @equinor/fusion-framework@7.3.15
  - @equinor/fusion-framework-module-service-discovery@8.0.17

## 1.0.50

### Patch Changes

- Updated dependencies [[`bfa2317`](https://github.com/equinor/fusion-framework/commit/bfa2317c1d23bd606fdbc2e9857b0be69b08e720)]:
  - @equinor/fusion-framework-react-app@6.2.0

## 1.0.49

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.7.4
  - @equinor/fusion-framework-module-app@6.1.15
  - @equinor/fusion-framework-react-app@6.1.7
  - @equinor/fusion-framework-react@7.4.14
  - @equinor/fusion-framework-module-service-discovery@8.0.16
  - @equinor/fusion-framework@7.3.14

## 1.0.48

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.7.4
  - @equinor/fusion-framework-module-app@6.1.14
  - @equinor/fusion-framework-react-app@6.1.6
  - @equinor/fusion-framework-react@7.4.13
  - @equinor/fusion-framework-module-service-discovery@8.0.15
  - @equinor/fusion-framework@7.3.13

## 1.0.47

### Patch Changes

- Updated dependencies [[`231e24e`](https://github.com/equinor/fusion-framework/commit/231e24eef9ca33db2fbde2fdd1c918eeb620c8c4)]:
  - @equinor/fusion-framework-cli@10.7.4
  - @equinor/fusion-framework@7.3.12
  - @equinor/fusion-framework-react@7.4.12
  - @equinor/fusion-framework-react-app@6.1.5

## 1.0.46

### Patch Changes

- Updated dependencies [[`35cbd12`](https://github.com/equinor/fusion-framework/commit/35cbd12b3ca6d42b0b8b6f8a40dd500fcd1e3672)]:
  - @equinor/fusion-framework-react-app@6.1.4

## 1.0.45

### Patch Changes

- Updated dependencies [[`96bb1fb`](https://github.com/equinor/fusion-framework/commit/96bb1fb744d8dc2410e99fea6ca948d2d5489428)]:
  - @equinor/fusion-framework-module@4.4.2
  - @equinor/fusion-framework-cli@10.7.3
  - @equinor/fusion-framework-react-app@6.1.3
  - @equinor/fusion-framework-module-app@6.1.13
  - @equinor/fusion-framework-react@7.4.11
  - @equinor/fusion-framework@7.3.11
  - @equinor/fusion-framework-module-http@6.3.2
  - @equinor/fusion-framework-module-msal@4.0.6
  - @equinor/fusion-framework-module-service-discovery@8.0.14

## 1.0.44

### Patch Changes

- Updated dependencies [[`e49f916`](https://github.com/equinor/fusion-framework/commit/e49f9161557202df57248d02ade4d2ef50231bdc), [`c6af3a3`](https://github.com/equinor/fusion-framework/commit/c6af3a3c926fb245e9d056b506d47b8bf4f1efde)]:
  - @equinor/fusion-framework-module@4.4.1
  - @equinor/fusion-framework-react@7.4.10
  - @equinor/fusion-framework-module-http@6.3.1
  - @equinor/fusion-framework-module-msal@4.0.5
  - @equinor/fusion-framework-module-app@6.1.12
  - @equinor/fusion-framework-react-app@6.1.2
  - @equinor/fusion-framework@7.3.10
  - @equinor/fusion-framework-module-service-discovery@8.0.13
  - @equinor/fusion-framework-cli@10.7.3

## 1.0.43

### Patch Changes

- Updated dependencies [[`efd70a3`](https://github.com/equinor/fusion-framework/commit/efd70a34f734e0c155d3440e35ce4fa11a7abc42), [`7a0a510`](https://github.com/equinor/fusion-framework/commit/7a0a510e0af1f0769c596e1b9aaa391250efd95d)]:
  - @equinor/fusion-framework-module@4.4.0
  - @equinor/fusion-framework-module-http@6.3.0
  - @equinor/fusion-framework@7.3.9
  - @equinor/fusion-framework-module-app@6.1.11
  - @equinor/fusion-framework-module-msal@4.0.4
  - @equinor/fusion-framework-module-service-discovery@8.0.12
  - @equinor/fusion-framework-react-app@6.1.1
  - @equinor/fusion-framework-react@7.4.9
  - @equinor/fusion-framework-cli@10.7.3

## 1.0.42

### Patch Changes

- Updated dependencies [[`a297265`](https://github.com/equinor/fusion-framework/commit/a29726554526a4feb6e41c6a9d9db5a4f2b01d3d)]:
  - @equinor/fusion-framework-react-app@6.1.0

## 1.0.41

### Patch Changes

- Updated dependencies [[`f53b60b`](https://github.com/equinor/fusion-framework/commit/f53b60b7805706ce7617e614f0ac0c24317a2e43)]:
  - @equinor/fusion-framework-react@7.4.8
  - @equinor/fusion-framework-module@4.3.8
  - @equinor/fusion-framework-module-http@6.2.5
  - @equinor/fusion-framework-module-msal@4.0.3
  - @equinor/fusion-framework-module-app@6.1.10
  - @equinor/fusion-framework-react-app@6.0.10
  - @equinor/fusion-framework-cli@10.7.3
  - @equinor/fusion-framework@7.3.8
  - @equinor/fusion-framework-module-service-discovery@8.0.11

## 1.0.40

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.7.3
  - @equinor/fusion-framework@7.3.7
  - @equinor/fusion-framework-react@7.4.7
  - @equinor/fusion-framework-react-app@6.0.9

## 1.0.39

### Patch Changes

- Updated dependencies [[`cf67e87`](https://github.com/equinor/fusion-framework/commit/cf67e87c0bf83230fa77ff7a66254cd615675c34)]:
  - @equinor/fusion-framework-cli@10.7.3
  - @equinor/fusion-framework-react-app@6.0.8
  - @equinor/fusion-framework@7.3.6
  - @equinor/fusion-framework-module-app@6.1.9
  - @equinor/fusion-framework-module-service-discovery@8.0.10
  - @equinor/fusion-framework-react@7.4.6

## 1.0.38

### Patch Changes

- Updated dependencies [[`79f1205`](https://github.com/equinor/fusion-framework/commit/79f120535caf65e5f2a97dbca666165b55e53320)]:
  - @equinor/fusion-framework-cli@10.7.2

## 1.0.37

### Patch Changes

- Updated dependencies [[`aac72ce`](https://github.com/equinor/fusion-framework/commit/aac72ce780588c72eb517d3e8c4860f002cc570d), [`5139102`](https://github.com/equinor/fusion-framework/commit/5139102838c30f73f3fcbc81fb6e78814f86445c), [`e164abc`](https://github.com/equinor/fusion-framework/commit/e164abcf52ff84d181ed5406d2a28441d54da9a8), [`6f104e2`](https://github.com/equinor/fusion-framework/commit/6f104e2ed191e77c6127376e035bbf7af80f166b)]:
  - @equinor/fusion-framework-cli@10.7.1
  - @equinor/fusion-framework-react@7.4.5
  - @equinor/fusion-framework-module-http@6.2.4
  - @equinor/fusion-framework-react-app@6.0.7
  - @equinor/fusion-framework@7.3.5
  - @equinor/fusion-framework-module-app@6.1.8
  - @equinor/fusion-framework-module-service-discovery@8.0.9

## 1.0.36

### Patch Changes

- Updated dependencies [[`5da6b2d`](https://github.com/equinor/fusion-framework/commit/5da6b2d4cb7fb93ff3784753a0052d3362ab828d)]:
  - @equinor/fusion-framework-cli@10.7.0
  - @equinor/fusion-framework-react-app@6.0.6
  - @equinor/fusion-framework@7.3.4
  - @equinor/fusion-framework-react@7.4.4

## 1.0.35

### Patch Changes

- Updated dependencies [[`4b3a72b`](https://github.com/equinor/fusion-framework/commit/4b3a72b57d1069ea4e3fc72d852cbef03bf00d60), [`e3de5fa`](https://github.com/equinor/fusion-framework/commit/e3de5fa01528705f8032f673bb03fe48ac97a152), [`8362ea2`](https://github.com/equinor/fusion-framework/commit/8362ea223dd9909cb523f0353c80d52aab573a5f)]:
  - @equinor/fusion-framework-cli@10.6.1
  - @equinor/fusion-framework-module-app@6.1.8
  - @equinor/fusion-framework-react-app@6.0.5
  - @equinor/fusion-framework-react@7.4.3

## 1.0.34

### Patch Changes

- Updated dependencies [[`378f897`](https://github.com/equinor/fusion-framework/commit/378f89707a357d165b84ea82b74147b7f0d87f52)]:
  - @equinor/fusion-framework-module-app@6.1.7
  - @equinor/fusion-framework-cli@10.6.0
  - @equinor/fusion-framework-react-app@6.0.4
  - @equinor/fusion-framework-react@7.4.3

## 1.0.33

### Patch Changes

- Updated dependencies [[`4ab33e9`](https://github.com/equinor/fusion-framework/commit/4ab33e91d827d4ff28947eab6c856e9e49866a6f), [`abb3560`](https://github.com/equinor/fusion-framework/commit/abb3560a22ad8830df19904272035458433f4237), [`8c6c598`](https://github.com/equinor/fusion-framework/commit/8c6c598fce973f9c24426d5e108cc3301d2da139), [`fdd057e`](https://github.com/equinor/fusion-framework/commit/fdd057e0920ffb93e07b6338e3ff592a65dabbc6), [`1ad39f5`](https://github.com/equinor/fusion-framework/commit/1ad39f509a33627f2ad877a4125386a80ab8f510)]:
  - @equinor/fusion-framework-cli@10.6.0
  - @equinor/fusion-framework-module-service-discovery@8.0.8
  - @equinor/fusion-framework-react@7.4.3
  - @equinor/fusion-framework-module@4.3.7
  - @equinor/fusion-framework-module-http@6.2.3
  - @equinor/fusion-framework-module-msal@4.0.2
  - @equinor/fusion-framework-module-app@6.1.6
  - @equinor/fusion-framework@7.3.3
  - @equinor/fusion-framework-react-app@6.0.3

## 1.0.32

### Patch Changes

- Updated dependencies [[`a1deeb0`](https://github.com/equinor/fusion-framework/commit/a1deeb07fd60c61eecd61ef038544ecb7c274271)]:
  - @equinor/fusion-framework-cli@10.5.5

## 1.0.31

### Patch Changes

- Updated dependencies [[`b547618`](https://github.com/equinor/fusion-framework/commit/b547618f2dfbebc350f4285c36ab481f591c0c5c)]:
  - @equinor/fusion-framework-cli@10.5.4

## 1.0.30

### Patch Changes

- Updated dependencies [[`012e69c`](https://github.com/equinor/fusion-framework/commit/012e69cacf0601c00de550545fa8cd93538f12c8), [`5bc278a`](https://github.com/equinor/fusion-framework/commit/5bc278a456d5b4b258f82a83a54558df45124427)]:
  - @equinor/fusion-framework-cli@10.5.3
  - @equinor/fusion-framework@7.3.2
  - @equinor/fusion-framework-react-app@6.0.2
  - @equinor/fusion-framework-react@7.4.2

## 1.0.29

### Patch Changes

- [#2848](https://github.com/equinor/fusion-framework/pull/2848) [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d) Thanks [@odinr](https://github.com/odinr)! - Refactored imports to use `type` when importing types from a module, to conform with the `useImportType` rule in Biome.

- Updated dependencies [[`ba5d12e`](https://github.com/equinor/fusion-framework/commit/ba5d12eba0a38db412353765e997d02c1fbb478d), [`c1c9dfa`](https://github.com/equinor/fusion-framework/commit/c1c9dfa5bf0323ab4e146c45c475fa4f6af61088), [`811f1a0`](https://github.com/equinor/fusion-framework/commit/811f1a0139ff4d1b0c3fba1ec2b77cc84ba080d1), [`6efabb7`](https://github.com/equinor/fusion-framework/commit/6efabb7837a97319e976e122db855d8b88b031a6), [`1953dd2`](https://github.com/equinor/fusion-framework/commit/1953dd217d85fa4880856b2c97b6305fcbaf2e24), [`dcd2fb1`](https://github.com/equinor/fusion-framework/commit/dcd2fb1394e175d0cc2a4289ed3ede8e0271d67d), [`6961024`](https://github.com/equinor/fusion-framework/commit/6961024f4ea330ac5d742037623834ee95b05b2b)]:
  - @equinor/fusion-framework-module@4.3.6
  - @equinor/fusion-framework-module-http@6.2.2
  - @equinor/fusion-framework-module-app@6.1.5
  - @equinor/fusion-framework-cli@10.5.2
  - @equinor/fusion-framework-react-app@6.0.1
  - @equinor/fusion-framework-module-msal@4.0.1
  - @equinor/fusion-framework-module-service-discovery@8.0.7
  - @equinor/fusion-framework-react@7.4.1
  - @equinor/fusion-framework@7.3.1

## 1.0.28

### Patch Changes

- Updated dependencies [[`4e2b961`](https://github.com/equinor/fusion-framework/commit/4e2b961ac6ace80b95f2795b3f3b839c763cbb28), [`59348f0`](https://github.com/equinor/fusion-framework/commit/59348f02f7ced10782691f69bae32274b88a4b53)]:
  - @equinor/fusion-framework-cli@10.5.1

## 1.0.27

### Patch Changes

- Updated dependencies [[`ea4b522`](https://github.com/equinor/fusion-framework/commit/ea4b5221b30719289fc947b5dbb0acd3ea52ffaa), [`ea4b522`](https://github.com/equinor/fusion-framework/commit/ea4b5221b30719289fc947b5dbb0acd3ea52ffaa), [`ea4b522`](https://github.com/equinor/fusion-framework/commit/ea4b5221b30719289fc947b5dbb0acd3ea52ffaa), [`ea4b522`](https://github.com/equinor/fusion-framework/commit/ea4b5221b30719289fc947b5dbb0acd3ea52ffaa), [`ea4b522`](https://github.com/equinor/fusion-framework/commit/ea4b5221b30719289fc947b5dbb0acd3ea52ffaa)]:
  - @equinor/fusion-framework-module-msal@4.0.0
  - @equinor/fusion-framework-react@7.4.0
  - @equinor/fusion-framework-react-app@6.0.0
  - @equinor/fusion-framework@7.3.0
  - @equinor/fusion-framework-cli@10.5.0
  - @equinor/fusion-framework-module-app@6.1.4
  - @equinor/fusion-framework-module-http@6.2.1
  - @equinor/fusion-framework-module-service-discovery@8.0.6

## 1.0.26

### Patch Changes

- Updated dependencies [[`c2ffb02`](https://github.com/equinor/fusion-framework/commit/c2ffb026edacd3dc9eed570dc83aa71c3e58adea)]:
  - @equinor/fusion-framework-cli@10.4.2
  - @equinor/fusion-framework-react-app@5.5.4

## 1.0.25

### Patch Changes

- Updated dependencies [[`0f87836`](https://github.com/equinor/fusion-framework/commit/0f878368780f57df07dc766bc0afb945ca1346ce), [`25dfe68`](https://github.com/equinor/fusion-framework/commit/25dfe68275c4da267cda9a0699dc123e5febc708)]:
  - @equinor/fusion-framework-cli@10.4.1
  - @equinor/fusion-framework-module-app@6.1.4
  - @equinor/fusion-framework-react-app@5.5.4
  - @equinor/fusion-framework-react@7.3.8
  - @equinor/fusion-framework-module-service-discovery@8.0.5
  - @equinor/fusion-framework@7.2.16

## 1.0.24

### Patch Changes

- Updated dependencies [[`22219ab`](https://github.com/equinor/fusion-framework/commit/22219ab3c07b5578c48a012632fe16d9a823a3bf)]:
  - @equinor/fusion-framework-react-app@5.5.3

## 1.0.23

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.4.0
  - @equinor/fusion-framework-react-app@5.5.2

## 1.0.22

### Patch Changes

- Updated dependencies []:
  - @equinor/fusion-framework-cli@10.4.0
  - @equinor/fusion-framework@7.2.15
  - @equinor/fusion-framework-module-app@6.1.3
  - @equinor/fusion-framework-react-app@5.5.1
  - @equinor/fusion-framework-react@7.3.7

## 1.0.21

### Patch Changes

- Updated dependencies [[`81a8e9b`](https://github.com/equinor/fusion-framework/commit/81a8e9b2201be89801eddfc8f84f989c3cab26cc), [`a567179`](https://github.com/equinor/fusion-framework/commit/a567179009e1e2f710acb3bf707be0b1f3d7d02b), [`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb), [`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb), [`a466c37`](https://github.com/equinor/fusion-framework/commit/a466c371a47d47b6d7a037dd5343bb71972dfc70), [`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb), [`83a7ee9`](https://github.com/equinor/fusion-framework/commit/83a7ee971785343bccedc2d72cc02486193615af), [`7897219`](https://github.com/equinor/fusion-framework/commit/789721988959ea21a4ebe769128d5a92de90a678), [`6ead547`](https://github.com/equinor/fusion-framework/commit/6ead547b869cd8a431876e4316c18cb98094a6fb)]:
  - @equinor/fusion-framework-cli@10.4.0
  - @equinor/fusion-framework-module-app@6.1.3
  - @equinor/fusion-framework-react-app@5.5.0
  - @equinor/fusion-framework@7.2.14
  - @equinor/fusion-framework-react@7.3.6

## 1.0.20

### Patch Changes

- [#2675](https://github.com/equinor/fusion-framework/pull/2675) [`e36756d`](https://github.com/equinor/fusion-framework/commit/e36756dfff11ca06957a9132df6a89ba47eba338) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore: bump vite from 5.4.3 to 6.0.7

- Updated dependencies [[`9ccfe80`](https://github.com/equinor/fusion-framework/commit/9ccfe8024de221ce5b26beec6ab230dfa635f759), [`e36756d`](https://github.com/equinor/fusion-framework/commit/e36756dfff11ca06957a9132df6a89ba47eba338), [`04f0597`](https://github.com/equinor/fusion-framework/commit/04f059702b665c8ec079daba9ba8b8b21eadf9a2), [`add2e98`](https://github.com/equinor/fusion-framework/commit/add2e98d23e683a801729e9af543cfa15c574e27), [`4e1e47d`](https://github.com/equinor/fusion-framework/commit/4e1e47d3250027b757ad647534cffcb35add1011), [`9c2b6c5`](https://github.com/equinor/fusion-framework/commit/9c2b6c5f97203aa793dc76a8fcd8c3ec3c7eb810), [`809bee0`](https://github.com/equinor/fusion-framework/commit/809bee089d5d84799a3834294ca02937eaa46a0e)]:
  - @equinor/fusion-framework-cli@10.3.6
  - @equinor/fusion-framework-module-app@6.1.2
  - @equinor/fusion-framework-module-service-discovery@8.0.4
  - @equinor/fusion-framework-react-app@5.4.2
  - @equinor/fusion-framework-react@7.3.5
  - @equinor/fusion-framework@7.2.13

## 1.0.19

### Patch Changes

- Updated dependencies [[`f60748b`](https://github.com/equinor/fusion-framework/commit/f60748b4f3980f00fa3aed131fef97513f1424c6)]:
  - @equinor/fusion-framework-cli@10.3.5

## 1.0.18

### Patch Changes

- Updated dependencies [[`dfb69b5`](https://github.com/equinor/fusion-framework/commit/dfb69b5d710503cbcec35be70e6e50dd0b9a34f7)]:
  - @equinor/fusion-framework-cli@10.3.4

## 1.0.17

### Patch Changes

- Updated dependencies [[`270f2ba`](https://github.com/equinor/fusion-framework/commit/270f2ba5c7447fff79e3a54130c10614aa35fea7), [`59ab642`](https://github.com/equinor/fusion-framework/commit/59ab6424f3ce80649f42ddb6804b46f6789607ba)]:
  - @equinor/fusion-framework-cli@10.3.3
  - @equinor/fusion-framework-module-app@6.1.1
  - @equinor/fusion-framework@7.2.12
  - @equinor/fusion-framework-react-app@5.4.1
  - @equinor/fusion-framework-react@7.3.4

## 1.0.16

### Patch Changes

- Updated dependencies [[`98dfe48`](https://github.com/equinor/fusion-framework/commit/98dfe48602531c9b364ea7efe355392567c26f7c)]:
  - @equinor/fusion-framework-cli@10.3.2

## 1.0.15

### Patch Changes

- Updated dependencies [[`b136b45`](https://github.com/equinor/fusion-framework/commit/b136b4565da1af09c8447956716f3d9f0ea91698)]:
  - @equinor/fusion-framework-cli@10.3.1

## 1.0.14

### Patch Changes

- Updated dependencies [[`c3ba9f1`](https://github.com/equinor/fusion-framework/commit/c3ba9f109d9f96d6dc6ee2f0ddac00c8b3090982), [`c3ba9f1`](https://github.com/equinor/fusion-framework/commit/c3ba9f109d9f96d6dc6ee2f0ddac00c8b3090982), [`c3ba9f1`](https://github.com/equinor/fusion-framework/commit/c3ba9f109d9f96d6dc6ee2f0ddac00c8b3090982)]:
  - @equinor/fusion-framework-cli@10.3.0
  - @equinor/fusion-framework-module-app@6.1.0
  - @equinor/fusion-framework-react-app@5.4.0
  - @equinor/fusion-framework-react@7.3.3

## 1.0.13

### Patch Changes

- Updated dependencies [[`1f9da67`](https://github.com/equinor/fusion-framework/commit/1f9da67df85f466763788039c9f0df67164eb391)]:
  - @equinor/fusion-framework-cli@10.2.5

## 1.0.12

### Patch Changes

- Updated dependencies [[`00fb17d`](https://github.com/equinor/fusion-framework/commit/00fb17d9e753462a7acf6a34281a50194b94db20)]:
  - @equinor/fusion-framework-cli@10.2.4

## 1.0.11

### Patch Changes

- Updated dependencies [[`445760c`](https://github.com/equinor/fusion-framework/commit/445760ce73e1d76303c83c367a394adfb5b7a479)]:
  - @equinor/fusion-framework-cli@10.2.3

## 1.0.10

### Patch Changes

- Updated dependencies [[`8dfb437`](https://github.com/equinor/fusion-framework/commit/8dfb4370d1c961a1f24af93344034facaef87646)]:
  - @equinor/fusion-framework-cli@10.2.2
  - @equinor/fusion-framework-react-app@5.3.1
  - @equinor/fusion-framework-react@7.3.3
  - @equinor/fusion-framework-module-app@6.0.3
  - @equinor/fusion-framework-module-service-discovery@8.0.3
  - @equinor/fusion-framework@7.2.11

## 1.0.9

### Patch Changes

- Updated dependencies [[`71f2de5`](https://github.com/equinor/fusion-framework/commit/71f2de516bbbb270e8c110197fb7c90288075b05)]:
  - @equinor/fusion-framework-cli@10.2.1

## 1.0.8

### Patch Changes

- Updated dependencies [[`9d1cb90`](https://github.com/equinor/fusion-framework/commit/9d1cb9003fa10e7ccaa95c20ef86f0a618034641), [`9d1cb90`](https://github.com/equinor/fusion-framework/commit/9d1cb9003fa10e7ccaa95c20ef86f0a618034641)]:
  - @equinor/fusion-framework-react-app@5.3.0
  - @equinor/fusion-framework-cli@10.2.0
  - @equinor/fusion-framework@7.2.10
  - @equinor/fusion-framework-react@7.3.2

## 1.0.7

### Patch Changes

- Updated dependencies [[`71d57c2`](https://github.com/equinor/fusion-framework/commit/71d57c2955861e86f8026068fb7cd4fe39b195f6)]:
  - @equinor/fusion-framework-cli@10.1.0

## 1.0.6

### Patch Changes

- Updated dependencies [[`29565b8`](https://github.com/equinor/fusion-framework/commit/29565b80d1fd2287a91009e3315da852665886ec), [`4570ffb`](https://github.com/equinor/fusion-framework/commit/4570ffb0f3bf1561bdd679c9280de83dda0d9bf8), [`1a59364`](https://github.com/equinor/fusion-framework/commit/1a59364477520859a00152e182cdbc4f8f271a27)]:
  - @equinor/fusion-framework-cli@10.0.4
  - @equinor/fusion-framework-react-app@5.2.12
  - @equinor/fusion-framework-react@7.3.1
  - @equinor/fusion-framework-module-app@6.0.2
  - @equinor/fusion-framework-module-service-discovery@8.0.2
  - @equinor/fusion-framework@7.2.9

## 1.0.5

### Patch Changes

- Updated dependencies [[`248ee1f`](https://github.com/equinor/fusion-framework/commit/248ee1f83978a158dfb88dd47d8e8bcaac0e3574)]:
  - @equinor/fusion-framework-module-app@6.0.1
  - @equinor/fusion-framework-cli@10.0.3
  - @equinor/fusion-framework-react-app@5.2.11
  - @equinor/fusion-framework-react@7.3.0

## 1.0.4

### Patch Changes

- Updated dependencies [[`e188193`](https://github.com/equinor/fusion-framework/commit/e188193a09802cfb74bd8aeaa8713b75b10a0638)]:
  - @equinor/fusion-framework-cli@10.0.3

## 1.0.3

### Patch Changes

- Updated dependencies [[`65f03fa`](https://github.com/equinor/fusion-framework/commit/65f03fa01b71d387874dbe8ae21163c7c1c3d4b8)]:
  - @equinor/fusion-framework-cli@10.0.2

## 1.0.2

### Patch Changes

- Updated dependencies [[`e78861a`](https://github.com/equinor/fusion-framework/commit/e78861a17cb0174ad96cd05e1b873e5fee42660f)]:
  - @equinor/fusion-framework-cli@10.0.1

## 1.0.1

### Patch Changes

- Updated dependencies [[`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251), [`e11ad64`](https://github.com/equinor/fusion-framework/commit/e11ad64a42210443bdfd9ab9eb2fb95e7e345251)]:
  - @equinor/fusion-framework-cli@10.0.0
  - @equinor/fusion-framework-module-app@6.0.0
  - @equinor/fusion-framework-react-app@5.2.10
  - @equinor/fusion-framework-react@7.3.0
