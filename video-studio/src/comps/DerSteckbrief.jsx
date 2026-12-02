// „Der Steckbrief" — Säule 2 (Autonomous Recruiter).
//
// INHALTSANSPRUCH (CLAUDE.md Schritt 3a):
// · Achse WISSEN: Eine Stellenanzeige auf der eigenen Website ist für Menschen lesbar und
//   für Maschinen meist nichts. Erst ausgezeichnete Daten machen sie für Stellensuchmaschinen
//   auffindbar — sonst existiert die Stelle nur dort, wo bezahlt wurde.
// · INTERAKTION IM HAUPTTEIL: echter Selbsttest am eigenen Gerät (Beruf + Ort googeln,
//   nachsehen ob ein Stellen-Kasten erscheint und ob man drinsteht) mit offenem Ausgang.
//
// BEWUSSTE ZURÜCKHALTUNG BEI EINER BEHAUPTUNG: Ob und wie prominent ein Stellen-Kasten in
// Deutschland gerade ausgespielt wird, konnte ich am 01.09. nicht belastbar klären (EU-
// kartellrechtlicher Druck auf Googles Suchprodukte). Deshalb behauptet das Video NICHT,
// dass der Kasten immer erscheint — der Zuschauer prüft das selbst. Belegt und stabil ist
// dagegen der Mechanismus: schema.org/JobPosting ist der Standard, über den Stellendaten
// von Karriereseiten maschinenlesbar werden. Genau das wird gezeigt.
//
// NEUES FORMAT: Steckbrief-Formular, das sich Feld für Feld füllt, mit einem „so sieht es
// eine Maschine"-Panel daneben. Bisher: Karten, Zeitleisten, Bänder, Spalten, Suchleiste,
// Streichliste, Waage, Preisschild, Rangliste, Schiene, Tagesleiste, Tageszähler,
// Prüfschema, Quelltext, Raster, Behauptung-gegen-Quelle — kein Formular.
//
// Psychologie: OpenLoop (PFLICHT) · StepProgress (5 Felder) · LossTag · YouAre · PeakFlash
// · LoopSeam.
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring} from 'remotion';
import {MusicBed} from './MusicBed.jsx';
import {OpenLoop, StepProgress, LossTag, YouAre, PeakFlash, LoopSeam} from './Psych.jsx';

const C = {
  bg: '#08080b', ink: '#f6f5fa', muted: '#8b8a99', dim: '#56555f',
  violet: '#7c5cff', teal: '#34e3d0', red: '#ff5468', gold: '#f5b945', green: '#3ddc84',
  card: '#15141d', cardHi: '#1c1b26', border: '#26242f',
};
const FONT = "'Helvetica Neue','Arial',system-ui,sans-serif";
const MONO = "'SF Mono','Menlo','Consolas',monospace";

// 30 fps → 700 Frames ≈ 23,3 s
const F_LEN = 46;
const HOOK = 110, TEST = 115, STECK = 5 * F_LEN, FALLE = 95, POSITION = 90, CTA = 60;
const OPEN_Q = 'Findet eine Maschine eure offene Stelle?';

const FELDER = [
  {k: 'Jobtitel', v: 'Elektroniker (m/w/d)'},
  {k: 'Ort', v: 'Bad Homburg'},
  {k: 'Arbeitszeit', v: 'Vollzeit'},
  {k: 'Veröffentlicht', v: '2. September'},
  {k: 'Beschreibung', v: 'Aufgaben, Anforderungen, Kontakt'},
];

// ---------- 1) Hook ----------
const HookScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 4, fps: 30, config: {damping: 16}});
  const b = spring({frame: f - 40, fps: 30, config: {damping: 15}});
  const c = spring({frame: f - 72, fps: 30, config: {damping: 15}});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 74, gap: 26}}>
      <div style={{opacity: a, fontSize: 28, fontWeight: 900, color: C.violet, letterSpacing: 5, textTransform: 'uppercase'}}>
        Eure Stellenanzeige
      </div>
      <div style={{opacity: a, fontSize: 50, fontWeight: 900, color: C.ink, lineHeight: 1.2, maxWidth: 940}}>
        Steht auf eurer Website.<br />Sieht gut aus.
      </div>
      <div style={{opacity: b, fontSize: 38, fontWeight: 900, color: C.gold, lineHeight: 1.26, maxWidth: 920}}>
        Für eine Suchmaschine<br />steht da nichts.
      </div>
      <div style={{opacity: c, fontSize: 30, fontWeight: 800, color: C.muted, maxWidth: 890, marginTop: 4}}>
        Fünf Angaben ändern das. 👇
      </div>
      <PeakFlash at={72} color={C.gold} strength={0.14} />
    </AbsoluteFill>
  );
};

