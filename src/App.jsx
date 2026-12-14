
import React, { useState } from "react";
import "./App.css";

const initialAssignments = [
  { id: 1, subject: "Data Structures", title: "Linked List Implementation", due: "Dec 18, 2026", status: "Pending" },
  { id: 2, subject: "Database Management", title: "SQL Queries Practicum", due: "Dec 20, 2026", status: "Pending" },
  { id: 3, subject: "Computer Networks", title: "Network Topology Report", due: "Dec 12, 2026", status: "Submitted" }
];

const timetable = [
  { time: "09:00 - 10:00", mon: "Data Structures", tue: "Java Programming", wed: "DBMS", thu: "Computer Networks", fri: "Data Structures" },
  { time: "10:00 - 11:00", mon: "DBMS", tue: "Cyber Security", wed: "Java Programming", thu: "Data Structures", fri: "DBMS" },
  { time: "11:15 - 12:15", mon: "Computer Networks", tue: "DBMS", wed: "Cyber Security", thu: "Java Programming", fri: "Cyber Security" },
  { time: "01:00 - 02:00", mon: "Java Lab", tue: "Library", wed: "Networks Lab", thu: "Java Lab", fri: "Mentoring" },
  { time: "02:00 - 03:00", mon: "Java Lab", tue: "Cyber Security", wed: "Networks Lab", thu: "Project Work", fri: "Sports" }
];

const announcements = [
  { category: "Academic", date: "Dec 14, 2026", title: "Internal Assessment Schedule Released", description: "The schedule for the upcoming internal assessments is now available. Check your department notice board." },
  { category: "Events", date: "Dec 12, 2026", title: "Annual Tech Fest Registration", description: "Registrations are open for technical events, coding competitions and project exhibitions." },
  { category: "General", date: "Dec 10, 2026", title: "Library Working Hours Updated", description: "The central library will remain open until 7:00 PM on weekdays." },
  { category: "Academic", date: "Dec 08, 2026", title: "Semester Project Guidelines", description: "Students can now access project guidelines and submission instructions through the department." }
];

