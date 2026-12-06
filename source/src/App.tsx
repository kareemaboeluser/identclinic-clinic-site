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
          <svg className="i-band__arch" viewBox="0 0 600 240" focusable="false">
            <g fill="none" stroke="#101010" strokeWidth="1.3" strokeLinecap="round">
              <path d="M60 210 C60 70 160 24 300 24 S540 70 540 210" />
              <path d="M104 210 C104 96 188 58 300 58 S496 96 496 210" opacity=".6" />
              <g opacity=".85">
                <ellipse cx="122" cy="150" rx="15" ry="22" /><ellipse cx="146" cy="108" rx="14" ry="20" />
                <ellipse cx="180" cy="78" rx="13" ry="18" /><ellipse cx="226" cy="58" rx="12" ry="17" />
                <ellipse cx="270" cy="50" rx="12" ry="17" /><ellipse cx="330" cy="50" rx="12" ry="17" />
                <ellipse cx="374" cy="58" rx="12" ry="17" /><ellipse cx="420" cy="78" rx="13" ry="18" />
                <ellipse cx="454" cy="108" rx="14" ry="20" /><ellipse cx="478" cy="150" rx="15" ry="22" />
              </g>
            </g>
          </svg>
          <figcaption>رسم توضيحي لقوس الأسنان · خلفية جص، من ويكيميديا كومنز (CC0)</figcaption>
        </figure>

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
