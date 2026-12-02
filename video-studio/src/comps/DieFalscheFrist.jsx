// „Die falsche Frist" — Säule 1 (Websites).
//
// INHALTSANSPRUCH (CLAUDE.md Schritt 3a):
// · Achse KONTROVERS: Widerspricht dem, was viele Betriebe gerade per Mail bekommen —
//   „ab 1. Januar 2027 muss jede Website barrierefrei sein". Und es ist eine These gegen
//   das eigene Geschäft: BWE könnte Barrierefreiheits-Nachrüstungen verkaufen und sagt
//   stattdessen „prüf erst, ob du überhaupt betroffen bist".
// · Achse WISSEN: die tatsächliche Rechtslage inkl. der Falle, die fast alle übersehen.
// · INTERAKTION IM HAUPTTEIL, zweifach: Abstimmung über die Behauptung (Sekunde ~3) und
//   danach die Selbstprüfung an den zwei Kriterien.
//
// RECHERCHE 2026-09-01, zwei unabhängige Durchgänge, weil sich die Quellen widersprachen:
// · BFSG in Kraft seit 28.06.2025.
// · § 3 Abs. 3 BFSG nimmt Kleinstunternehmen im DIENSTLEISTUNGSbereich aus:
//   < 10 Beschäftigte UND höchstens 2 Mio. € Jahresumsatz oder Bilanzsumme.
//   Für diese Ausnahme nennt das Gesetz KEIN Ablaufdatum.
// · Der 27.06.2030 im Gesetz betrifft etwas anderes: Dienstleistungen, die mit vor dem
//   28.06.2025 rechtmäßig genutzten Produkten erbracht werden.
// · Die Ausnahme gilt für Dienstleistungen, NICHT für Produkte — Warenverkauf über die
//   Seite ist nicht ausgenommen.
// Eine Agenturseite behauptete ein Auslaufen Ende 2026; das deckt sich mit keiner
// belastbaren Quelle und ist genau der Anlass für dieses Video.
//
// SORGFALT: durchgehend als Kriterium formuliert, nie als Freispruch. Sichtbarer Hinweis,
// dass das keine Rechtsberatung ist, plus Verweis auf IHK oder Fachanwalt. Und die
// Schlussposition bleibt ehrlich: nicht verpflichtet heißt nicht sinnlos.
//
// NEUES FORMAT: Behauptungskarte mit Stempel, dann Gesetzeskarte. Bisher: Karten,
// Zeitleisten, Bänder, Spalten, Suchleiste, Streichliste, Waage, Preisschild, Rangliste,
// Schiene, Tagesleiste, Tageszähler, Prüfschema, Quelltext, Raster — nie Behauptung gegen
// Quelle. Bewusst KEIN Drei-Fragen-Schema, das wäre „Der Probetag" ein zweites Mal.
//
// Psychologie: OpenLoop (PFLICHT) · StepProgress (3 Teile) · LossTag · YouAre · PeakFlash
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

// 30 fps → 690 Frames = 23 s
const HOOK = 120, BEHAUPTUNG = 130, KRITERIEN = 150, FALLE = 130, POSITION = 100, CTA = 60;
const OPEN_Q = 'Stimmt das – oder verkauft dir jemand etwas?';

