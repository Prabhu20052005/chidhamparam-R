import React from 'react';

// Using simplified or generic icons for brevity and consistency
const IconWrapper = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <div className={`w-12 h-12 flex items-center justify-center rounded-lg bg-accent/20 text-accent ${className}`}>
        {children}
    </div>
);

const TextIcon = ({ text, className }: { text: string, className?: string }) => (
    <span className={`font-bold text-lg ${className}`}>{text}</span>
)

export const PythonIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="Py" /></IconWrapper>;
export const HtmlIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="H5" /></IconWrapper>;
export const CppIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="C++" /></IconWrapper>;
export const DataStructuresIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="DS" /></IconWrapper>;
export const JavaIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="Ja" /></IconWrapper>;
export const ProblemSolvingIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="PS" /></IconWrapper>;
export const OfficeIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="OA" /></IconWrapper>;
export const PhpIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="PHP" /></IconWrapper>;
export const WebDesignIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="WD" /></IconWrapper>;
export const DbmsIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="DB" /></IconWrapper>;
export const DataScienceIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="DS" /></IconWrapper>;
export const OsIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="OS" /></IconWrapper>;
export const FitIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="FIT" /></IconWrapper>;
export const NodejsIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="NJ" /></IconWrapper>;
export const SqlIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="SQL" /></IconWrapper>;
export const ApisIcon = ({ className }: { className?: string }) => <IconWrapper className={className}><TextIcon text="API" /></IconWrapper>;