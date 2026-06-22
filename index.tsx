// Reference self-contained plugin. It reaches the core ONLY through the host SDK
// (never ../../src for values — type-only imports are erased by the build). The
// shared singletons (React, @xyflow/react, @iconify/react) are provided by the
// host at runtime; esbuild marks them external (see scripts/build-plugin.mjs).
import { Icon } from '@iconify/react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { nanoid } from 'nanoid';
import type { Host } from './nodra-plugin-sdk';

// A custom node type — uses @xyflow Handle, proving the @xyflow shim binds to
// the host's instance (same provider/store as the canvas).
function HelloNode({ data }: NodeProps) {
  const label = (data as { label?: string }).label ?? 'Hello';
  return (
    <div style={{ padding: 8, border: '1px solid #ccc', borderRadius: 8, background: '#fff' }}>
      <Handle type="target" position={Position.Top} />
      <Icon icon="mdi:hand-wave" /> {label}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export function register(host: Host) {
  host.log('hello loaded', nanoid(4));

  host.blocks.register([
    {
      id: 'hello:wave',
      name: 'Hello',
      provider: 'example',
      category: 'demo',
      source: 'iconify',
      ref: 'mdi:hand-wave',
    },
  ]);

  host.nodeTypes.register('hello', HelloNode as never);

  // Panel closes over `host` — proves react/jsx-runtime + host.flow (flow-read).
  const HelloPanel = () => {
    const count = host.flow.getNodes().length;
    return (
      <div style={{ padding: 12, fontSize: 13 }}>
        <Icon icon="mdi:information-outline" /> Hello plugin — {count} nœud(s) sur le canvas.
      </div>
    );
  };

  host.panels.register({
    id: 'hello',
    side: 'right',
    title: 'Hello',
    icon: 'mdi:hand-wave',
    component: HelloPanel,
  });
}
