import { useEffect, useRef, useState } from 'react';

/**
 * Interactive "watch a consult document itself" demo.
 * Press Play → transcript streams in with abbreviation chips, SOAP fields
 * autofill, a conflict card pauses for the clinician's choice, then a done banner.
 * Ported from the v1 dc-runtime state machine into a React island.
 */

interface Line {
  at: number;
  speaker: string;
  speakerColor: string;
  text: string;
  chips: string[];
}

const ALL_LINES: Line[] = [
  { at: 1, speaker: 'DR. MEHTA', speakerColor: 'var(--green)', text: 'Good morning — what brings you in today?', chips: [] },
  { at: 2, speaker: 'PATIENT', speakerColor: '#A07B43', text: "I've been short of breath since Tuesday. It's worse climbing stairs.", chips: [] },
  { at: 3, speaker: 'DR. MEHTA', speakerColor: 'var(--green)', text: 'Noting: pt c/o SOB on exertion, hx of HTN, currently on lisinopril b.i.d.', chips: ['SOB → shortness of breath', 'HTN → hypertension', 'b.i.d. → twice daily'] },
  { at: 5, speaker: 'DR. MEHTA', speakerColor: 'var(--green)', text: "Let's get a chest X-ray and see you again in a week.", chips: [] },
];

export default function AmbientDemo() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [resolution, setResolution] = useState<'keep' | 'override' | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const clear = () => { if (timer.current) { clearInterval(timer.current); timer.current = null; } };

  useEffect(() => {
    if (!playing) { clear(); return; }
    timer.current = setInterval(() => {
      setStep((s) => {
        // Pause at the conflict (step 6) until resolved.
        if (s === 6) return s;
        if (s >= 8) { setPlaying(false); return s; }
        return s + 1;
      });
    }, 1600);
    return clear;
  }, [playing]);

  // When the conflict is resolved, advance and resume.
  useEffect(() => {
    if (resolution && step === 6) setStep(7);
  }, [resolution]);

  const play = () => { setStep(1); setResolution(null); setPlaying(true); };
  const resolve = (kind: 'keep' | 'override') => {
    if (step !== 6 || resolution) return;
    setResolution(kind);
  };

  const live = playing || (step > 0 && step < 8);
  const waiting = step === 6 && !resolution;
  const done = step >= 8;

  const statusLabel = done ? 'NOTE READY' : waiting ? 'AWAITING YOUR CHOICE' : live ? 'RECORDING' : 'IDLE';
  const statusBg = done ? 'var(--green-bg)' : waiting ? '#FBF4E6' : live ? '#FDEFEC' : 'var(--surface-2)';
  const statusDot = done ? 'var(--green-light)' : waiting ? '#D9B872' : live ? '#D9482B' : 'var(--text-muted)';
  const statusColor = done ? 'var(--green)' : waiting ? '#A07B43' : live ? '#B23A20' : 'var(--text-muted)';
  const micLabel = done ? 'Stopped' : waiting ? 'Paused — resolve the conflict' : live ? 'Listening…' : 'Mic ready';
  const playLabel = step === 0 ? '▶  Play' : done ? '↻  Replay' : waiting ? '· · ·' : '❚❚ Playing';

  const aText = resolution === 'keep'
    ? 'Exertional dyspnea, r/o cardiac cause. (your wording kept)'
    : 'Dyspnea on exertion ×3 days; poorly controlled hypertension; rule out cardiac etiology.';

  const fieldBox: React.CSSProperties = { border: '1px solid var(--border-2)', borderRadius: 11, padding: '11px 13px', background: 'var(--surface)', animation: 'hvFadeUp 0.45s ease both' };
  const conflictBox: React.CSSProperties = { border: '1.5px solid #EBC78A', borderRadius: 11, padding: '11px 13px', background: 'var(--accent-orange-bg)', animation: 'hvFadeUp 0.45s ease both' };
  const emptyBox: React.CSSProperties = { border: '1px dashed var(--border-2)', borderRadius: 11, padding: '11px 13px', background: 'transparent' };
  const aiBadge: React.CSSProperties = { fontSize: 10, fontWeight: 700, color: 'var(--green)', background: 'var(--green-bg)', borderRadius: 999, padding: '2px 8px' };
  const youBadge: React.CSSProperties = { fontSize: 10, fontWeight: 700, color: '#A07B43', background: '#FBF4E6', borderRadius: 999, padding: '2px 8px' };

  const soapFields = [
    { label: 'S · SUBJECTIVE', labelColor: 'var(--green)', show: step >= 4, text: 'Shortness of breath ×3 days, worse on exertion. On lisinopril twice daily.', badge: 'AI', badgeStyle: aiBadge },
    { label: 'O · OBJECTIVE', labelColor: 'var(--green)', show: step >= 5, text: 'BP 142/91 · HR 88 · SpO₂ 95% · mild expiratory wheeze.', badge: 'AI', badgeStyle: aiBadge },
  ];

  const wave = (d: number): React.CSSProperties => ({
    width: 3, height: 16, background: d % 2 ? 'var(--green-light)' : 'var(--green-light)', borderRadius: 2, transformOrigin: 'center',
    animation: (live && !waiting) ? `hvWave 1.1s ease-in-out ${d * 0.15}s infinite` : 'none',
  });

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border-2)', borderRadius: 20, boxShadow: '0 36px 90px -36px rgba(31,58,14,0.35)', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 22px', borderBottom: '1px solid var(--surface-2)', background: 'var(--surface-2)', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            onClick={play}
            style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, fontWeight: 700, border: 'none', borderRadius: 999, padding: '9px 18px', cursor: 'pointer', transition: 'transform 0.2s ease', color: (step === 0 || done) ? '#FFFFFF' : 'var(--bg)', background: (step === 0 || done) ? 'var(--green)' : 'var(--text)' }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = '')}
          >{playLabel}</button>
          <span style={{ fontFamily: "'Sora', sans-serif", fontSize: 14, fontWeight: 600, color: 'var(--text-body)' }}>Watch a consult document itself</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, borderRadius: 999, padding: '5px 13px', background: statusBg }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: statusDot, animation: 'hvPulse 1.6s ease infinite' }}></span>
          <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.05em', color: statusColor }}>{statusLabel}</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', minHeight: 420 }} className="ambient-demo-grid">
        {/* Transcript */}
        <div style={{ padding: 22, borderRight: '1px solid var(--surface-2)', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Ambient transcript</div>
          {ALL_LINES.map((l, i) => step >= l.at && (
            <div key={i} style={{ animation: 'hvFadeUp 0.45s ease both' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: l.speakerColor }}>{l.speaker}</div>
              <div style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--text-body)' }}>{l.text}</div>
              {l.chips.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                  {l.chips.map((chip, ci) => (
                    <span key={ci} style={{ fontSize: 12, fontWeight: 700, background: 'var(--green-bg)', color: 'var(--green)', border: '1px solid var(--green-bg)', borderRadius: 999, padding: '3px 10px' }}>{chip}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
          {step === 0 && (
            <div style={{ fontSize: 14, color: 'var(--text-muted)', background: 'var(--surface-2)', border: '1px dashed var(--border-2)', borderRadius: 11, padding: '14px 16px' }}>
              Press <strong>▶ Play</strong> to start the simulated consult.
            </div>
          )}
          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'flex-end', gap: 3, height: 20 }}>
            {[0, 1, 2, 3, 4, 5].map((d) => <span key={d} style={wave(d)}></span>)}
            <span style={{ fontSize: 11.5, color: 'var(--text-muted)', marginLeft: 8, fontWeight: 700 }}>{micLabel}</span>
          </div>
        </div>

        {/* SOAP */}
        <div style={{ padding: 22, background: 'var(--surface-2)', display: 'flex', flexDirection: 'column', gap: 11 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>SOAP draft</div>
            <div style={{ fontSize: 10.5, fontWeight: 700, color: (live && !waiting) ? 'var(--green)' : 'var(--text-muted)', background: (live && !waiting) ? 'var(--green-bg)' : 'var(--surface-2)', borderRadius: 999, padding: '3px 9px' }}>AI autofilling</div>
          </div>

          {soapFields.map((f, i) => (
            <div key={i} style={f.show ? fieldBox : emptyBox}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: f.labelColor }}>{f.label}</div>
                {f.show && <div style={f.badgeStyle}>{f.badge}</div>}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-body)', lineHeight: 1.5, marginTop: 4 }}>{f.show ? f.text : '—'}</div>
            </div>
          ))}

          {/* Assessment — the conflict field */}
          <div style={step === 6 ? conflictBox : (step >= 7 ? fieldBox : emptyBox)}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: step === 6 ? '#A07B43' : 'var(--green)' }}>
                {step === 6 ? 'A · ASSESSMENT — you edited this field' : 'A · ASSESSMENT'}
              </div>
              {step >= 7 && <div style={resolution === 'keep' ? youBadge : aiBadge}>{resolution === 'keep' ? 'Yours' : 'AI'}</div>}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-body)', lineHeight: 1.5, marginTop: 4 }}>
              {step === 6
                ? 'AI suggests: "dyspnea on exertion; poorly controlled HTN; r/o cardiac etiology." Your edit differs.'
                : (step >= 7 ? aText : '—')}
            </div>
            {step === 6 && (
              <div style={{ display: 'flex', gap: 8, marginTop: 9 }}>
                <button onClick={() => resolve('keep')} style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 999, padding: '5px 14px', background: 'var(--surface)', cursor: 'pointer', transition: 'background 0.2s ease' }}
                  onMouseOver={(e) => (e.currentTarget.style.background = '#FBF4E6')} onMouseOut={(e) => (e.currentTarget.style.background = 'var(--surface)')}>Keep mine</button>
                <button onClick={() => resolve('override')} style={{ fontSize: 12, fontWeight: 700, color: '#FFFFFF', border: 'none', borderRadius: 999, padding: '5px 14px', background: 'var(--green)', cursor: 'pointer', transition: 'background 0.2s ease' }}
                  onMouseOver={(e) => (e.currentTarget.style.background = '#2F6113')} onMouseOut={(e) => (e.currentTarget.style.background = 'var(--green)')}>Override with AI</button>
              </div>
            )}
          </div>

          {/* Plan */}
          <div style={step >= 8 ? fieldBox : emptyBox}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--green)' }}>P · PLAN</div>
              {step >= 8 && <div style={aiBadge}>AI</div>}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-body)', lineHeight: 1.5, marginTop: 4 }}>
              {step >= 8 ? 'Chest X-ray ordered · follow-up in 7 days · continue lisinopril.' : '—'}
            </div>
          </div>

          {done && (
            <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--green)', background: 'var(--green-bg)', borderRadius: 11, padding: '12px 15px', animation: 'hvFadeUp 0.45s ease both' }}>
              ✓ Note ready — review took 40 seconds, not 20 minutes.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
