import { NxWebpackPlugin } from '@nx/webpack';
import { join } from 'path';

export default {
  experiments: {
    outputModule: true,
  },
  module: {
    parser: {
      javascript: {
        importMeta: false,
      },
    },
  },
  output: {
    path: join(import.meta.dirname, '../../dist/apps/demo-express'),
    module: true,
    chunkFormat: 'module',
    library: {
      type: 'module',
    },
  },
  externalsPresets: {
    node: true,
  },
  externalsType: 'module',
  externals: [
    ({ request }, callback) => {
      if (
        request &&
        !request.startsWith('.') &&
        !request.startsWith('/') &&
        !request.includes('!') &&
        request !== 'nestjs-redox' &&
        !request.startsWith('nestjs-redox/')
      ) {
        return callback(null, `module ${request}`);
      }
      callback();
    },
  ],
  plugins: [
    new NxWebpackPlugin({
      target: 'node',
      compiler: 'tsc',
      main: './src/main.ts',
      tsConfig: './tsconfig.app.json',
      assets: ['./src/assets'],
      optimization: false,
      sourceMap: true,
      outputHashing: 'none',
      externalDependencies: 'none',
      mergeExternals: true,
    }),
    {
      apply(compiler) {
        compiler.options.optimization.concatenateModules = false;
      },
    },
  ],
};
