import styles from "./Section.module.css";

type Props = {
  id?: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
};

export function Section({ id, eyebrow, title, lead, actions, children }: Props) {
  return (
    <section id={id} className={styles.section}>
      <div className="wrap">
        <div className={styles.head}>
          <div>
            <div className={styles.eyebrow}>{eyebrow}</div>
            <h2 className={styles.title}>{title}</h2>
            {lead && <p className={styles.lead}>{lead}</p>}
          </div>
          {actions}
        </div>
        {children}
      </div>
    </section>
  );
}
