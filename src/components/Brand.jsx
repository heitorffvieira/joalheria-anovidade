import Emblem from './Emblem.jsx';

export default function Brand({ onClick }) {
  return (
    <a className="brand" href="#inicio" aria-label="A Novidade Joalheria, início" onClick={onClick}>
      <Emblem className="brand-mark" thread={false} />
      <span className="wordmark">
        <span>A NOVIDADE</span>
        <span>JOALHERIA</span>
      </span>
    </a>
  );
}
