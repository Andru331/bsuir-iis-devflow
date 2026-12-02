export function ProjectCard({ title, description, imageUrl, category, alt, heading: Heading = 'h3' }) {
  return <article className="project-card">
    <img className="project-img" src={imageUrl} alt={alt} width="520" height="300" />
    <div className="project-body">
      <span className="category">{category}</span>
      <Heading>{title}</Heading>
      <p>{description}</p>
    </div>
  </article>;
}
