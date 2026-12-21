import { m } from "framer-motion";

export default function Reveal({
  children,
  delay = 0,
  y = 16,
  className = "",
  as = "div",
}) {
  const Comp = m[as] || m.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}