function App() {
  const [activePage, setActivePage] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [assignmentList, setAssignmentList] = useState(initialAssignments);
  const [selectedDay, setSelectedDay] = useState("mon");
  const [contactSent, setContactSent] = useState(false);
  const [studentName] = useState("Rishika");

  const navItems = ["Home", "Dashboard", "Academics", "Announcements", "Contact"];

  const navigate = (page) => {
    setActivePage(page);
    setMenuOpen(false);
    setSearch("");
    setContactSent(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const markSubmitted = (id) => {
    setAssignmentList(items =>
      items.map(item =>
        item.id === id ? { ...item, status: "Submitted" } : item
      )
    );
  };

  const filteredAssignments = assignmentList.filter(item =>
    `${item.subject} ${item.title}`.toLowerCase().includes(search.toLowerCase())
  );

  const filteredAnnouncements = announcements.filter(item =>
    `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="portal">

      {/* NAVIGATION BAR */}
      <header className="navbar">
        <button className="brand" onClick={() => navigate("Home")}>
          <span className="brand-mark">C</span>
          <span>Campus<span className="brand-highlight">Connect</span></span>
        </button>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span></span><span></span><span></span>
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(item => (
            <button
              key={item}
              className={activePage === item ? "nav-link active" : "nav-link"}
              onClick={() => navigate(item)}
            >
              {item}
            </button>
          ))}

          <button className="nav-login" onClick={() => navigate("Dashboard")}>
            Student Portal ↗
          </button>
        </nav>
      </header>

      <main>

        {/* HOME PAGE */}
        {activePage === "Home" && (
          <>
            <section className="hero">
              <div className="hero-content">
                <div className="eyebrow">✦ YOUR CAMPUS, ONE PLACE</div>
                <h1>Learn. Grow.<br /><span>Achieve more.</span></h1>
                <p>
                  Your academic life, organised. Access your classes,
                  track your progress, stay updated and make every
                  campus day count.
                </p>

                <div className="hero-actions">
                  <button className="btn-primary" onClick={() => navigate("Dashboard")}>
                    Explore Dashboard →
                  </button>
                  <button className="btn-secondary" onClick={() => navigate("Academics")}>
                    Explore Academics ↗
                  </button>
                </div>

                <div className="hero-proof">
                  <div className="avatar-stack">
                    <span>R</span><span>A</span><span>K</span><span>+</span>
                  </div>
                  <div>
                    <strong>One connected campus.</strong>
                    <small>Everything you need to stay on track.</small>
                  </div>
                </div>
              </div>

              <div className="hero-visual">
                <img src="https://cehhs.usu.edu/hdfs/images/pexels-pixabay-267885.jpg" alt="Graduation" />
                <div className="hero-image-label">
                  <span>✦</span>
                  <div>
                    <strong>Make today count</strong>
                    <small>Your journey starts here</small>
                  </div>
                </div>
                <div className="floating-card attendance-float">
                  <span className="float-icon">✓</span>
                  <div><small>Attendance</small><strong>96.5%</strong></div>
                </div>
                <div className="floating-card task-float">
                  <span className="float-icon purple-icon">▤</span>
                  <div><small>Assignments</small><strong>2 Pending</strong></div>
                </div>
              </div>
            </section>

            <section className="home-stats">
              <div><strong>96.5%</strong><small>Attendance</small></div>
              <div><strong>08</strong><small>Current subjects</small></div>
              <div><strong>8.8 / 10</strong><small>CGPA</small></div>
              <div><strong>12</strong><small>Campus activities</small></div>
            </section>

            <section className="home-about">
              <div className="eyebrow">WELCOME TO CAMPUSCONNECT</div>
              <h2>Your campus life,<br /><span>all in one place.</span></h2>
              <p>
                CampusConnect is a student information portal designed to make
                academic management simple. View your performance, manage
                assignments, check your timetable and stay informed about
                everything happening on campus.
              </p>

              <div className="home-feature-grid">
                <div className="feature-card">
                  <span>◷</span>
                  <h3>Track Attendance</h3>
                  <p>Monitor your attendance and academic progress.</p>
                </div>
                <div className="feature-card">
                  <span>▤</span>
                  <h3>Manage Academics</h3>
                  <p>View assignments, subjects and class schedules.</p>
                </div>
                <div className="feature-card">
                  <span>✦</span>
                  <h3>Stay Updated</h3>
                  <p>Never miss an important campus announcement.</p>
                </div>
              </div>
            </section>

            <section className="home-cta">
              <div>
                <h2>Ready to explore your student portal?</h2>
                <p>Access your academic information in one place.</p>
              </div>
              <button className="btn-light" onClick={() => navigate("Dashboard")}>
                Open Dashboard →
              </button>
            </section>
          </>
        )}

        {/* DASHBOARD PAGE */}
        {activePage === "Dashboard" && (
          <section className="page-container">
            <div className="page-heading">
              <div className="eyebrow">STUDENT SPACE</div>
              <h1>Welcome back, <span>{studentName}!</span></h1>
              <p>Here's an overview of your academic performance.</p>
            </div>

            <div className="profile-banner">
              <div className="profile-avatar">RA</div>
              <div className="profile-info">
                <h2>{studentName} A</h2>
                <p>B.Tech · Computer Science and Engineering</p>
                <span>● Active Student</span>
              </div>
              <div className="profile-number">
                <small>REGISTER NUMBER</small>
                <strong>URK25CS6034</strong>
              </div>
            </div>

            <div className="dashboard-cards">
              <div className="metric-card metric-purple">
                <span>◷</span>
                <small>OVERALL ATTENDANCE</small>
                <strong>96.5%</strong>
                <p>Excellent attendance</p>
              </div>
              <div className="metric-card metric-pink">
                <span>✦</span>
                <small>CURRENT CGPA</small>
                <strong>8.8 <em>/ 10</em></strong>
                <p>Academic performance</p>
              </div>
              <div className="metric-card metric-mint">
                <span>▤</span>
                <small>SUBJECTS</small>
                <strong>08</strong>
                <p>Current semester</p>
              </div>
              <div className="metric-card metric-yellow">
                <span>✎</span>
                <small>ASSIGNMENTS</small>
                <strong>{assignmentList.filter(a => a.status === "Pending").length}</strong>
                <p>Pending submissions</p>
              </div>
            </div>

            <div className="dashboard-details">
              <div className="panel profile-details">
                <div className="panel-heading">
                  <div><small>PERSONAL INFORMATION</small><h3>Student Details</h3></div>
                  <span className="panel-icon">♙</span>
                </div>
                <div className="detail-row"><span>Full Name</span><strong>Rishika A</strong></div>
                <div className="detail-row"><span>Register Number</span><strong>URK25CS6034</strong></div>
                <div className="detail-row"><span>Programme</span><strong>B.Tech</strong></div>
                <div className="detail-row"><span>Department</span><strong>Computer Science & Engineering</strong></div>
                <div className="detail-row"><span>Semester</span><strong>Semester III</strong></div>
                <div className="detail-row"><span>Academic Year</span><strong>2026–2027</strong></div>
              </div>

              <div className="panel performance-panel">
                <div className="panel-heading">
                  <div><small>ACADEMIC OVERVIEW</small><h3>Your Performance</h3></div>
                  <span className="panel-icon pink-icon">✦</span>
                </div>
                <div className="big-gpa">8.8 <span>/ 10</span></div>
                <p className="performance-label">Current CGPA</p>
                <div className="progress-track"><div className="progress-fill"></div></div>
                <div className="progress-labels"><span>Academic progress</span><strong>88%</strong></div>
                <div className="performance-message">
                  Keep learning and continue your progress!
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ACADEMICS PAGE */}
        {activePage === "Academics" && (
          <section className="page-container">
            <div className="page-heading">
              <div className="eyebrow">ACADEMIC MANAGEMENT</div>
              <h1>Your academics, <span>simplified.</span></h1>
              <p>Manage assignments and check your weekly class timetable.</p>
            </div>

            <div className="panel academic-panel">
              <div className="panel-heading">
                <div><small>YOUR WORKSPACE</small><h3>Assignments</h3></div>
                <span className="count-badge">
                  {assignmentList.filter(a => a.status === "Pending").length} Pending
                </span>
              </div>

              <div className="search-box">
                <span>⌕</span>
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search assignments..."
                />
              </div>

              <div className="assignment-list">
                {filteredAssignments.length ? filteredAssignments.map(item => (
                  <div className="assignment-item" key={item.id}>
                    <div className="assignment-file">▤</div>
                    <div className="assignment-info">
                      <strong>{item.title}</strong>
                      <small>{item.subject} · Due {item.due}</small>
                    </div>
                    <div className="assignment-action">
                      <span className={item.status === "Submitted" ? "status submitted" : "status pending"}>
                        {item.status}
                      </span>
                      {item.status === "Pending" && (
                        <button onClick={() => markSubmitted(item.id)}>Submit Assignment</button>
                      )}
                    </div>
                  </div>
                )) : <p className="empty-state">No matching assignments found.</p>}
              </div>
            </div>

            <div className="panel timetable-panel">
              <div className="panel-heading">
                <div><small>WEEKLY SCHEDULE</small><h3>Class Timetable</h3></div>
                <span className="panel-icon">▦</span>
              </div>

              <div className="day-tabs">
                {[["mon", "Monday"], ["tue", "Tuesday"], ["wed", "Wednesday"], ["thu", "Thursday"], ["fri", "Friday"]].map(([key, label]) => (
                  <button
                    key={key}
                    className={selectedDay === key ? "day-tab selected" : "day-tab"}
                    onClick={() => setSelectedDay(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="timetable-list">
                {timetable.map((item, index) => (
                  <div className="class-row" key={item.time}>
                    <div className="class-time">{item.time}</div>
                    <div className="class-dot"></div>
                    <div className="class-subject">
                      <strong>{item[selectedDay]}</strong>
                      <small>{index >= 3 ? "Practical / Activity" : "Lecture"}</small>
                    </div>
                    <span className="class-number">0{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ANNOUNCEMENTS PAGE */}
        {activePage === "Announcements" && (
          <section className="page-container">
            <div className="page-heading">
              <div className="eyebrow">CAMPUS UPDATES</div>
              <h1>What's happening <span>on campus.</span></h1>
              <p>Stay informed about academic notices, events and campus activities.</p>
            </div>

            <div className="search-box announcement-search">
              <span>⌕</span>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search announcements..."
              />
            </div>

            <div className="announcement-grid">
              {filteredAnnouncements.map((item, index) => (
                <article className="announcement-card" key={item.title}>
                  <div className={`announcement-symbol symbol-${index % 3}`}>
                    {index % 3 === 0 ? "▤" : index % 3 === 1 ? "✧" : "◷"}
                  </div>
                  <div className="announcement-meta">
                    <span>{item.category}</span>
                    <small>{item.date}</small>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="announcement-read">CampusConnect Update</span>
                </article>
              ))}
              {filteredAnnouncements.length === 0 && (
                <p className="empty-state">No announcements found.</p>
              )}
            </div>
          </section>
        )}

        {/* CONTACT PAGE */}
        {activePage === "Contact" && (
          <section className="page-container contact-page">
            <div className="page-heading">
              <div className="eyebrow">WE'RE HERE TO HELP</div>
              <h1>Let's <span>connect.</span></h1>
              <p>Have a question about your academics or student account? Contact us.</p>
            </div>

            <div className="contact-layout">
              <div className="contact-info-panel">
                <h2>Get in touch</h2>
                <p>Our student support team is here to help you with your queries.</p>
                <div className="contact-info-item">
                  <span>✉</span>
                  <div><small>Email</small><strong>support@campusconnect.edu</strong></div>
                </div>
                <div className="contact-info-item">
                  <span>⌖</span>
                  <div><small>Location</small><strong>Student Support Centre, Campus</strong></div>
                </div>
                <div className="contact-info-item">
                  <span>◷</span>
                  <div><small>Working hours</small><strong>Monday – Friday, 9 AM – 5 PM</strong></div>
                </div>
              </div>

              <form className="contact-form" onSubmit={e => {
                e.preventDefault();
                setContactSent(true);
              }}>
                <h2>Send us a message</h2>
                <p>Fill in the details below.</p>

                <label>Your Name<input required placeholder="Enter your name" /></label>
                <label>Email Address<input required type="email" placeholder="you@example.com" /></label>
                <label>Subject
                  <select defaultValue="" required>
                    <option value="" disabled>Select a topic</option>
                    <option>Academic Support</option>
                    <option>Student Account</option>
                    <option>Campus Information</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>Your Message<textarea required rows="5" placeholder="Write your message here..."></textarea></label>

                <button className="btn-primary form-submit" type="submit">Send Message →</button>
                {contactSent && <div className="success-message">✓ Your demo message has been submitted successfully!</div>}
              </form>
            </div>
          </section>
        )}

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <button className="brand footer-logo" onClick={() => navigate("Home")}>
              <span className="brand-mark">C</span>
              <span>Campus<span className="brand-highlight">Connect</span></span>
            </button>
            <p>One connected space for your campus life. Learn, grow and achieve more every day.</p>
          </div>

          <div className="footer-column">
            <strong>Explore</strong>
            {navItems.slice(0, 3).map(item => (
              <button key={item} onClick={() => navigate(item)}>{item}</button>
            ))}
          </div>

          <div className="footer-column">
            <strong>Information</strong>
            {navItems.slice(3).map(item => (
              <button key={item} onClick={() => navigate(item)}>{item}</button>
            ))}
          </div>

          <div className="footer-column">
            <strong>Stay Connected</strong>
            <p>Follow campus news and student activities.</p>
            <div className="social-links">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">ig</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">in</a>
              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">yt</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 CampusConnect. All rights reserved.</span>
          <span>Designed for students, built for success.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
