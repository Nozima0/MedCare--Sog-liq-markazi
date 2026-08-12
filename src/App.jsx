import React, { useEffect, useState } from "react";
import { NavLink, Route, Routes, useNavigate } from "react-router-dom";
import {
  FaArrowRight, FaBars, FaBriefcaseMedical, FaCalendarCheck, FaChevronRight,
  FaClock, FaHospital, FaLocationDot, FaMoon, FaPhone, FaPills, FaPlus,
  FaShieldHeart, FaStar, FaSun, FaUserDoctor, FaXmark
} from "react-icons/fa6";
import { useForm } from "react-hook-form";
import { services, pharmacies, maternityHospitals, polyclinics, doctors } from "./data";

const money = (value) => new Intl.NumberFormat("uz-UZ").format(value) + " so‘m";

function Layout() {
  const [dark, setDark] = useState(() => localStorage.getItem("medcare-theme") === "dark");
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("medcare-theme", dark ? "dark" : "light");
  }, [dark]);

  const nav = [
    ["/", "Bosh sahifa"],
    ["/xizmatlar", "Xizmatlar"],
    ["/aptekalar", "Aptekalar"],
    ["/raddom", "Raddom"],
    ["/poliklinikalar", "Poliklinikalar"]
  ];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="container-page flex h-20 items-center justify-between">
          <NavLink to="/" className="flex items-center gap-3" onClick={() => setMenu(false)}>
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-medical-600 text-xl text-white shadow-lg shadow-medical-600/20">
              <FaBriefcaseMedical />
            </span>
            <div>
              <p className="text-xl font-black tracking-tight">MedCare</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-medical-600">Health Center</p>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map(([path, label]) => (
              <NavLink key={path} to={path} className={({ isActive }) =>
                `rounded-xl px-4 py-2.5 text-sm font-semibold transition ${isActive ? "bg-medical-50 text-medical-700 dark:bg-medical-900/30 dark:text-medical-400" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`
              }>{label}</NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <button onClick={() => setDark(v => !v)} className="btn-secondary !h-11 !w-11 !p-0" aria-label="Tema">
              {dark ? <FaSun /> : <FaMoon />}
            </button>
            <NavLink to="/qabul" className="btn-primary">Qabulga yozilish <FaArrowRight /></NavLink>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button onClick={() => setDark(v => !v)} className="btn-secondary !h-11 !w-11 !p-0">{dark ? <FaSun /> : <FaMoon />}</button>
            <button onClick={() => setMenu(v => !v)} className="btn-secondary !h-11 !w-11 !p-0">{menu ? <FaXmark /> : <FaBars />}</button>
          </div>
        </div>

        {menu && <nav className="container-page border-t border-slate-200 py-4 dark:border-slate-800 lg:hidden">
          <div className="grid gap-1">
            {nav.map(([path, label]) => <NavLink key={path} onClick={() => setMenu(false)} to={path} className="rounded-xl px-4 py-3 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">{label}</NavLink>)}
            <NavLink onClick={() => setMenu(false)} to="/qabul" className="btn-primary mt-2">Qabulga yozilish</NavLink>
          </div>
        </nav>}
      </header>

      <main><Routes>
        <Route path="/" element={<Home />} />
        <Route path="/xizmatlar" element={<Services />} />
        <Route path="/aptekalar" element={<Pharmacies />} />
        <Route path="/raddom" element={<Maternity />} />
        <Route path="/poliklinikalar" element={<Polyclinics />} />
        <Route path="/qabul" element={<Appointment />} />
        <Route path="*" element={<NotFound />} />
      </Routes></main>

      <footer className="mt-20 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="container-page grid gap-10 py-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-medical-600 text-white"><FaBriefcaseMedical /></span><span className="text-xl font-black">MedCare</span></div>
            <p className="muted mt-4 max-w-sm text-sm leading-6">Sog‘liq uchun ishonchli xizmatlar, mutaxassislar va tibbiyot muassasalarini bir joyda toping.</p>
          </div>
          <div>
            <h3 className="font-bold">Tezkor havolalar</h3>
            <div className="mt-4 grid gap-2 text-sm">
              <NavLink to="/xizmatlar" className="muted hover:text-medical-600">Xizmatlar va narxlar</NavLink>
              <NavLink to="/aptekalar" className="muted hover:text-medical-600">Aptekalar</NavLink>
              <NavLink to="/raddom" className="muted hover:text-medical-600">Raddomlar</NavLink>
              <NavLink to="/poliklinikalar" className="muted hover:text-medical-600">Poliklinikalar</NavLink>
            </div>
          </div>
          <div>
            <h3 className="font-bold">Aloqa</h3>
            <div className="mt-4 grid gap-3 text-sm">
              <p className="muted flex items-center gap-3"><FaPhone className="text-medical-600" /> +998 71 200 00 00</p>
              <p className="muted flex items-center gap-3"><FaClock className="text-medical-600" /> Har kuni 08:00–20:00</p>
              <p className="muted flex items-center gap-3"><FaLocationDot className="text-medical-600" /> Toshkent shahri</p>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200 py-5 text-center text-sm text-slate-500 dark:border-slate-800">© 2026 MedCare. Barcha huquqlar himoyalangan.</div>
      </footer>
    </div>
  );
}

