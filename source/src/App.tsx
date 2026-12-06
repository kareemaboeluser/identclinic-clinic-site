import React from 'react';
import plaster from './assets/plaster.jpg';

const TEL = 'tel:+2035805034';
const MAIL = 'mailto:identclinicdr@gmail.com';
const MAPS =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('656 شارع جمال عبد الناصر الحرية الإسكندرية');

const services = [
  { t: 'فحص دوري', en: 'ROUTINE EXAMS', d: 'تقييم صحة الفم والأسنان، وتقييم خطر التسوس والتهاب اللثة، وأشعة لو احتاج الأمر.' },
  { t: 'تنظيف الأسنان', en: 'DENTAL HYGIENE', d: 'جلسة تنظيف احترافية مع المتابعة الدورية، جنب العناية اليومية في البيت.' },
  { t: 'حشو الأسنان', en: 'FILLINGS', d: 'ترميم الضرس المتآكل وحماية ما تبقّى منه من التسوس.' },
  { t: 'زراعة الأسنان', en: 'IMPLANTS', d: 'تعويض الضرس المفقود بجذر صناعي بوظيفة قريبة من الطبيعي.' },
  { t: 'التيجان والفينير', en: 'CROWNS & VENEERS', d: 'قشور خزفية أو كومبوزيت بتتظبط على مقاس الأسنان للكسور والتصبغات وعدم الانتظام.' },
  { t: 'تبييض الأسنان', en: 'TEETH WHITENING', d: 'تبييض بالليزر في العيادة أو تبييض في البيت، حسب اللي يناسب الحالة.' },
];

const doctors = [
  { ar: 'د. إسلام ف. قاسم', en: 'Dr. Islam F. Kassem', note: 'BDS 2001' },
  { ar: 'د. محمد عاصر', en: 'Dr. Mohamed Asser', note: 'أخصائي تقويم أسنان' },
  { ar: 'د. يمنى عبد المحسن', en: 'Dr. Yomna AbdElmohsn', note: 'طبيبة أسنان عام' },
];

const hours = [
  { d: 'السبت والاتنين والأربع', t: '٥:٠٠ م — ٩:٠٠ م' },
  { d: 'الأحد والثلاثاء', t: '١:٠٠ م — ٥:٠٠ م' },
];

const DEMO_CHIP = false;

