export default function PageHeading({ title, description, image }) {
  return (
    <header className="heading-band on-dark">
      <div className={image ? 'wrap page-heading-grid' : 'wrap'}>
        <div>
          <h1 className="display section-title">{title}</h1>
          {description && <p className="lede">{description}</p>}
        </div>
        {image && <img src={image} alt="" className="page-heading-image" />}
      </div>
    </header>
  );
}
