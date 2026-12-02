import Card from 'react-bootstrap/Card';

export function ProjectCard({ title, description, imageUrl, category, alt, heading = 'h3' }) {
  return <Card as="article" className="project-card">
    <Card.Img className="project-img" src={imageUrl} alt={alt} width="520" height="300" />
    <Card.Body className="project-body">
      <span className="category">{category}</span>
      <Card.Title as={heading}>{title}</Card.Title>
      <Card.Text>{description}</Card.Text>
    </Card.Body>
  </Card>;
}
