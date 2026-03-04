import styles from "../components/todo.module.css";

export const Todo = ({id, title,completed}) => {
  <div className={styles.todo} key={id}>
    <input className={styles.checkbox} type="checkbox" checked={completed} />
    {title}
  </div>;
};
