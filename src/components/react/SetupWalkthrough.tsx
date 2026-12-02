import { useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';

interface Step {
  id: string;
  title: string;
  summary: string;
  command?: string;
}

const STEPS: Step[] = [
  {
    id: 'fabric',
    title: '1. Fabric + Core Mods',
    summary: 'Install Fabric Loader for your Minecraft version, then drop Sodium, Iris, Continuity, and Distant Horizons into your mods folder.',
  },
  {
    id: 'conquest',
    title: '2. Conquest Resource Pack',
    summary: 'Download the Conquest Resource Pack (not the Conquest Reforged modpack) and place the zip inside resourcepacks/. Enable it at the top of your active list.',
  },
  {
    id: 'gamerules',
    title: '3. Cozy Survival Gamerules',
    summary: 'Optional world rules we use for relaxed, grounded survival episodes.',
    command: '/gamerule doInsomnia false',
  },
  {
    id: 'weather',
    title: '4. Clear Mist / Campfire Time',
    summary: 'Quick commands if you are setting up a scenic build or recording a timelapse.',
    command: '/time set 12500',
  },
];

export default function SetupWalkthrough() {
  const [activeId, setActiveId] = useState<string>(STEPS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const active = STEPS.find((s) => s.id === activeId) ?? STEPS[0];

  const copyCommand = async (id: string, cmd: string) => {
    await navigator.clipboard.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Step Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {STEPS.map((step) => {
          const isActive = step.id === activeId;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveId(step.id)}
              style={{
                minHeight: '44px',
                padding: '10px 16px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--bg-surface)',
                border: `1px solid ${isActive ? 'var(--accent-border)' : 'var(--border-subtle)'}`,
                color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.9rem',
                transition: 'all 160ms var(--ease-out)',
              }}
            >
              {step.title}
            </button>
          );
        })}
      </div>

      {/* Step Content */}
      <div
        style={{
          padding: '24px',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-medium)',
        }}
      >
        <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>{active.title}</h3>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: active.command ? '18px' : '0' }}>
          {active.summary}
        </p>

        {active.command && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-base)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflowX: 'auto' }}>
              <Terminal size={16} color="var(--accent)" />
              <code className="font-mono" style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                {active.command}
              </code>
            </div>

            <button
              type="button"
              onClick={() => copyCommand(active.id, active.command!)}
              className="btn btn-secondary"
              style={{ minHeight: '36px', padding: '6px 12px', fontSize: '0.8rem' }}
            >
              {copiedId === active.id ? <Check size={14} color="var(--moss)" /> : <Copy size={14} />}
              <span>{copiedId === active.id ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
