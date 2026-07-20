import styles from './Button.module.scss';

/**
 * variant: 'primary' | 'secondary' | 'ghost'
 * as: 'button' | 'a'
 */
function Button({ variant = 'primary', as = 'button', className = '', children, ...rest }) {
  const classNames = [styles.button, styles[variant], className].filter(Boolean).join(' ');
  const Component = as;

  return (
    <Component className={classNames} {...rest}>
      {children}
    </Component>
  );
}

export default Button;