function Home() {
  const navigate = useNavigate();
  return <div>
    <section className="overflow-hidden bg-slate-950 text-white">
      <div className="container-page grid min-h-[650px] items-center gap-12 py-20 lg:grid-cols-2">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300"><FaShieldHeart className="text-medical-400" /> Ishonchli tibbiy xizmatlar platformasi</div>
          <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl">Sog‘lig‘ingiz uchun <span className="text-medical-400">to‘g‘ri tanlov.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">Klinika xizmatlari, dorixonalar, raddomlar va poliklinikalarni tez toping. Qabulga onlayn yoziling.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => navigate("/qabul")} className="btn-primary">Qabulga yozilish <FaArrowRight /></button>
            <button onClick={() => navigate("/xizmatlar")} className="btn-secondary !border-white/10 !bg-white/5 !text-white hover:!bg-white/10">Xizmatlarni ko‘rish</button>
          </div>
          <div className="mt-10 flex flex-wrap gap-8 border-t border-white/10 pt-8">
            <div><p className="text-3xl font-black">15+</p><p className="text-sm text-slate-400">mutaxassis</p></div>
            <div><p className="text-3xl font-black">24/7</p><p className="text-sm text-slate-400">shoshilinch aloqa</p></div>
            <div><p className="text-3xl font-black">4.9</p><p className="text-sm text-slate-400">bemorlar bahosi</p></div>
          </div>
        </div>
        <div className="relative hidden lg:block">
          <div className="absolute -inset-10 rounded-full bg-medical-500/10 blur-3xl"></div>
          <div className="relative ml-auto max-w-lg rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-7 shadow-2xl backdrop-blur">
            <div className="flex items-center justify-between"><span className="font-bold">Bugungi navbat</span><span className="rounded-full bg-medical-500/20 px-3 py-1 text-xs font-bold text-medical-300">ONLAYN</span></div>
            <div className="mt-6 grid gap-3">
              {doctors.slice(0, 3).map((d, i) => <div key={d.id} className="flex items-center justify-between rounded-2xl bg-white/5 p-4">
                <div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl bg-medical-500/15 text-medical-300"><FaUserDoctor /></div><div><p className="font-bold">{d.name}</p><p className="text-xs text-slate-400">{d.specialty}</p></div></div>
                <span className="text-sm font-bold text-medical-300">{["09:30", "11:00", "14:30"][i]}</span>
              </div>)}
            </div>
            <button onClick={() => navigate("/qabul")} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 font-bold text-slate-950">Navbat tanlash <FaChevronRight /></button>
          </div>
        </div>
      </div>
    </section>

    <section className="container-page py-20">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="font-bold uppercase tracking-wider text-medical-600">Asosiy xizmatlar</p><h2 className="section-title mt-2">Kerakli bo‘limni tanlang</h2></div><button onClick={() => navigate("/xizmatlar")} className="btn-secondary">Barchasi <FaArrowRight /></button></div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          [FaBriefcaseMedical, "Klinika xizmatlari", "Ko‘rik, diagnostika va laboratoriya", "/xizmatlar"],
          [FaPills, "Aptekalar", "Yaqin dorixonalarni toping", "/aptekalar"],
          [FaHospital, "Raddomlar", "Perinatal va tug‘ruq markazlari", "/raddom"],
          [FaUserDoctor, "Poliklinikalar", "Oilaviy va shahar poliklinikalari", "/poliklinikalar"]
        ].map(([Icon, title, text, path]) => <button key={title} onClick={() => navigate(path)} className="card group p-6 text-left transition hover:-translate-y-1 hover:border-medical-200 dark:hover:border-medical-800">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-medical-50 text-xl text-medical-600 dark:bg-medical-900/30 dark:text-medical-400"><Icon /></span>
          <h3 className="mt-5 text-lg font-bold">{title}</h3><p className="muted mt-2 text-sm leading-6">{text}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-medical-600">Batafsil <FaArrowRight /></span>
        </button>)}
      </div>
    </section>

    <section className="bg-white py-20 dark:bg-slate-900/60">
      <div className="container-page grid gap-12 lg:grid-cols-2">
        <div><p className="font-bold uppercase tracking-wider text-medical-600">Mutaxassislar</p><h2 className="section-title mt-2">Tajribali shifokorlar</h2><p className="muted mt-4 max-w-xl leading-7">Sizga kerak bo‘lgan mutaxassisni tanlang va qulay vaqtda qabulga yoziling.</p></div>
        <div className="grid gap-4 sm:grid-cols-2">{doctors.map(d => <div className="card p-5" key={d.id}><div className="flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-full bg-medical-100 text-medical-700 dark:bg-medical-900/40 dark:text-medical-300"><FaUserDoctor /></div><div><h3 className="font-bold">{d.name}</h3><p className="text-sm text-medical-600">{d.specialty}</p></div></div><div className="mt-5 flex justify-between border-t border-slate-100 pt-4 text-sm dark:border-slate-800"><span className="muted">{d.experience} tajriba</span><span className="flex items-center gap-1 font-bold"><FaStar className="text-amber-400" /> {d.rating}</span></div></div>)}</div>
      </div>
    </section>
  </div>;
}

