import { useState, useEffect } from 'react';

interface IconProps {
    iconPath: string;
    className?: string;
}

const DynamicSVGIcon = ({ iconPath, className = '' }: IconProps) => {
    const [svgContent, setSvgContent] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadSVG = async () => {
            try {
                const response = await fetch(iconPath);
                const text = await response.text();
                setSvgContent(text);
            } catch (error) {
                console.error(`Failed to load SVG: ${iconPath}`, error);
            } finally {
                setIsLoading(false);
            }
        };

        loadSVG();
    }, [iconPath]);

    if (isLoading) {
        return <div className={`w-5 h-5 ${className}`} />;
    }

    return (
        <span
            className={className}
            dangerouslySetInnerHTML={{ __html: svgContent }}
        />
    );
};

export default DynamicSVGIcon;

