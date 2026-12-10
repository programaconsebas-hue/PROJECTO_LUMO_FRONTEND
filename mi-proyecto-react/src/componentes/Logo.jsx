import Icon from "./Icon";

function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? "logo-light" : ""}`} href="#inicio" aria-label="Lumo inicio">
      <span className="logo-mark">
        <Icon name="car" size={19} />
      </span>
      <span>LUMO</span>
    </a>
  );
}

export default Logo;