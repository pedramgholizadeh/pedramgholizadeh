'use client';

import dynamic from 'next/dynamic';
import { SceneFallback } from './SceneFallback';

/**
 * Client boundary for the WebGL bundle. Keeping next/dynamic here (rather than
 * in the server page) allows ssr:false and keeps the scene out of the RSC graph.
 */
const WorkspaceCanvas = dynamic(() => import('./WorkspaceCanvas'), {
  ssr: false,
  loading: () => <SceneFallback />,
});

export function WorkspaceLayer() {
  return <WorkspaceCanvas />;
}