function PageHeader({ eyebrow, title, text }) {
  return <section className="bg-slate-950 py-16 text-white"><div className="container-page"><p className="font-bold uppercase tracking-wider text-medical-400">{eyebrow}</p><h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">{title}</h1><p className="mt-4 max-w-2xl text-slate-300">{text}</p></div></section>;
}

function Services() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Barchasi");
  const cats = ["Barchasi", ...new Set(services.map(s => s.category))];
  const filtered = services.filter(s => (category === "Barchasi" || s.category === category) && s.name.toLowerCase().includes(query.toLowerCase()));
  return <><PageHeader eyebrow="Klinika" title="Xizmatlar va narxlar" text="Klinikadagi asosiy tibbiy xizmatlar, davomiyligi va narxlarini bir joyda ko‘ring." />
    <section className="container-page py-12">
      <div className="card mb-7 grid gap-4 p-5 md:grid-cols-[1fr_auto]"><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Xizmat nomini qidiring..." className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-medical-500 dark:border-slate-700 dark:bg-slate-800" /><select value={category} onChange={e => setCategory(e.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800">{cats.map(c => <option key={c}>{c}</option>)}</select></div>
      <div className="grid gap-4">{filtered.map(s => <div className="card flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between" key={s.id}><div className="flex items-center gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-medical-50 text-medical-600 dark:bg-medical-900/30 dark:text-medical-400"><FaBriefcaseMedical /></span><div><h3 className="font-bold">{s.name}</h3><p className="muted mt-1 text-sm">{s.category} · {s.duration}</p></div></div><div className="flex items-center justify-between gap-6 sm:justify-end"><span className="text-lg font-black">{money(s.price)}</span><NavLink to="/qabul" className="btn-primary !px-4 !py-2.5 text-sm">Yozilish</NavLink></div></div>)}</div>
      {filtered.length === 0 && <div className="card p-12 text-center"><p className="font-bold">Xizmat topilmadi</p><p className="muted mt-2 text-sm">Qidiruv so‘zini o‘zgartirib ko‘ring.</p></div>}
    </section>
  </>;
}

function DirectoryPage({ type, title, eyebrow, text, items, icon: Icon, extra }) {
  const [query, setQuery] = useState("");
  const filtered = items.filter(x => `${x.name} ${x.address}`.toLowerCase().includes(query.toLowerCase()));
  return <><PageHeader eyebrow={eyebrow} title={title} text={text} /><section className="container-page py-12">
    <div className="mb-7 flex max-w-2xl"><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Nom yoki manzil bo‘yicha qidiring..." className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm outline-none focus:border-medical-500 dark:border-slate-700 dark:bg-slate-900" /></div>
    <div className="grid gap-5 md:grid-cols-2">{filtered.map(item => <div className="card p-6" key={item.id}>
      <div className="flex items-start justify-between gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-medical-50 text-lg text-medical-600 dark:bg-medical-900/30 dark:text-medical-400"><Icon /></span>{extra(item)}</div>
      <h3 className="mt-5 text-xl font-bold">{item.name}</h3>
      <p className="muted mt-3 flex items-start gap-2 text-sm leading-6"><FaLocationDot className="mt-1 shrink-0 text-medical-600" />{item.address}</p>
      <p className="muted mt-2 flex items-center gap-2 text-sm"><FaPhone className="text-medical-600" />{item.phone}</p>
      <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">{type === "pharmacy" && <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold dark:bg-slate-800">{item.hours}</span>}{type === "maternity" && <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold dark:bg-slate-800">{item.departments}</span>}{type === "poly" && <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold dark:bg-slate-800">{item.doctors} nafar shifokor</span>}</div>
    </div>)}</div>
  </section></>;
}