function useReveal() {
  React.useEffect(() => {
    document.documentElement.classList.add('i-anim');
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/* one sheet: a margin column of labels, a body column. The margin labels mark the current chapter. */
function useMargin(ids: string[]) {
  const [active, setActive] = React.useState(ids[0]);
  React.useEffect(() => {
    const secs = ids.map((id) => document.getElementById(id)).filter(Boolean) as Element[];
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [ids.join(',')]);
  return active;
}

const IDS = ['services', 'doctors', 'hours', 'contact'];

export function App() {
  useReveal();
  const active = useMargin(IDS);

  return (
    <div className="i" dir="rtl" lang="ar">
      <svg className="i-grain" aria-hidden="true">
        <filter id="iNoise">
          <feTurbulence type="fractalNoise" baseFrequency="0.92" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#iNoise)" opacity="0.08" />
      </svg>

      <a className="i-skip" href="#services">تخطَّ إلى الخدمات</a>

      <div className="i-sheet">
        <header className="i-head">
          <p className="i-word" data-reveal>
            <span className="i-ln"><span>iDENTCLINIC</span></span>
          </p>
          <p className="i-sub" data-reveal>عيادة أسنان · الإسكندرية · جمال عبد الناصر (الحرية)</p>
          <p className="i-intro" data-reveal>
            أسنان عامة وتجميل وزراعة وتقويم في مكان واحد. العنوان والأرقام والمواعيد على الصفحة دي
            منقولة من صفحة العيادة الرسمية، والكشف بيبدأ من الفحص.
          </p>
          <div className="i-head-acts" data-reveal>
            <a href={TEL} dir="ltr">03 580 5034</a>
            <a href={MAIL}>ابعت إيميل</a>
          </div>
        </header>

        <section className="i-ch" id="services">
          <div className="i-margin">
            <span className={'i-mlabel' + (active === 'services' ? ' on' : '')}>الخدمات</span>
            <span className="i-mnum">01</span>
          </div>
          <div className="i-body">
            <h2 className="i-h2" data-reveal>
              <span className="i-ln"><span>ست خدمات منشورة،</span></span>
              <span className="i-ln"><span>وكل واحدة بوصفها</span></span>
            </h2>
            <p className="i-note" data-reveal>
              الخدمات والوصف زي ما هم على صفحة العيادة، من غير أسعار ولا وعود. التفاصيل في العيادة.
            </p>
            <ol className="i-notes">
              {services.map((s, k) => (
                <li key={s.t} data-reveal>
                  <span className="i-fn">{k + 1}</span>
                  <h3>{s.t}<em>{s.en}</em></h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="i-ch" id="doctors">
          <div className="i-margin">
            <span className={'i-mlabel' + (active === 'doctors' ? ' on' : '')}>الأطباء</span>
            <span className="i-mnum">02</span>
          </div>
          <div className="i-body">
            <h2 className="i-h2" data-reveal>
              <span className="i-ln"><span>الأسماء والمسميات</span></span>
              <span className="i-ln"><span>زي ما هي مكتوبة</span></span>
            </h2>
            <p className="i-note" data-reveal>
              أي تفاصيل عن الشهادات أو الخبرة مش منشورة على صفحة العيادة، فمش مضاف هنا.
            </p>
            <ul className="i-roster">
              {doctors.map((d) => (
                <li key={d.ar} data-reveal>
                  <b>{d.ar}</b>
                  <span dir="ltr">{d.en}</span>
                  <i>{d.note}</i>
                </li>
              ))}
            </ul>
          </div>
        </section>

                <figure className="i-band" aria-hidden="true">
          <img src={plaster} alt="" width={1600} height={1600} loading="lazy" decoding="async" />
          <svg className="i-band__arch" viewBox="0 0 700 430" preserveAspectRatio="xMidYMid meet" role="img" aria-label="رسم توضيحي للفك العلوي من منظر إطباقي مع ترقيم الأسنان">
            <g className="i-pl" fill="none" stroke="#101010" strokeLinecap="round" strokeLinejoin="round">
              <path className="i-pl-thin" strokeDasharray="7 7" d="M350 58 V402" />
              <path className="i-pl-thin" d="M350 132 C322 186 316 250 330 306" opacity=".4" />
              <path className="i-pl-thin" d="M170 110 A180 180 0 0 0 530 110" opacity=".55" />
              <g className="i-pl-tooth">
                <path d="M-5.0 -14.5 H5.0 Q13.8 -14.5 13.8 -5.7 V5.7 Q13.8 14.5 5.0 14.5 H-5.0 Q-13.8 14.5 -13.8 5.7 V-5.7 Q-13.8 -14.5 -5.0 -14.5 Z" transform="translate(177.6 161.9) rotate(73.2)" />
                <path d="M-5.5 -16.0 H5.5 Q15.2 -16.0 15.2 -6.2 V6.2 Q15.2 16.0 5.5 16.0 H-5.5 Q-15.2 16.0 -15.2 6.2 V-6.2 Q-15.2 -16.0 -5.5 -16.0 Z" transform="translate(191.0 194.4) rotate(62.1)" />
                <path d="M-6.0 -16.9 H6.0 Q16.6 -16.9 16.6 -6.3 V6.3 Q16.6 16.9 6.0 16.9 H-6.0 Q-16.6 16.9 -16.6 6.3 V-6.3 Q-16.6 -16.9 -6.0 -16.9 Z" transform="translate(212.4 226.1) rotate(49.9)" />
                <path d="M-4.6 -11.2 H4.6 Q11.7 -11.2 11.7 -4.0 V4.0 Q11.7 11.2 4.6 11.2 H-4.6 Q-11.7 11.2 -11.7 4.0 V-4.0 Q-11.7 -11.2 -4.6 -11.2 Z" transform="translate(237.0 250.1) rotate(38.9)" />
                <path d="M-4.5 -10.2 H4.5 Q11.1 -10.2 11.1 -3.7 V3.7 Q11.1 10.2 4.5 10.2 H-4.5 Q-11.1 10.2 -11.1 3.7 V-3.7 Q-11.1 -10.2 -4.5 -10.2 Z" transform="translate(260.1 266.0) rotate(30.0)" />
                <path d="M-5.0 -9.4 H5.0 Q11.1 -9.4 11.1 -3.4 V3.4 Q11.1 9.4 5.0 9.4 H-5.0 Q-11.1 9.4 -11.1 3.4 V-3.4 Q-11.1 -9.4 -5.0 -9.4 Z" transform="translate(284.8 277.8) rotate(21.3)" />
                <path d="M-5.1 -7.2 H5.1 Q9.7 -7.2 9.7 -2.6 V2.6 Q9.7 7.2 5.1 7.2 H-5.1 Q-9.7 7.2 -9.7 2.6 V-2.6 Q-9.7 -7.2 -5.1 -7.2 Z" transform="translate(309.4 285.4) rotate(13.1)" />
                <path d="M-6.5 -8.2 H6.5 Q11.7 -8.2 11.7 -3.0 V3.0 Q11.7 8.2 6.5 8.2 H-6.5 Q-11.7 8.2 -11.7 3.0 V-3.0 Q-11.7 -8.2 -6.5 -8.2 Z" transform="translate(335.6 289.4) rotate(4.6)" />
                <path d="M-6.5 -8.2 H6.5 Q11.7 -8.2 11.7 -3.0 V3.0 Q11.7 8.2 6.5 8.2 H-6.5 Q-11.7 8.2 -11.7 3.0 V-3.0 Q-11.7 -8.2 -6.5 -8.2 Z" transform="translate(364.4 289.4) rotate(-4.6)" />
                <path d="M-5.1 -7.2 H5.1 Q9.7 -7.2 9.7 -2.6 V2.6 Q9.7 7.2 5.1 7.2 H-5.1 Q-9.7 7.2 -9.7 2.6 V-2.6 Q-9.7 -7.2 -5.1 -7.2 Z" transform="translate(390.6 285.4) rotate(-13.0)" />
                <path d="M-5.0 -9.4 H5.0 Q11.1 -9.4 11.1 -3.4 V3.4 Q11.1 9.4 5.0 9.4 H-5.0 Q-11.1 9.4 -11.1 3.4 V-3.4 Q-11.1 -9.4 -5.0 -9.4 Z" transform="translate(415.2 277.8) rotate(-21.2)" />
                <path d="M-4.5 -10.2 H4.5 Q11.1 -10.2 11.1 -3.7 V3.7 Q11.1 10.2 4.5 10.2 H-4.5 Q-11.1 10.2 -11.1 3.7 V-3.7 Q-11.1 -10.2 -4.5 -10.2 Z" transform="translate(439.9 266.0) rotate(-29.9)" />
                <path d="M-4.6 -11.2 H4.6 Q11.7 -11.2 11.7 -4.0 V4.0 Q11.7 11.2 4.6 11.2 H-4.6 Q-11.7 11.2 -11.7 4.0 V-4.0 Q-11.7 -11.2 -4.6 -11.2 Z" transform="translate(463.0 250.1) rotate(-38.9)" />
                <path d="M-6.0 -16.9 H6.0 Q16.6 -16.9 16.6 -6.3 V6.3 Q16.6 16.9 6.0 16.9 H-6.0 Q-16.6 16.9 -16.6 6.3 V-6.3 Q-16.6 -16.9 -6.0 -16.9 Z" transform="translate(487.6 226.1) rotate(-49.8)" />
                <path d="M-5.5 -16.0 H5.5 Q15.2 -16.0 15.2 -6.2 V6.2 Q15.2 16.0 5.5 16.0 H-5.5 Q-15.2 16.0 -15.2 6.2 V-6.2 Q-15.2 -16.0 -5.5 -16.0 Z" transform="translate(509.0 194.4) rotate(-62.0)" />
                <path d="M-5.0 -14.5 H5.0 Q13.8 -14.5 13.8 -5.7 V5.7 Q13.8 14.5 5.0 14.5 H-5.0 Q-13.8 14.5 -13.8 5.7 V-5.7 Q-13.8 -14.5 -5.0 -14.5 Z" transform="translate(522.4 161.9) rotate(-73.2)" />
              </g>
            </g>
            <g className="i-pl-num" direction="ltr"><text x="143.6" y="178.1" textAnchor="middle">18</text><text x="158.3" y="217.7" textAnchor="middle">17</text><text x="183.4" y="256.5" textAnchor="middle">16</text><text x="216.8" y="281.1" textAnchor="middle">15</text><text x="244.6" y="299.0" textAnchor="middle">14</text><text x="273.7" y="312.1" textAnchor="middle">13</text><text x="303.0" y="318.8" textAnchor="middle">12</text><text x="333.2" y="324.6" textAnchor="middle">11</text><text x="366.8" y="324.6" textAnchor="middle">21</text><text x="397.0" y="318.8" textAnchor="middle">22</text><text x="426.3" y="312.1" textAnchor="middle">23</text><text x="455.4" y="299.0" textAnchor="middle">24</text><text x="483.2" y="281.1" textAnchor="middle">25</text><text x="516.6" y="256.5" textAnchor="middle">26</text><text x="541.7" y="217.7" textAnchor="middle">27</text><text x="556.4" y="178.1" textAnchor="middle">28</text></g>
            <g className="i-pl-cap" direction="rtl">
              <text x="690" y="40" textAnchor="start">الفك العلوي · منظر إطباقي</text>
              <text x="690" y="416" textAnchor="start" className="i-pl-sm">الترقيم الدولي للأسنان (FDI)</text>
            </g>
          </svg>
        </figure>
        <p className="i-cap">رسم توضيحي للفك العلوي · الخلفية جص من ويكيميديا كومنز (CC0)</p>

        <section className="i-ch" id="hours">
          <div className="i-margin">
            <span className={'i-mlabel' + (active === 'hours' ? ' on' : '')}>المواعيد</span>
            <span className="i-mnum">03</span>
          </div>
          <div className="i-body">
            <h2 className="i-h2" data-reveal>
              <span className="i-ln"><span>جدول الأسبوع</span></span>
            </h2>
            <dl className="i-hours">
              {hours.map((h) => (
                <div key={h.d} data-reveal>
                  <dt>{h.d}</dt>
                  <dd>{h.t}</dd>
                </div>
              ))}
            </dl>
            <p className="i-note" data-reveal>
              الخميس والجمعة مش مذكورين على صفحة العيادة، فالأفضل تتأكد بالتليفون قبل ما تروح.
            </p>
          </div>
        </section>

        <section className="i-ch" id="contact">
          <div className="i-margin">
            <span className={'i-mlabel' + (active === 'contact' ? ' on' : '')}>التواصل</span>
            <span className="i-mnum">04</span>
          </div>
          <div className="i-body">
            <h2 className="i-h2" data-reveal>
              <span className="i-ln"><span>٦٥٦ شارع جمال عبد الناصر</span></span>
              <span className="i-ln"><span>(الحرية)، الإسكندرية</span></span>
            </h2>
            <div className="i-contact" data-reveal>
              <a href={TEL} dir="ltr">03 580 5034</a>
              <a href={MAIL}>identclinicdr@gmail.com</a>
              <a href={MAPS} target="_blank" rel="noreferrer">افتح على الخريطة</a>
            </div>
          </div>
        </section>

        <footer className="i-foot">
          {DEMO_CHIP && <span className="i-chip">عرض تصميم</span>}
          <p>
            تصميم تجريبي غير رسمي، مش الصفحة الرسمية للعيادة. الخدمات والأسماء والمواعيد والعنوان
            منقولة من صفحة العيادة. مفيش صور مستخدمة على الصفحة، ومفيش أسعار، لأنهم مش منشورين.
          </p>
        </footer>
      </div>
    </div>
  );
}
