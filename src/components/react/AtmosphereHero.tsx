import { useState } from 'react';
import { Flame, Sun, Sunrise, Compass, Play } from 'lucide-react';

type TimeOfDay = 'dawn' | 'noon' | 'dusk';

const ATMOSPHERES: Record<
  TimeOfDay,
  {
    label: string;
    temp: string;
    skyGradient: string;
    glowColor: string;
    note: string;
  }
> = {
  dawn: {
    label: 'Dawn Mist',
    temp: 'Early fog, pine needles, cold river',
    skyGradient:
      'radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.42 0.08 220 / 0.32), transparent 70%), radial-gradient(circle at 80% 30%, oklch(0.72 0.12 68 / 0.16), transparent 55%)',
    glowColor: 'oklch(0.72 0.12 200 / 0.25)',
    note: 'Morning mist drifting through spruce valleys.',
  },
  noon: {
    label: 'Golden Noon',
    temp: 'Warm sunbeams, clear mountain air',
    skyGradient:
      'radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.65 0.13 85 / 0.26), transparent 70%), radial-gradient(circle at 20% 40%, oklch(0.68 0.11 142 / 0.18), transparent 55%)',
    glowColor: 'oklch(0.80 0.14 82 / 0.25)',
    note: 'Crisp daylight over timber cabins and stone paths.',
  },
  dusk: {
    label: 'Campfire Dusk',
    temp: 'Lanterns lit, crackling hearth, quiet woods',
    skyGradient:
      'radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.55 0.16 55 / 0.30), transparent 70%), radial-gradient(circle at 75% 65%, oklch(0.76 0.16 68 / 0.22), transparent 55%)',
    glowColor: 'oklch(0.76 0.16 68 / 0.35)',
    note: 'Lantern light against weathered Conquest stone.',
  },
};

export default function AtmosphereHero() {
  const [time, setTime] = useState<TimeOfDay>('dusk');
  const current = ATMOSPHERES[time];

  return (
    <section
      style={{
        position: 'relative',
        overflow: 'hidden',
        paddingBlock: '88px 72px',
        borderBottom: '1px solid var(--border-subtle)',
        backgroundImage: current.skyGradient,
        transition: 'background-image 500ms var(--ease-out)',
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          {/* Left: Cozy Channel Intro */}
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                borderRadius: 'var(--radius-pill)',
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-medium)',
                fontSize: '0.8rem',
                color: 'var(--accent)',
                marginBottom: '20px',
              }}
              className="font-mono"
            >
              <Compass size={14} />
              <span>CONQUEST RESOURCE PACK · SURVIVAL</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                lineHeight: 1.08,
                marginBottom: '20px',
              }}
            >
              Slow, realistic survival in the wilds.
            </h1>

            <p
              style={{
                fontSize: '1.125rem',
                color: 'var(--text-secondary)',
                marginBottom: '32px',
                lineHeight: 1.65,
              }}
            >
              Campfires, timber cabins, and quiet exploration. Built around the{' '}
              <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                Conquest resource pack
              </strong>{' '}
              and hand-tuned shaders for a grounded, cozy Minecraft world.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a
                href="https://www.youtube.com/@zerocruft"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Play size={16} fill="currentColor" />
                <span>Watch on YouTube</span>
              </a>
              <a href="#mods" className="btn btn-secondary">
                <span>Browse Mod List</span>
              </a>
            </div>
          </div>

          {/* Right: Interactive Atmosphere & Campfire Card */}
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-lg)',
              padding: '28px',
              boxShadow: `0 24px 60px -12px ${current.glowColor}`,
              transition: 'box-shadow 400ms var(--ease-out)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px',
              }}
            >
              <span
                className="font-mono"
                style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.04em' }}
              >
                WORLD ATMOSPHERE
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--moss)',
                  backgroundColor: 'var(--moss-soft)',
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-pill)',
                }}
              >
                {current.label}
              </span>
            </div>

            <div
              style={{
                padding: '20px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-base)',
                border: '1px solid var(--border-subtle)',
                marginBottom: '20px',
              }}
            >
              <div style={{ fontWeight: 600, fontSize: '1.05rem', marginBottom: '6px' }}>
                {current.temp}
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {current.note}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              <button
                type="button"
                onClick={() => setTime('dawn')}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '12px 8px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: time === 'dawn' ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                  border: `1px solid ${time === 'dawn' ? 'var(--accent-border)' : 'var(--border-subtle)'}`,
                  color: time === 'dawn' ? 'var(--accent)' : 'var(--text-secondary)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  minHeight: '44px',
                  transition: 'all 180ms var(--ease-out)',
                }}
              >
                <Sunrise size={18} />
                <span>Dawn</span>
              </button>

              <button
                type="button"
                onClick={() => setTime('noon')}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '12px 8px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: time === 'noon' ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                  border: `1px solid ${time === 'noon' ? 'var(--accent-border)' : 'var(--border-subtle)'}`,
                  color: time === 'noon' ? 'var(--accent)' : 'var(--text-secondary)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  minHeight: '44px',
                  transition: 'all 180ms var(--ease-out)',
                }}
              >
                <Sun size={18} />
                <span>Noon</span>
              </button>

              <button
                type="button"
                onClick={() => setTime('dusk')}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '12px 8px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: time === 'dusk' ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                  border: `1px solid ${time === 'dusk' ? 'var(--accent-border)' : 'var(--border-subtle)'}`,
                  color: time === 'dusk' ? 'var(--accent)' : 'var(--text-secondary)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  minHeight: '44px',
                  transition: 'all 180ms var(--ease-out)',
                }}
              >
                <Flame size={18} />
                <span>Dusk</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
