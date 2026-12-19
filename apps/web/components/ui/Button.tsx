import React from 'react';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  href?: string;
  icon?: React.ReactNode;
  isLoading?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = '',
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      href,
      icon,
      isLoading = false,
      loading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const pending = isLoading || loading;
    const baseStyles =
      'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
      primary:
        'bg-brand-primary hover:bg-brand-primary/90 bg-blue-600 hover:bg-blue-700 text-white focus:ring-brand-primary',
      secondary:
        'bg-brand-secondary hover:bg-brand-secondary/90 bg-gray-600 text-white focus:ring-brand-secondary',
      outline:
        'border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white focus:ring-brand-primary',
      ghost:
        'text-brand-primary hover:bg-brand-primary/10 focus:ring-brand-primary',
      danger:
        'bg-red-600 hover:bg-red-700 text-white focus:ring-red-600',
    };

    const sizes = {
      sm: 'text-sm py-2 px-4',
      md: 'text-base py-3 px-6',
      lg: 'text-lg py-4 px-8',
    };

    const classNames = `${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`;
    const content = pending ? (
      <>
        <svg
          className="animate-spin -ml-1 mr-2 h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
        Loading...
      </>
    ) : (
      <>
        {icon ? <span className="mr-2">{icon}</span> : null}
        {children}
      </>
    );

    if (href) {
      return (
        <a href={href} className={classNames}>
          {content}
        </a>
      );
    }

    return (
      <button
        ref={ref}
        className={classNames}
        disabled={disabled || pending}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
export default Button;
