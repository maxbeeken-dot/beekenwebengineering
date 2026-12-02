// „Die unsichtbare Zeile" — Säule 1 (Websites).
//
// INHALTSANSPRUCH (CLAUDE.md Schritt 3a):
// · Achse WISSEN: ein Mechanismus, den kaum ein Betriebsinhaber kennt — eine Seite kann
//   online, schnell und schön sein und für Google trotzdem nicht existieren. Nicht wegen
//   schlechter Inhalte, sondern wegen einer einzigen Zeile aus der Bauphase.
// · INTERAKTION IM HAUPTTEIL, zweifach: (1) Der Zuschauer tippt bei laufendem Countdown,
//   welche der vier Zeilen harmlos ist, bevor aufgelöst wird. (2) Danach der echte
//   Selbsttest am eigenen Gerät — ein Ergebnis, das ich nicht vorhersagen kann.
//
// NEUES FORMAT: Quelltext-Ansicht mit Zeilennummern. Bisher: Karten, Zeitleisten, Bänder,
// Spalten, Suchleiste, Streichliste, Waage, Preisschild, Rangliste, Schiene, Tagesleiste,
// Tageszähler, Prüfschema — nie Code im Bild.
//
// FACHLICHE SORGFALT: Die vier Zeilen sind echt und tun genau das, was im Video steht.
// Der site:-Operator wird ausdrücklich als grober Anhaltspunkt bezeichnet, nicht als
// exakte Zählung — Google liefert dort Schätzwerte.
//
// ACHTUNG BEIM BAUEN: Die Codezeilen enthalten spitze Klammern und Anführungszeichen.
// Sie stehen deshalb als JS-Strings in den Daten und werden über {…} gerendert — direkt
// in JSX geschrieben würde der Parser sie als Tags lesen (derselbe Fehler wie damals in
// DieSuchleiste).
//
// Psychologie: OpenLoop (PFLICHT) · StepProgress (4 Zeilen) · LossTag · YouAre
// · PeakFlash · LoopSeam.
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
const Z_LEN = 95;
const HOOK = 120, ZEILEN_LEN = 4 * Z_LEN, TEST = 140, CTA = 60;
const OPEN_Q = 'Eine dieser vier Zeilen ist harmlos. Welche?';

const ZEILEN = [
  {
    code: '<meta name="robots" content="noindex">',
    blockt: true,
    tut: 'Sagt Suchmaschinen ausdrücklich: diese Seite nicht aufnehmen.',
    her: 'Bleibt aus der Bauphase stehen. Dort gehört sie hin – danach nicht mehr.',
  },
  {
    code: 'Disallow: /',
    zusatz: 'in der robots.txt',
    blockt: true,
    tut: 'Sperrt die ganze Seite fürs Crawlen. Ein einziger Schrägstrich.',
    her: 'Stammt meist von der Testumgebung, die nie zurückgesetzt wurde.',
  },
  {
    // Bewusst kurz gehalten: bei 30px Mono passen rund 44 Zeichen in eine Zeile,
    // darüber bricht der Code mitten im Wort um und sieht kaputt aus.
    code: '<link rel="canonical" href="alte.de">',
    blockt: true,
    tut: 'Zeigt auf eine andere Adresse als das Original. Google zeigt dann die andere.',
    her: 'Der Klassiker nach einem Domainwechsel.',
  },
  {
    code: '<meta name="viewport" content="…">',
    zusatz: 'fürs Handy',
    blockt: false,
    tut: 'Sorgt dafür, dass die Seite auf dem Handy richtig skaliert.',
    her: 'Die gehört da hin. Ohne sie sieht es auf dem Handy falsch aus.',
  },
];

// ---------- Quelltext-Ansicht ----------
const Quelltext = ({aktiv, entschieden}) => (
  <div style={{
    width: '100%', boxSizing: 'border-box', background: '#0c0b12',
    border: `3px solid ${C.border}`, borderRadius: 18, padding: '20px 18px',
  }}>
    {ZEILEN.map((z, i) => {
      const ist = i === aktiv;
      const fertig = entschieden > i;
      const farbe = fertig ? (z.blockt ? C.red : C.green) : C.dim;
      return (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: 16, padding: '17px 14px',
          borderRadius: 10, background: ist ? `${C.gold}14` : 'transparent',
          borderLeft: `6px solid ${ist ? C.gold : 'transparent'}`,
          opacity: ist || fertig ? 1 : 0.5,
        }}>
          <span style={{fontFamily: MONO, fontSize: 27, color: C.dim, width: 30}}>{i + 1}</span>
          <span style={{
            flex: 1, fontFamily: MONO, fontSize: 30, lineHeight: 1.35,
            color: fertig ? farbe : C.ink, wordBreak: 'break-all',
          }}>
            {z.code}
            {z.zusatz && (
              <span style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginLeft: 10}}>
                {z.zusatz}
              </span>
            )}
          </span>
          <span style={{fontSize: 34, width: 38, textAlign: 'center', color: farbe}}>
            {fertig ? (z.blockt ? '✗' : '✓') : ''}
          </span>
        </div>
      );
    })}
  </div>
);

