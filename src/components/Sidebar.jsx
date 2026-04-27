function Sidebar() {
  return (
    <div className="sidebar">

      <h2 className="name">مصطفى احمد عزان</h2>
      <p className="job">Computer Science Student</p>

      <div className="section">
        <h3>CONTACT</h3>
        <p>📞 777729352</p>
        <p>📧 25164195@su.edu.ye</p>
        <p>📍 الحصبة - مازدا</p>
      </div>

      <div className="section">
        <h3>EDUCATION</h3>
        <p>🎓 بكالريوس علوم حاسوب</p>
      </div>

      <div className="section">
        <h3>LANGUAGE</h3>
        <p>العربية</p>
        <p>English</p>
      </div>

      <div className="section">
        <h3>SKILLS</h3>
        <p>Python</p>
        <p>C++</p>
        <p>SQL</p>
        <p>Web Development</p>
      </div>

    </div>
  );
}

export default Sidebar;