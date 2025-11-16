import { forwardRef } from 'react';

const Button = forwardRef(({
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    disabled = false,
    children,
    className = '',
    ...props
}, ref) => {

    const baseStyles = `
    inline-flex items-center justify-center gap-2
    font-semibold rounded-lg
    transition-all duration-300
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
  `;

    const variants = {
        primary: `
      bg-white text-black border border-gray-300
      hover:bg-gray-50 hover:shadow-md
      active:bg-gray-100
      focus:ring-gray-300
    `,
        secondary: `
      bg-dark-700 text-white
      hover:bg-dark-600 hover:shadow-lg hover:scale-105
      active:bg-dark-800 active:scale-100
      focus:ring-dark-500
    `,
        outline: `
      bg-transparent text-white border-2 border-white/30
      hover:bg-white/10 hover:border-white/50
      active:bg-white/20
      focus:ring-white/50
    `,
        ghost: `
      bg-transparent text-white
      hover:bg-white/10
      active:bg-white/20
      focus:ring-white/50
    `,
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    };

    const widthClass = fullWidth ? 'w-full' : '';

    return (
        <button
            ref={ref}
            disabled={disabled}
            className={`
        ${baseStyles}
        ${variants[variant]}
        ${sizes[size]}
        ${widthClass}
        ${className}
      `}
            {...props}
        >
            {children}
        </button>
    );
});

Button.displayName = 'Button';

export default Button;