// ---------- 2) Der Selbsttest ----------
const TestScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 2, fps: 30, config: {damping: 15}});
  const b = spring({frame: f - 24, fps: 30, config: {damping: 15}});
  const rest = interpolate(f, [34, 100], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{
      alignItems: 'center', justifyContent: 'center',
      display: 'flex', flexDirection: 'column', padding: '230px 56px 140px', gap: 30,
    }}>
      <div style={{opacity: a, textAlign: 'center'}}>
        <div style={{fontSize: 30, fontWeight: 900, color: C.gold, letterSpacing: 4, textTransform: 'uppercase'}}>
          Zehn Sekunden
        </div>
        <div style={{fontSize: 44, fontWeight: 900, color: C.ink, lineHeight: 1.2, marginTop: 10}}>
          Google jetzt euren Beruf<br />plus eure Stadt.
        </div>
      </div>
      <div style={{
        opacity: b, width: 920, boxSizing: 'border-box', background: '#0c0b12',
        border: `3px solid ${C.teal}`, borderRadius: 18, padding: '24px 22px', textAlign: 'center',
      }}>
        <span style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.teal}}>
          elektroniker job bad homburg
        </span>
      </div>
      <div style={{opacity: b, fontSize: 34, fontWeight: 800, color: C.ink, maxWidth: 900, textAlign: 'center', lineHeight: 1.26}}>
        Erscheint oben ein Kasten<br />mit Stellen? Steht ihr drin?
      </div>
      <div style={{opacity: b, width: 920, height: 10, background: C.border, borderRadius: 999, overflow: 'hidden'}}>
        <div style={{height: '100%', width: `${rest * 100}%`, background: C.gold, borderRadius: 999}} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3) Der Steckbrief füllt sich ----------
const SteckbriefScene = () => {
  const f = useCurrentFrame();
  const idx = Math.min(FELDER.length - 1, Math.floor(f / F_LEN));
  return (
    <AbsoluteFill style={{
      alignItems: 'center', justifyContent: 'center',
      display: 'flex', flexDirection: 'column', padding: '244px 50px 90px',
    }}>
      <StepProgress current={idx + 1} total={FELDER.length} color={C.gold} />
      <div style={{width: 940, display: 'flex', flexDirection: 'column', gap: 22, marginTop: 40}}>
        <div style={{textAlign: 'center', fontSize: 30, fontWeight: 900, color: C.teal, letterSpacing: 4, textTransform: 'uppercase'}}>
          Was eine Maschine liest
        </div>
        <div style={{
          boxSizing: 'border-box', background: '#0c0b12', border: `3px solid ${C.border}`,
          borderRadius: 20, padding: '30px 26px', display: 'flex', flexDirection: 'column', gap: 18,
        }}>
          {FELDER.map((x, i) => {
            const da = i <= idx;
            const s = spring({frame: f - i * F_LEN - 4, fps: 30, config: {damping: 16}});
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 18, padding: '24px 20px',
                borderRadius: 14, boxSizing: 'border-box',
                background: da ? `${C.teal}10` : 'transparent',
                border: `2px solid ${da ? `${C.teal}66` : C.border}`,
              }}>
                <span style={{
                  fontFamily: MONO, fontSize: 28, color: da ? C.teal : C.dim, width: 280, flexShrink: 0,
                }}>{x.k}</span>
                <span style={{
                  flex: 1, fontSize: 35, fontWeight: 800, textAlign: 'left',
                  color: da ? C.ink : C.dim,
                  opacity: da ? Math.min(1, s * 1.4) : 1,
                }}>{da ? x.v : '—'}</span>
              </div>
            );
          })}
        </div>
        <div style={{
          fontSize: 32, fontWeight: 800, color: C.muted, textAlign: 'center', lineHeight: 1.28,
        }}>
          Ohne diese Felder ist eure Anzeige<br />nur ein Bild aus Buchstaben.
        </div>
      </div>
      <PeakFlash at={4 * F_LEN + 6} color={C.teal} strength={0.18} />
    </AbsoluteFill>
  );
};

