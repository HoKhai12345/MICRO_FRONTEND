import { ModuleFederationConfig } from '@nx/module-federation';

const config: ModuleFederationConfig = {
  name: 'sample',
  exposes: {
    './Routes': 'apps/sample/src/app/remote-entry/entry.routes.ts',
  },
  shared: (libraryName, sharedConfig) => {
    if (libraryName === 'maplibre-gl') {
      return {
        ...sharedConfig,
        singleton: true,
        version: '5.16.0', // Điền đúng version trong package.json của bạn vào đây
      };
    }

    if (
      libraryName === '@ngx-translate/core' ||
      libraryName === '@ngx-translate/http-loader'
    ) {
      return {
        ...sharedConfig,
        singleton: true, // Bắt buộc phải là singleton
        strictVersion: true,
      };
    }
  },
};

/**
 * Nx requires a default export of the config to allow correct resolution of the module federation graph.
 **/
export default config;