// ---------- 1) Hook ----------
const HookScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 4, fps: 30, config: {damping: 16}});
  const b = spring({frame: f - 34, fps: 30, config: {damping: 15}});
  const rest = interpolate(f, [52, 112], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{alignItems: 'center', padding: '210px 46px 90px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
      <div style={{textAlign: 'center'}}>
        <div style={{opacity: a, fontSize: 28, fontWeight: 900, color: C.violet, letterSpacing: 5, textTransform: 'uppercase'}}>
          Online. Schnell. Schön.
        </div>
        <div style={{opacity: a, fontSize: 50, fontWeight: 900, color: C.ink, lineHeight: 1.2, marginTop: 12, maxWidth: 950}}>
          Und bei Google<br />existiert sie nicht.
        </div>
      </div>
      <div style={{opacity: b, width: 950}}>
        <Quelltext aktiv={-1} entschieden={0} />
      </div>
      <div style={{opacity: b, width: 950, textAlign: 'center'}}>
        <div style={{fontSize: 35, fontWeight: 900, color: C.gold, lineHeight: 1.26}}>
          Drei davon machen dich unsichtbar.<br />Tippe: Welche ist harmlos?
        </div>
        <div style={{height: 10, background: C.border, borderRadius: 999, marginTop: 16, overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${rest * 100}%`, background: C.gold, borderRadius: 999}} />
        </div>
      </div>
      <PeakFlash at={52} color={C.gold} strength={0.12} />
    </AbsoluteFill>
  );
};

// ---------- 2) Die vier Zeilen ----------
const ZeilenScene = () => {
  const f = useCurrentFrame();
  const idx = Math.min(ZEILEN.length - 1, Math.floor(f / Z_LEN));
  const local = f - idx * Z_LEN;
  const z = ZEILEN[idx];
  const auf = spring({frame: local - 20, fps: 30, config: {damping: 15}});
  const her = spring({frame: local - 46, fps: 30, config: {damping: 15}});
  const entschieden = local >= 20 ? idx + 1 : idx;
  const farbe = z.blockt ? C.red : C.green;

  return (
    <AbsoluteFill style={{alignItems: 'center', padding: '244px 46px 60px'}}>
      <StepProgress current={idx + 1} total={ZEILEN.length} color={C.gold} />
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', width: 950,
        minHeight: 1420, justifyContent: 'space-between', marginTop: 22,
      }}>
        <Quelltext aktiv={idx} entschieden={entschieden} />

        {/* Das Urteil zur aktuellen Zeile */}
        <div style={{
          width: '100%', boxSizing: 'border-box', borderRadius: 20, padding: '20px 26px',
          background: auf > 0.05 ? `${farbe}14` : C.card,
          border: `3px solid ${auf > 0.05 ? farbe : C.border}`,
          textAlign: 'center', minHeight: 155, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{fontSize: 44, fontWeight: 900, color: auf > 0.05 ? farbe : C.muted, opacity: auf > 0.05 ? auf : 1}}>
            {auf > 0.05 ? (z.blockt ? 'Macht dich unsichtbar' : 'Harmlos – die gehört da hin') : 'Blockt sie?'}
          </div>
        </div>

        {/* Was sie tut, und woher sie kommt */}
        <div style={{
          width: '100%', boxSizing: 'border-box', background: C.card,
          border: `2px solid ${her > 0.05 ? `${farbe}55` : C.border}`, borderRadius: 20,
          padding: '30px 28px', minHeight: 460,
          display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'left',
        }}>
          {auf > 0.05 ? (
            <>
              <div style={{opacity: auf, fontSize: 38, fontWeight: 800, color: C.ink, lineHeight: 1.26}}>
                {z.tut}
              </div>
              <div style={{
                opacity: her, transform: `translateY(${(1 - her) * 14}px)`, marginTop: 20,
                paddingTop: 20, borderTop: `2px solid ${C.border}`,
                fontSize: 31, fontWeight: 800, color: C.muted, lineHeight: 1.26,
              }}>{z.her}</div>
            </>
          ) : (
            <div style={{fontSize: 40, fontWeight: 900, color: C.dim, letterSpacing: 10, textAlign: 'center'}}>
              • • •
            </div>
          )}
        </div>
      </div>
      <PeakFlash at={3 * Z_LEN + 20} color={C.green} strength={0.18} />
    </AbsoluteFill>
  );
};

// ---------- 3) Der Selbsttest ----------
const TestScene = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 2, fps: 30, config: {damping: 15}});
  const b = spring({frame: f - 26, fps: 30, config: {damping: 15}});
  const c = spring({frame: f - 54, fps: 30, config: {damping: 15}});
  const d = spring({frame: f - 96, fps: 30, config: {damping: 15}});
  return (
    <AbsoluteFill style={{
      alignItems: 'center', padding: '200px 52px 80px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <PeakFlash at={2} color={C.gold} strength={0.2} />
      <div style={{textAlign: 'center'}}>
        <div style={{opacity: a, fontSize: 30, fontWeight: 900, color: C.gold, letterSpacing: 4, textTransform: 'uppercase'}}>
          Zehn Sekunden
        </div>
        <div style={{opacity: a, fontSize: 44, fontWeight: 900, color: C.ink, lineHeight: 1.2, marginTop: 10}}>
          Gib das jetzt bei Google ein:
        </div>
      </div>

      <div style={{
        opacity: b, width: 950, boxSizing: 'border-box', background: '#0c0b12',
        border: `3px solid ${C.teal}`, borderRadius: 18, padding: '26px 24px', textAlign: 'center',
      }}>
        <span style={{fontFamily: MONO, fontSize: 42, fontWeight: 700, color: C.teal}}>
          site:deinefirma.de
        </span>
      </div>

      <div style={{opacity: c, display: 'flex', flexDirection: 'column', gap: 12, width: 950}}>
        {[
          {t: 'Keine Treffer', s: 'Deine Seite steht nicht im Index.', f: C.red},
          {t: 'Viel weniger als du Seiten hast', s: 'Nur ein Teil ist drin.', f: C.gold},
          {t: 'Alles da', s: 'Dieses Problem hast du nicht.', f: C.green},
        ].map((r, i) => (
          <div key={i} style={{
            boxSizing: 'border-box', background: C.card, border: `2px solid ${r.f}55`,
            borderRadius: 16, padding: '18px 22px', textAlign: 'left',
          }}>
            <span style={{fontSize: 30, fontWeight: 900, color: r.f}}>{r.t}</span>
            <span style={{fontSize: 28, fontWeight: 800, color: C.ink, marginLeft: 12}}>{r.s}</span>
          </div>
        ))}
      </div>

      <div style={{opacity: d, width: 950}}>
        <LossTag text="Niemand beschwert sich darüber, dass er dich nicht gefunden hat." />
        <div style={{fontSize: 24, fontWeight: 800, color: C.dim, marginTop: 12, lineHeight: 1.3}}>
          Die Trefferzahl ist ein grober Anhaltspunkt, keine exakte Zählung.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 4) CTA ----------
const CtaScene = () => {
  const f = useCurrentFrame();
  const q = spring({frame: f - 2, fps: 30, config: {damping: 15}});
  const line = spring({frame: f - 16, fps: 30, config: {damping: 15}});
  const pulse = 1 + Math.sin(f / 7) * 0.02;
  return (
    <AbsoluteFill style={{
      alignItems: 'center', textAlign: 'center', padding: '300px 68px 290px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <div>
        <div style={{opacity: q, fontSize: 52, fontWeight: 900, color: C.gold, lineHeight: 1.2, maxWidth: 920}}>
          👇 Was kam bei dir<br />raus?
        </div>
        <div style={{opacity: q, fontSize: 31, color: C.muted, fontWeight: 700, maxWidth: 900, lineHeight: 1.32, marginTop: 22}}>
          Schreib die Zahl in die Kommentare – und ob du Zeile 4 richtig hattest.
        </div>
      </div>
      <div style={{opacity: line}}>
        <div style={{fontSize: 25, color: C.teal, fontWeight: 800, letterSpacing: 4}}>BEEKEN WEB ENGINEERING</div>
        <div style={{fontSize: 50, color: C.ink, fontWeight: 900, lineHeight: 1.14, marginTop: 10}}>
          Websites, die <span style={{color: C.teal}}>gefunden werden</span>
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

export const DieUnsichtbareZeile = () => (
  <AbsoluteFill style={{background: C.bg, fontFamily: FONT}}>
    <MusicBed />
    <AbsoluteFill style={{background: 'radial-gradient(880px 880px at 540px 640px, rgba(52,227,208,0.07), transparent 70%)'}} />
    <LoopSeam frames={14}>
      <Sequence from={0} durationInFrames={HOOK}><HookScene /></Sequence>
      <Sequence from={HOOK} durationInFrames={ZEILEN_LEN}><ZeilenScene /></Sequence>
      <Sequence from={HOOK + ZEILEN_LEN} durationInFrames={TEST}><TestScene /></Sequence>
      <Sequence from={HOOK + ZEILEN_LEN + TEST} durationInFrames={CTA}><CtaScene /></Sequence>
      {/* Offene Schleife bis zur Auflösung bei Zeile 4 (Zeigarnik) */}
      <Sequence from={0} durationInFrames={HOOK + ZEILEN_LEN}>
        <OpenLoop text={OPEN_Q} hint="Tippe · Auflösung folgt" color={C.gold} />
      </Sequence>
    </LoopSeam>
  </AbsoluteFill>
);
