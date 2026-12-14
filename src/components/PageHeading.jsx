export default function PageHeading({ title, description }) {
  return (
    <header className="heading-band on-dark">
      <div className="wrap">
        <h1 className="display section-title">{title}</h1>
        {description && <p className="lede">{description}</p>}
      </div>
    </header>
  );
}
