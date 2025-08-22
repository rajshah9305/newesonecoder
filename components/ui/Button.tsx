import React, { forwardRef, ElementType, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../lib/utils';

// Our Button's specific props
interface ButtonCustomProps {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

// Generic props for a polymorphic component
// C: The element type to render (e.g., 'button', 'a', etc.)
// P: The custom props for our component (ButtonCustomProps)
type PolymorphicComponentProps<C extends ElementType, P = {}> = {
  as?: C; // The 'as' prop to define the rendered element
} & P & // Our custom props
  Omit<ComponentPropsWithoutRef<C>, keyof P | 'as'>; // Props of the rendered element, excluding clashes

// Define the final props for our Button component
type ButtonProps<C extends ElementType> = PolymorphicComponentProps<C, ButtonCustomProps>;

// Define the type for our component so we can use it with forwardRef and generics
// This defines a callable component that is generic and has component static properties.
type PolymorphicComponent = (<C extends ElementType = 'button'>(
  props: ButtonProps<C> & { ref?: React.ComponentPropsWithRef<C>['ref'] }
) => React.ReactElement | null) & { displayName?: string };


const Button = forwardRef(
  <C extends ElementType = 'button'>(
    { as, variant = 'default', size = 'default', className, ...props }: ButtonProps<C>,
    ref: React.ComponentPropsWithRef<C>['ref']
  ) => {
    const Component = as || 'button';

    const baseClasses =
      'inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

    const variants = {
      default: 'bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white hover:shadow-[0px_0px_30px_rgba(34,211,238,0.5)] shadow-lg shadow-cyan-500/20',
      destructive: 'bg-red-500 text-white hover:bg-red-600 hover:shadow-[0px_0px_20px_rgba(239,68,68,0.5)]',
      outline: 'border border-cyan-500/30 bg-transparent hover:bg-cyan-500/10 text-cyan-400 hover:text-cyan-300',
      secondary: 'bg-gradient-to-r from-gray-700 via-gray-800 to-black text-white hover:shadow-[0px_0px_20px_rgba(107,114,128,0.5)]',
      ghost: 'hover:bg-cyan-500/10 text-slate-700 hover:text-cyan-600',
      link: 'text-cyan-400 underline-offset-4 hover:underline hover:text-cyan-300',
    };

    const sizes = {
      default: 'h-10 px-4 py-2',
      sm: 'h-9 rounded-md px-3',
      lg: 'h-11 rounded-md px-8 text-base',
      icon: 'h-10 w-10',
    };

    const variantClass = variants[variant!];
    const sizeClass = sizes[size!];

    return (
      <Component
        className={cn(baseClasses, variantClass, sizeClass, className)}
        ref={ref}
        {...props}
      />
    );
  }
) as PolymorphicComponent;
Button.displayName = 'Button';
export default Button;
