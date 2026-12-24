import { useScrollReveal } from "../hooks/useScrollReveal";

export function ScrollReveal({
  as: Tag = "div",
  className = "",
  direction = "up",
  delay = 0,
  threshold = 0.12,
  rootMargin = "0px 0px -40px 0px",
  once = true,
  style,
  children,
  ...rest
}) {
  const { ref, visible } = useScrollReveal({ threshold, rootMargin, once });

  return (
    <Tag
      ref={ref}
      className={`dt-reveal-on-scroll dt-reveal--${direction} ${
        visible ? "is-visible" : ""
      } ${className}`.trim()}
      style={{ "--dt-delay": `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}