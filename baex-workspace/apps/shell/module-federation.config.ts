import { ModuleFederationConfig } from '@nx/module-federation';

const config: ModuleFederationConfig = {
  name: 'shell',
  remotes: ['auth', 'sample'],
  shared: (libraryName, sharedConfig) => {
    if (libraryName === 'maplibre-gl') {
      return {
        ...sharedConfig,
        singleton: true,
        version: '5.16.0',
      };
    }
    if (libraryName === '@ngx-translate/core') {
      return {
        ...sharedConfig,
        singleton: true,
        strictVersion: true,
      };
    }
    return sharedConfig;
  },
};

export default config;
