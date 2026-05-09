import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import rootConfig from '../../eslint.config.mjs';

const eslintConfig = [
  {
    ignores: ['.next/**', 'next-env.d.ts'],
  },
  ...rootConfig,
  ...nextCoreWebVitals,
  ...nextTypescript,
];

export default eslintConfig;
