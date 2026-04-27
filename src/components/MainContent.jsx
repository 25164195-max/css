import SkillDots from "./SkillDots";

function MainContent() {
  return (
    <div className="main">
      <h1>مصطفى احمد عزان</h1>
      <h2>Computer Science Student</h2>

      <section>
        <h3 className="title">ABOUT ME</h3>
        <p>
          أنا طالب في تخصص علوم الحاسوب، أمتلك شغفًا كبيرًا في مجال تطوير الويب.
          لدي خبرة في HTML و CSS و JavaScript و React،
          بالإضافة إلى معرفة جيدة في Python و C++ و SQL.
        </p>
      </section>

      <section>
        <h3 className="title">EXPERIENCE</h3>
        <p>
          قمت ببناء عدة مشاريع بسيطة في تطوير الويب،
          تشمل مواقع تفاعلية وتطبيقات باستخدام React،
          مع فهم جيد لتنظيم الكود وتقسيمه.
        </p>
      </section>

      <section>
        <h3 className="title">SKILL</h3>

        <SkillDots name="Web Development" level={5} />
        <SkillDots name="Python" level={4} />
        <SkillDots name="C++" level={3} />
        <SkillDots name="SQL" level={4} />
      </section>
    </div>
  );
}

export default MainContent;