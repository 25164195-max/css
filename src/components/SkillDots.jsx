function SkillDots({ name, level }) {
  return (
    <div className="skill">
      <span>{name}</span>
      <div>
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={i <= level ? "dot filled" : "dot"}
          ></span>
        ))}
      </div>
    </div>
  );
}

export default SkillDots;