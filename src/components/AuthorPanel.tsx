import { useEffect, useState, useContext, createContext } from 'react';
import { Github } from 'lucide-react';
import { author } from '../data/author';
import { useSystemStatus, type SystemStatusData } from '../hooks/useSystemStatus';

const SystemStatusContext = createContext<SystemStatusData | null>(null);

export function SystemStatusProvider({ children }: { children: React.ReactNode }) {
  const status = useSystemStatus();
  return (
    <SystemStatusContext.Provider value={status}>
      {children}
    </SystemStatusContext.Provider>
  );
}

export function useSharedSystemStatus(): SystemStatusData {
  const ctx = useContext(SystemStatusContext);
  if (!ctx) throw new Error('useSharedSystemStatus must be used within SystemStatusProvider');
  return ctx;
}

const GLITCH_QUOTES = [
  '"Navigating the datastreams of Night City..."',
  '"Navigating the datastreams of Night City..."',
  '"Navigating the datastreams of Night City..."',
  '"Navigating the datastreams of Night City..."',
  '"Navigating the datastr3ams of Night City..."',
  '"Navigating the datastreams of Night City..."',
  '"Navigating the datastreams of Night City..."',
  '"Navigating the datastreams of Night City..."',
  '"Navigating the datastr34ms of Night City..."',
  '"Navigating the datastreams of Night City..."',
  '"Navigating the datastreams of Night_City..."',
  '"Navigating the datastreams of Night City..."',
  '"Navigating the datastreams of Night City..."',
];

export function AuthorPanel() {
  const { ram, ice, uplink } = useSharedSystemStatus();
  const [glitchIdx, setGlitchIdx] = useState(0);
  const [roleGlitch, setRoleGlitch] = useState(false);

  // Glitch effect on bio text — randomly glitches ~5% of the time
  useEffect(() => {
    const timer = setInterval(() => {
      if (Math.random() < 0.06) {
        setGlitchIdx(Math.floor(Math.random() * GLITCH_QUOTES.length));
      } else {
        setGlitchIdx(0);
      }
    }, 600);
    return () => clearInterval(timer);
  }, []);

  // Role glitch — rare visual glitch on NETRUNNER
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleGlitch(Math.random() < 0.04);
    }, 500);
    return () => clearInterval(timer);
  }, []);

  const metrics = [
    { label: 'RAM', value: `${ram.value}%`, status: ram.status },
    // ICE 固定使用主色（metric-nominal → --md-tone-ok → --md-primary），
    // 与 NETRUNNER 角色色保持一致，不随数值漂移变色
    { label: 'ICE', value: `${ice.value}%`, status: 'nominal' as const },
    { label: 'UPLINK', value: `${uplink.value}MS`, status: uplink.status },
  ];

  return (
    <section className="panel author-panel" aria-labelledby="author-name">
      <img className="avatar" src={author.avatarUrl} alt="" />
      <div>
        <h1 id="author-name">{author.name}</h1>
        <a className="handle" href={author.url} target="_blank" rel="noopener noreferrer">
          <Github size={16} aria-hidden="true" />
          {author.handle}
        </a>
      </div>
      <p className={`role${roleGlitch ? ' role--glitch' : ''}`}>
        {roleGlitch ? 'N3TRUNN3R' : author.role}
      </p>
      <p className="bio">{GLITCH_QUOTES[glitchIdx]}</p>
      <dl className="metrics">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <dt>{metric.label}</dt>
            <dd className={`metric-${metric.status}`}>{metric.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}