// ---------- 1) Hook: die Behauptung + Abstimmung ----------
const HookScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 4, fps: 30, config: {damping: 16}});
  const b = spring({frame: f - 44, fps: 30, config: {damping: 15}});
  const rest = interpolate(f, [60, 112], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{
      alignItems: 'center', padding: '250px 60px 120px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <div style={{opacity: a, textAlign: 'center'}}>
        <div style={{fontSize: 28, fontWeight: 900, color: C.violet, letterSpacing: 5, textTransform: 'uppercase'}}>
          Diese Mail bekommst du gerade
        </div>
      </div>

      {/* Die Behauptung, wie sie im Umlauf ist */}
      <div style={{
        opacity: a, width: 940, boxSizing: 'border-box', background: C.card,
        border: `3px solid ${C.border}`, borderRadius: 22, padding: '32px 30px', textAlign: 'left',
      }}>
        <div style={{fontSize: 44, fontWeight: 900, color: C.ink, lineHeight: 1.22}}>
          „Ab 1. Januar 2027 muss<br />jede Website barrierefrei<br />sein. Sonst drohen<br />Abmahnungen."
        </div>
      </div>

      <div style={{opacity: b, width: 940, textAlign: 'center'}}>
        <div style={{fontSize: 36, fontWeight: 900, color: C.gold, lineHeight: 1.28}}>
          Stimmt das? 👇
        </div>
        <div style={{display: 'flex', gap: 18, marginTop: 16, justifyContent: 'center'}}>
          <div style={{
            background: C.card, border: `3px solid ${C.green}`, borderRadius: 20,
            padding: '18px 34px', fontSize: 32, fontWeight: 900, color: C.green,
          }}>Stimmt</div>
          <div style={{
            background: C.card, border: `3px solid ${C.red}`, borderRadius: 20,
            padding: '18px 34px', fontSize: 32, fontWeight: 900, color: C.red,
          }}>Stimmt nicht</div>
        </div>
        <div style={{height: 10, background: C.border, borderRadius: 999, marginTop: 18, overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${rest * 100}%`, background: C.gold, borderRadius: 999}} />
        </div>
      </div>
      <PeakFlash at={60} color={C.gold} strength={0.13} />
    </AbsoluteFill>
  );
};

// ---------- 2) Die Auflösung: was im Gesetz steht ----------
const BehauptungScene = () => {
  const f = useCurrentFrame();
  const st = spring({frame: f - 6, fps: 30, config: {damping: 11, stiffness: 190}});
  const g = spring({frame: f - 46, fps: 30, config: {damping: 15}});
  // Spalte im verfügbaren Band zentrieren — sonst klebt sie oben und das untere Drittel
  // läuft leer. (Ein {/* … */} zwischen `return (` und dem Element ist Syntaxfehler:
  // dort wird genau ein Ausdruck erwartet.)
  return (
    <AbsoluteFill style={{
      alignItems: 'center', justifyContent: 'center',
      display: 'flex', flexDirection: 'column', padding: '244px 50px 90px',
    }}>
      <StepProgress current={1} total={3} color={C.gold} />
      <div style={{
        // Nur zwei Blöcke: bei minHeight 1400 stünden 900 px Leere dazwischen.
        display: 'flex', flexDirection: 'column', alignItems: 'center', width: 940,
        minHeight: 920, justifyContent: 'space-between', marginTop: 90,
      }}>
        {/* Der Stempel auf der Behauptung */}
        <div style={{position: 'relative', width: '100%'}}>
          <div style={{
            width: '100%', boxSizing: 'border-box', background: C.card,
            border: `3px solid ${C.border}`, borderRadius: 22, padding: '30px 28px',
            opacity: 0.4, textAlign: 'left',
          }}>
            <div style={{fontSize: 38, fontWeight: 900, color: C.ink, lineHeight: 1.22}}>
              „Ab 1. Januar 2027 muss jede Website barrierefrei sein."
            </div>
          </div>
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              transform: `scale(${1 + (1 - st) * 0.8}) rotate(${-10 - (1 - st) * 16}deg)`,
              opacity: Math.min(1, st * 1.7),
              border: `7px solid ${C.red}`, borderRadius: 16, padding: '12px 30px',
              background: 'rgba(8,8,11,0.86)', fontSize: 52, fontWeight: 900,
              letterSpacing: 5, color: C.red, textTransform: 'uppercase',
            }}>Stimmt nicht</div>
          </div>
        </div>

        {/* Was tatsächlich dasteht */}
        <div style={{
          opacity: g, width: '100%', boxSizing: 'border-box', background: '#0c0b12',
          border: `3px solid ${C.teal}`, borderRadius: 20, padding: '28px 28px', textAlign: 'left',
        }}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.teal}}>
            § 3 Abs. 3 BFSG
          </div>
          <div style={{fontSize: 36, fontWeight: 800, color: C.ink, lineHeight: 1.26, marginTop: 12}}>
            Kleinstunternehmen im Dienstleistungsbereich sind ausgenommen.
          </div>
          <div style={{fontSize: 30, fontWeight: 800, color: C.gold, lineHeight: 1.26, marginTop: 14}}>
            Für diese Ausnahme nennt das Gesetz kein Ablaufdatum.
          </div>
        </div>
      </div>
      <PeakFlash at={6} color={C.red} strength={0.2} />
    </AbsoluteFill>
  );
};

// ---------- 3) Die zwei Kriterien: der Zuschauer prüft sich ----------
const KriterienScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 4, fps: 30, config: {damping: 15}});
  const k1 = spring({frame: f - 26, fps: 30, config: {damping: 15}});
  const k2 = spring({frame: f - 56, fps: 30, config: {damping: 15}});
  const u = spring({frame: f - 92, fps: 30, config: {damping: 15}});
  return (
    <AbsoluteFill style={{
      alignItems: 'center', justifyContent: 'center',
      display: 'flex', flexDirection: 'column', padding: '244px 50px 90px',
    }}>
      <StepProgress current={2} total={3} color={C.gold} />
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', width: 940,
        minHeight: 1120, justifyContent: 'space-between', marginTop: 60,
      }}>
        <div style={{opacity: a, textAlign: 'center'}}>
          <div style={{fontSize: 30, fontWeight: 900, color: C.teal, letterSpacing: 4, textTransform: 'uppercase'}}>
            Prüf dich selbst
          </div>
          <div style={{fontSize: 44, fontWeight: 900, color: C.ink, lineHeight: 1.2, marginTop: 10}}>
            Kleinstunternehmen heißt:
          </div>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 18, width: '100%'}}>
          {[
            {s: k1, t: 'Weniger als 10 Beschäftigte'},
            {s: k2, t: 'Höchstens 2 Mio. € Jahresumsatz oder Bilanzsumme'},
          ].map((x, i) => (
            <div key={i} style={{
              opacity: x.s, transform: `translateX(${(1 - x.s) * -24}px)`,
              boxSizing: 'border-box', background: C.card, border: `3px solid ${C.teal}66`,
              borderRadius: 18, padding: '26px 26px', display: 'flex', alignItems: 'center', gap: 18,
            }}>
              <div style={{fontSize: 34, color: C.teal, fontWeight: 900}}>✓</div>
              <div style={{fontSize: 34, fontWeight: 800, color: C.ink, lineHeight: 1.24, textAlign: 'left'}}>{x.t}</div>
            </div>
          ))}
        </div>

        <div style={{opacity: u, width: '100%'}}>
          <div style={{
            boxSizing: 'border-box', background: `${C.gold}12`, border: `3px solid ${C.gold}`,
            borderRadius: 18, padding: '24px 26px', textAlign: 'center',
          }}>
            <div style={{fontSize: 36, fontWeight: 900, color: C.gold, lineHeight: 1.24}}>
              Beides muss zutreffen. Und?
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 4) Die Falle ----------
const FalleScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 2, fps: 30, config: {damping: 15}});
  const b = spring({frame: f - 34, fps: 30, config: {damping: 15}});
  const c = spring({frame: f - 72, fps: 30, config: {damping: 15}});
  return (
    <AbsoluteFill style={{
      alignItems: 'center', justifyContent: 'center',
      display: 'flex', flexDirection: 'column', padding: '244px 50px 90px',
    }}>
      <StepProgress current={3} total={3} color={C.gold} />
      <PeakFlash at={2} color={C.red} strength={0.2} />
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', width: 940,
        minHeight: 1080, justifyContent: 'space-between', marginTop: 70,
      }}>
        <div style={{opacity: a, textAlign: 'center'}}>
          <div style={{fontSize: 30, fontWeight: 900, color: C.red, letterSpacing: 4, textTransform: 'uppercase'}}>
            Die Falle
          </div>
          <div style={{fontSize: 46, fontWeight: 900, color: C.ink, lineHeight: 1.2, marginTop: 10}}>
            Die Ausnahme gilt für<br />Dienstleistungen.
          </div>
        </div>

        <div style={{
          opacity: b, width: '100%', boxSizing: 'border-box', background: C.card,
          border: `3px solid ${C.red}66`, borderRadius: 20, padding: '28px 28px', textAlign: 'left',
        }}>
          <div style={{fontSize: 36, fontWeight: 800, color: C.ink, lineHeight: 1.26}}>
            Verkaufst du über die Seite Waren, bist du nicht ausgenommen – auch als
            Kleinstunternehmen.
          </div>
        </div>

        <div style={{opacity: c, width: '100%'}}>
          <LossTag text="Und der 27. Juni 2030 im Gesetz betrifft etwas anderes: Dienstleistungen mit alten Geräten." color={C.gold} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 5) Die ehrliche Position ----------
const PositionScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 2, fps: 30, config: {damping: 15}});
  const b = spring({frame: f - 34, fps: 30, config: {damping: 15}});
  const c = spring({frame: f - 66, fps: 30, config: {damping: 15}});
  return (
    <AbsoluteFill style={{
      alignItems: 'center', textAlign: 'center', padding: '280px 62px 200px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <div style={{opacity: a, fontSize: 46, fontWeight: 900, color: C.ink, lineHeight: 1.22, maxWidth: 940}}>
        Vielleicht bist du nicht verpflichtet.<br />
        <span style={{color: C.teal}}>Wir bauen es trotzdem so.</span>
      </div>
      <div style={{opacity: b, maxWidth: 930}}>
        <YouAre text="Nicht wegen des Gesetzes, sondern weil sonst ein Teil deiner Kunden nicht bei dir kaufen kann." color={C.teal} />
      </div>
      <div style={{opacity: c, fontSize: 25, fontWeight: 800, color: C.dim, maxWidth: 900, lineHeight: 1.3}}>
        Keine Rechtsberatung. Im Zweifel IHK oder Fachanwalt fragen –
        aber bitte nicht die Firma, die dir die Nachrüstung verkaufen will.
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
          👇 Hattest du die Mail<br />auch im Postfach?
        </div>
        <div style={{opacity: q, fontSize: 31, color: C.muted, fontWeight: 700, maxWidth: 900, lineHeight: 1.32, marginTop: 22}}>
          Schreib, von wem – und ob du „Stimmt" oder „Stimmt nicht" getippt hattest.
        </div>
      </div>
      <div style={{opacity: line}}>
        <div style={{fontSize: 25, color: C.teal, fontWeight: 800, letterSpacing: 4}}>BEEKEN WEB ENGINEERING</div>
        <div style={{fontSize: 50, color: C.ink, fontWeight: 900, lineHeight: 1.14, marginTop: 10}}>
          Websites, die <span style={{color: C.teal}}>alle bedienen können</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 26}}>
          <div style={{transform: `scale(${pulse})`, padding: '19px 34px', background: C.violet, borderRadius: 18, color: '#fff', fontSize: 30, fontWeight: 900}}>
            beekenwebengineering.com
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const DieFalscheFrist = () => (
  <AbsoluteFill style={{background: C.bg, fontFamily: FONT}}>
    <MusicBed />
    <AbsoluteFill style={{background: 'radial-gradient(880px 880px at 540px 600px, rgba(52,227,208,0.07), transparent 70%)'}} />
    <LoopSeam frames={14}>
      <Sequence from={0} durationInFrames={HOOK}><HookScene /></Sequence>
      <Sequence from={HOOK} durationInFrames={BEHAUPTUNG}><BehauptungScene /></Sequence>
      <Sequence from={HOOK + BEHAUPTUNG} durationInFrames={KRITERIEN}><KriterienScene /></Sequence>
      <Sequence from={HOOK + BEHAUPTUNG + KRITERIEN} durationInFrames={FALLE}><FalleScene /></Sequence>
      <Sequence from={HOOK + BEHAUPTUNG + KRITERIEN + FALLE} durationInFrames={POSITION}><PositionScene /></Sequence>
      <Sequence from={HOOK + BEHAUPTUNG + KRITERIEN + FALLE + POSITION} durationInFrames={CTA}><CtaScene /></Sequence>
      {/* Offene Schleife bis zum Stempel (Zeigarnik) */}
      <Sequence from={0} durationInFrames={HOOK + 20}>
        <OpenLoop text={OPEN_Q} hint="Stimm ab · Auflösung gleich" color={C.gold} />
      </Sequence>
    </LoopSeam>
  </AbsoluteFill>
);
