import styles from './Container.module.scss';

function Container({ as = 'div', className = '', children }) {
  const Component = as;
  const classNames = [styles.container, className].filter(Boolean).join(' ');

  return <Component className={classNames}>{children}</Component>;
}

export default Container;