// ---------- 4) Die Falle ----------
const FalleScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 2, fps: 30, config: {damping: 15}});
  const b = spring({frame: f - 34, fps: 30, config: {damping: 15}});
  return (
    <AbsoluteFill style={{
      alignItems: 'center', textAlign: 'center', padding: '300px 62px 240px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <PeakFlash at={2} color={C.red} strength={0.18} />
      <div style={{opacity: a, fontSize: 46, fontWeight: 900, color: C.ink, lineHeight: 1.22, maxWidth: 940}}>
        Und die Stelle, die längst<br />besetzt ist?<br />
        <span style={{color: C.red}}>Steht immer noch online.</span>
      </div>
      <div style={{opacity: b}}>
        <LossTag text="Wer sich darauf bewirbt und nichts hört, erzählt das weiter." />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 5) Die Position ----------
const PositionScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 2, fps: 30, config: {damping: 15}});
  const b = spring({frame: f - 34, fps: 30, config: {damping: 15}});
  return (
    <AbsoluteFill style={{
      alignItems: 'center', textAlign: 'center', padding: '310px 62px 250px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <div style={{opacity: a, fontSize: 46, fontWeight: 900, color: C.ink, lineHeight: 1.22, maxWidth: 940}}>
        Eure Karriereseite ist<br />
        <span style={{color: C.teal}}>ein Kanal, kein Aushang.</span>
      </div>
      <div style={{opacity: b, maxWidth: 930}}>
        <YouAre text="Und der einzige, für den ihr nicht pro Klick bezahlt." color={C.teal} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 6) CTA ----------
const CtaScene = () => {
  const f = useCurrentFrame();
  const q = spring({frame: f - 2, fps: 30, config: {damping: 15}});
  const line = spring({frame: f - 16, fps: 30, config: {damping: 15}});
  const pulse = 1 + Math.sin(f / 7) * 0.02;
  return (
    <AbsoluteFill style={{
      alignItems: 'center', textAlign: 'center', padding: '310px 68px 300px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <div>
        <div style={{opacity: q, fontSize: 52, fontWeight: 900, color: C.gold, lineHeight: 1.2, maxWidth: 920}}>
          👇 Standet ihr drin?
        </div>
        <div style={{opacity: q, fontSize: 31, color: C.muted, fontWeight: 700, maxWidth: 900, lineHeight: 1.32, marginTop: 22}}>
          Schreib Ja oder Nein – und ob ihr überhaupt eine eigene Stellenseite habt.
        </div>
      </div>
      <div style={{opacity: line}}>
        <div style={{fontSize: 25, color: C.teal, fontWeight: 800, letterSpacing: 4}}>BEEKEN WEB ENGINEERING</div>
        <div style={{fontSize: 50, color: C.ink, fontWeight: 900, lineHeight: 1.14, marginTop: 10}}>
          Der <span style={{color: C.teal}}>Autonomous Recruiter</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 26}}>
          <div style={{transform: `scale(${pulse})`, padding: '19px 34px', background: C.violet, borderRadius: 18, color: '#fff', fontSize: 30, fontWeight: 900}}>
            beekenwebengineering.com/recruiter
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const DerSteckbrief = () => (
  <AbsoluteFill style={{background: C.bg, fontFamily: FONT}}>
    <MusicBed />
    <AbsoluteFill style={{background: 'radial-gradient(880px 880px at 540px 620px, rgba(52,227,208,0.07), transparent 70%)'}} />
    <LoopSeam frames={14}>
      <Sequence from={0} durationInFrames={HOOK}><HookScene /></Sequence>
      <Sequence from={HOOK} durationInFrames={TEST}><TestScene /></Sequence>
      <Sequence from={HOOK + TEST} durationInFrames={STECK}><SteckbriefScene /></Sequence>
      <Sequence from={HOOK + TEST + STECK} durationInFrames={FALLE}><FalleScene /></Sequence>
      <Sequence from={HOOK + TEST + STECK + FALLE} durationInFrames={POSITION}><PositionScene /></Sequence>
      <Sequence from={HOOK + TEST + STECK + FALLE + POSITION} durationInFrames={CTA}><CtaScene /></Sequence>
      {/* Offene Schleife bis zum gefüllten Steckbrief (Zeigarnik) */}
      <Sequence from={0} durationInFrames={HOOK + TEST + STECK}>
        <OpenLoop text={OPEN_Q} hint="Selbsttest · Auflösung folgt" color={C.gold} />
      </Sequence>
    </LoopSeam>
  </AbsoluteFill>
);
