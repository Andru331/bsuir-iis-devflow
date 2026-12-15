import styles from './ProjectCard.module.css';
export function ProjectCard({ title, description, imageUrl, category, alt, heading: Heading = 'h3' }) {
  return <article className={styles['project-card']}>
    <img className={styles['project-img']} src={imageUrl} alt={alt} width="520" height="300" />
    <div className={styles['project-body']}>
      <span className={styles['category']}>{category}</span>
      <Heading>{title}</Heading>
      <p>{description}</p>
    </div>
  </article>;
}
