type ButtonProps = {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  color?: 'primary' | 'success' | 'danger' | 'secondary';
};

export function Button({ children, onClick, type = 'button', disabled = false, color = 'primary' }: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${color}`}
    >
      {children}
    </button>
  );
}