const Pharmacies = () => <DirectoryPage type="pharmacy" eyebrow="Dori-darmon" title="Aptekalar" text="Dori-darmonlarni topish uchun qulay aptekalar ro‘yxati." items={pharmacies} icon={FaPills} extra={item => item.hours === "24/7" ? <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">24/7</span> : <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold dark:bg-slate-800">{item.distance}</span>} />;
const Maternity = () => <DirectoryPage type="maternity" eyebrow="Onalik va bolalik" title="Raddomlar" text="Tug‘ruq va perinatal xizmat ko‘rsatadigan tibbiyot markazlari." items={maternityHospitals} icon={FaHospital} extra={() => <span className="rounded-full bg-medical-50 px-3 py-1 text-xs font-bold text-medical-700 dark:bg-medical-900/30 dark:text-medical-400">Perinatal</span>} />;
const Polyclinics = () => <DirectoryPage type="poly" eyebrow="Birlamchi tibbiy yordam" title="Poliklinikalar" text="Yaqin poliklinikalar, manzil va shifokorlar soni haqida ma’lumot." items={polyclinics} icon={FaHospital} extra={item => <span className="flex items-center gap-1 text-sm font-bold"><FaUserDoctor className="text-medical-600" /> {item.doctors}</span>} />;

function Appointment() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [sent, setSent] = useState(false);
  const onSubmit = data => { console.log(data); setSent(true); reset(); };
  return <><PageHeader eyebrow="Onlayn qabul" title="Qabulga yozilish" text="Ma’lumotlaringizni qoldiring. Administrator siz bilan bog‘lanib, vaqtni tasdiqlaydi." />
    <section className="container-page py-12"><div className="mx-auto grid max-w-5xl gap-7 lg:grid-cols-[.75fr_1.25fr]">
      <div className="card bg-slate-950 p-7 text-white"><FaCalendarCheck className="text-4xl text-medical-400" /><h2 className="mt-6 text-2xl font-black">Qulay vaqtni tanlang</h2><p className="mt-3 text-sm leading-6 text-slate-300">Qabulga oldindan yozilish navbatni kamaytiradi va shifokor bilan yetarli vaqt ajratishimizga yordam beradi.</p><div className="mt-8 grid gap-3 text-sm text-slate-300"><p className="flex gap-3"><FaClock className="mt-1 text-medical-400" />08:00–20:00</p><p className="flex gap-3"><FaPhone className="mt-1 text-medical-400" />+998 71 200 00 00</p></div></div>
      <form onSubmit={handleSubmit(onSubmit)} className="card p-7">
        {sent && <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-900/20 dark:text-emerald-400">So‘rovingiz qabul qilindi. Tez orada siz bilan bog‘lanamiz.</div>}
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Ism familiya" error={errors.name?.message}><input {...register("name", { required: "Ism familiya kiritilishi kerak" })} placeholder="Masalan: Ali Valiyev" /></Field>
          <Field label="Telefon" error={errors.phone?.message}><input {...register("phone", { required: "Telefon raqam kiritilishi kerak", pattern: { value: /^[+0-9 ()-]{9,20}$/, message: "Telefon raqamni tekshiring" } })} placeholder="+998 90 123 45 67" /></Field>
          <Field label="Mutaxassis"><select {...register("doctor")}><option>Terapevt</option><option>Kardiolog</option><option>Nevropatolog</option><option>UZI shifokori</option></select></Field>
          <Field label="Qulay sana"><input type="date" {...register("date", { required: "Sanani tanlang" })} /></Field>
          <Field label="Qulay vaqt"><select {...register("time")}><option>09:00</option><option>10:30</option><option>12:00</option><option>14:30</option><option>16:00</option><option>18:00</option></select></Field>
          <Field label="Tashrif turi"><select {...register("visit")}><option>Birinchi tashrif</option><option>Qayta ko‘rik</option></select></Field>
        </div>
        <Field label="Izoh" className="mt-5"><textarea rows="4" {...register("note")} placeholder="Shikoyat yoki qo‘shimcha ma’lumot..." /></Field>
        <button className="btn-primary mt-6 w-full">So‘rov yuborish <FaArrowRight /></button>
      </form>
    </div></section>
  </>;
}

function Field({ label, error, children, className = "" }) {
  return <label className={`block ${className}`}><span className="mb-2 block text-sm font-bold">{label}</span>{children}{error && <span className="mt-1 block text-xs font-semibold text-red-500">{error}</span>}</label>;
}

function NotFound() {
  return <section className="container-page py-32 text-center"><p className="text-6xl font-black text-medical-600">404</p><h1 className="mt-4 text-3xl font-black">Sahifa topilmadi</h1><NavLink to="/" className="btn-primary mt-7">Bosh sahifaga qaytish</NavLink></section>;
}

export default function App() {
  return <Layout />;
}