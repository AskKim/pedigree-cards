/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Shareable Pedigree Cards & Breeder Showcase Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-cards`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-cards',
  version: '0.1.0-alpha.3',
  moduleId: 'pedigree-cards',
  kind: 'panel',
  title: 'Shareable Pedigree Cards & Breeder Showcase Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
    '@engine/render/htmlDocument',
  ]),
  sourceFileCount: 6,
  sourceFiles: Object.freeze([
    'src/domain/breederShowcaseContent.ts',
    'src/components/Watermark.tsx',
    'src/components/animalPhotoGallery/AnimalPhotoShowcase.tsx',
    'src/domain/breederShowcase.ts',
    'src/domain/photoWatermark.ts',
    'src/domain/shareablePedigreeCard.ts',
  ]),
});
