import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BookOpen, Building2, HeartHandshake, GraduationCap, LogIn, LogOut,
  Mail, Phone, ChevronRight, Menu, X, AlertCircle
} from "lucide-react";
import { supabase, supabaseConfigured } from "./supabase.js";
import "./style.css";

const arms = [
  { id: "CALS", name: "Counselor Awah Leadership School", tag: "LEARN",
    slogan: "Impacting Lives is the Mandate.",
    desc: "Leadership, public speaking, purpose discovery, entrepreneurship and practical skills.",
    icon: BookOpen },
  { id: "CARE", name: "Counselor Awah Real Estate", tag: "BUILD",
    slogan: "Comfort at its Peak.",
    desc: "Property information, real-estate enquiries and opportunities.",
    icon: Building2 },
  { id: "CALF", name: "Counselor Awah Leadership Foundation", tag: "IMPACT",
    slogan: "Empowering Communities.",
    desc: "Youth empowerment, education support, mentorship and community development.",
    icon: HeartHandshake }
];

function App() {
  const [page, setPage] = useState("Home");
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [courses, setCourses] = useState([]);
  const [enrolments, setEnrolments] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    let alive = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (alive && !error) setSession(data.session);
    }).catch(() => {});
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => {
      alive = false;
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!supabase) return;
    supabase.from("courses")
      .select("id,title,summary,category")
      .eq("published", true)
      .then(({ data, error }) => {
        if (!error) setCourses(data || []);
      }).catch(() => {});
  }, []);

  useEffect(() => {
    if (!supabase || !session) {
      setEnrolments([]);
      return;
    }
    supabase.from("enrollments")
      .select("id,status,courses(title)")
      .eq("student_id", session.user.id)
      .then(({ data, error }) => {
        if (!error) setEnrolments(data || []);
      }).catch(() => {});
  }, [session]);

  const go = (nextPage) => {
    setPage(nextPage);
    setMessage("");
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  async function authenticate(kind) {
    if (!supabase) {
      setMessage("The student portal is not connected yet. The website is available, but the administrator must finish the Supabase connection.");
      return;
    }
    if (!email.trim() || !password) {
      setMessage("Please enter your email address and password.");
      return;
    }
    try {
      const result = kind === "signup"
        ? await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } })
        : await supabase.auth.signInWithPassword({ email, password });
      setMessage(result.error?.message || (kind === "signup"
        ? "Account request submitted. Check your email if confirmation is enabled."
        : "You are signed in."));
    } catch (error) {
      setMessage(error.message || "We could not complete that request. Please try again.");
    }
  }

  async function enrol(courseId) {
    if (!session) { go("Student Login"); return; }
    if (!supabase) { setMessage("The student portal connection is not configured."); return; }
    const { error } = await supabase.from("enrollments").insert({
      student_id: session.user.id, course_id: courseId
    });
    setMessage(error?.message || "Your enrolment request has been submitted.");
    if (!error) {
      const { data } = await supabase.from("enrollments")
        .select("id,status,courses(title)").eq("student_id", session.user.id);
      setEnrolments(data || []);
    }
  }

  async function sendContact(event) {
    event.preventDefault();
    if (!supabase) {
      setMessage("The contact form is not connected yet. Please email counselorawah@gmail.com.");
      return;
    }
    const form = new FormData(event.currentTarget);
    const { error } = await supabase.from("contact_messages").insert({
      name: form.get("name"),
      email: form.get("email"),
      subject: form.get("subject"),
      message: form.get("message")
    });
    setMessage(error?.message || "Thank you. Your message has been sent.");
    if (!error) event.currentTarget.reset();
  }

  const currentArm = arms.find((arm) => arm.id === page);
  return (
    <>
      <header>
        <div className="brand" onClick={() => go("Home")} role="button" tabIndex="0">
          <b>CAG</b>
          <span>COUNSELOR AWAH GROUP
            <small>Raising Leaders. Raising Entrepreneurs. Raising Nation Builders.</small>
          </span>
        </div>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "open" : ""}>
          {["Home", "About", "CALS", "CARE", "CALF", "Contact"].map((item) =>
            <button key={item} onClick={() => go(item)}>{item}</button>
          )}
          <button className="cta" onClick={() => go(session ? "Dashboard" : "Student Login")}>
            {session ? "Dashboard" : "Student Login"}
          </button>
        </nav>
      </header>

      {!supabaseConfigured && (
        <div className="config-note"><AlertCircle size={17} />
          The public website is running. The student portal and online contact form will become active after the Supabase connection is configured.
        </div>
      )}

      {page === "Home" && <>
        <section className="hero">
          <label>ONE GROUP. THREE COMPLEMENTARY ARMS.</label>
          <h1>Building people.<br /><em>Transforming communities.</em></h1>
          <p>Counselor Awah Group brings together learning, enterprise and community impact through CALS, CARE and CALF.</p>
          <button onClick={() => go("About")}>Discover CAG <ChevronRight size={18} /></button>
        </section>
        <section className="wrap">
          <div className="section-heading"><label>OUR STRUCTURE</label><h2>Our Three Arms</h2>
            <p>Three complementary areas working toward one shared vision.</p></div>
          <div className="grid">{arms.map((arm) => <Arm key={arm.id} arm={arm} go={go} />)}</div>
        </section>
        <section className="mission-band">
          <label>OUR MANDATE</label><h2>Raising leaders. Raising entrepreneurs.<br />Raising nation builders.</h2>
          <button onClick={() => go("Contact")}>Get in touch <ChevronRight size={18} /></button>
        </section>
      </>}

      {page === "About" && <section className="wrap inner-page">
        <label>ABOUT CAG</label><h1>A shared vision for lasting impact.</h1>
        <p className="lead dark">Counselor Awah Group is a founder-established initiative bringing together leadership education, real-estate enterprise and community-focused social impact.</p>
        <div className="founder-card"><div className="founder-mark">CA</div><div><label>FOUNDER</label><h2>Awah Clinton Akwa</h2>
          <p>Public speaker, lifestyle entrepreneur and purpose crusader, from the Northwest Region of Cameroon.</p></div></div>
        <div className="notice">CAG and its proposed foundation activities are being developed and remain subject to applicable registration, licensing and regulatory requirements. This website does not imply government recognition or formal partnerships.</div>
        <h2>Our Three Arms</h2><div className="grid">{arms.map((arm) => <Arm key={arm.id} arm={arm} go={go} />)}</div>
      </section>}

      {currentArm && <section className="wrap inner-page">
        <label>{currentArm.id} / {currentArm.tag}</label>
        <h1>{currentArm.name}</h1>
        <p className="lead dark">{currentArm.desc}</p>
        <h2 className="arm-slogan">{currentArm.slogan}</h2>
        {page === "CALS" ? <>
          <div className="portal-callout"><GraduationCap size={34} /><div><h3>CALS Global Online Academy</h3>
            <p>Learn at your pace and develop practical skills for personal and professional growth.</p></div>
            <button onClick={() => go(session ? "Dashboard" : "Student Login")}>Student Portal</button></div>
          <h2>Available Courses</h2>
          {courses.length ? courses.map((course) => <article className="course" key={course.id}>
            <div><b>{course.title}</b><p>{course.summary}</p></div>
            <button onClick={() => enrol(course.id)}>Enrol</button>
          </article>) : <p className="muted">Course listings will appear here when published by the academy administrator.</p>}
        </> : <div className="arm-detail"><p>{page === "CARE"
          ? "For property information, real-estate enquiries and opportunities, contact our team."
          : "Our foundation arm is being developed around youth empowerment, education support, mentorship and community development."}</p>
          <button onClick={() => go("Contact")}>Make an enquiry</button></div>}
      </section>}

      {page === "Student Login" && <section className="auth">
        <label>CALS GLOBAL ONLINE ACADEMY</label><h1>Student Portal</h1>
        {session ? <><p>Signed in as {session.user.email}</p>
          <button onClick={() => go("Dashboard")}>Open dashboard</button>
          <button className="secondary" onClick={async () => { await supabase.auth.signOut(); setSession(null); setMessage("You have signed out."); }}>Sign out <LogOut size={17} /></button>
        </> : <>
          <p className="muted">Sign in to continue learning, or create a student account.</p>
          <input placeholder="Full name (for registration)" value={name} onChange={(e) => setName(e.target.value)} />
          <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button onClick={() => authenticate("login")}>Sign in <LogIn size={17} /></button>
          <button className="secondary" onClick={() => authenticate("signup")}>Create student account</button>
        </>}
        {message && <p className="message">{message}</p>}
      </section>}

      {page === "Dashboard" && <section className="wrap inner-page">
        <label>CALS STUDENT PORTAL</label><h1>My Learning Dashboard</h1>
        {!session ? <button onClick={() => go("Student Login")}>Sign in first</button> : <>
          <p>{session.user.email}</p>
          <div className="stats">
            <article><GraduationCap /><h3>{enrolments.length}</h3><p>Course enrolments</p></article>
            <article><BookOpen /><h3>Learning</h3><p>Lessons and progress will appear here.</p></article>
            <article><b className="medal">★</b><h3>Certificates</h3><p>Certificates after course completion and passing exams.</p></article>
          </div>
          <h2>My Courses</h2>
          {enrolments.length ? enrolments.map((item) => <article className="course" key={item.id}>
            <b>{item.courses?.title || "Course"}</b><span>{item.status}</span></article>) : <p className="muted">You have not enrolled in a course yet.</p>}
        </>}
      </section>}

      {page === "Contact" && <section className="wrap inner-page">
        <label>CONTACT US</label><h1>Let's start a conversation.</h1>
        <div className="contact">
          <div className="contact-details">
            <p><Mail /> <a href="mailto:counselorawah@gmail.com">counselorawah@gmail.com</a></p>
            <p><Phone /> <a href="tel:+237653702005">+237 653 702 005</a></p>
            <p><Phone /> <a href="tel:+240555536051">+240 555 536 051</a></p>
            <p>Social platforms: Awah Clinton Akwa / CALS.global</p>
          </div>
          <form onSubmit={sendContact}>
            <input name="name" placeholder="Your name" required />
            <input name="email" type="email" placeholder="Your email" required />
            <input name="subject" placeholder="Subject" />
            <textarea name="message" placeholder="Your message" required />
            <button type="submit">Send message</button>
            {message && <p className="message">{message}</p>}
          </form>
        </div>
      </section>}

      <footer><b>COUNSELOR AWAH GROUP</b>
        <p>Raising Leaders. Raising Entrepreneurs. Raising Nation Builders.</p>
        <small>© {new Date().getFullYear()} CAG. All rights reserved.</small>
      </footer>
    </>
  );
}

function Arm({ arm, go }) {
  const Icon = arm.icon;
  return <article className="arm" onClick={() => go(arm.id)} role="button" tabIndex="0"
    onKeyDown={(event) => { if (event.key === "Enter") go(arm.id); }}>
    <Icon /><label>{arm.id} · {arm.tag}</label><h3>{arm.name}</h3>
    <p>{arm.desc}</p><b>{arm.slogan}</b><p className="explore">Explore <ChevronRight size={17} /></p>
  </article>;
}

createRoot(document.getElementById("root")).render(<App />);
