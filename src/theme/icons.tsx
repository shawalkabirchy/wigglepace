import React from 'react';
import Svg, { Circle, Path, Polygon, Rect } from 'react-native-svg';

export type WiggleIconName =
  | 'shoe'
  | 'lock'
  | 'check'
  | 'arrowRight'
  | 'tv'
  | 'bus'
  | 'bell'
  | 'wifiOff'
  | 'trash'
  | 'refresh'
  | 'plus'
  | 'star'
  | 'sparkles'
  | 'chevronLeft'
  | 'alertCircle';

export interface WiggleIconProps {
  name: WiggleIconName;
  size?: number;
  color: string;
  strokeWidth?: number;
}

export function WiggleIcon({ name, size = 22, color, strokeWidth = 2.4 }: WiggleIconProps) {
  const common = {
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none' as const,
  };

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      {name === 'shoe' && (
        <>
          <Path d="M4 16v-4l4-4 3 4c2 2 5 2 8 2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" {...common} />
          <Path d="M12 10l2-2" {...common} />
        </>
      )}
      {name === 'lock' && (
        <>
          <Rect x="5" y="11" width="14" height="10" rx="2" {...common} />
          <Path d="M8 11V8a4 4 0 0 1 8 0v3" {...common} />
        </>
      )}
      {name === 'check' && <Path d="M5 12l5 5L19 7" {...common} />}
      {name === 'arrowRight' && <Path d="M5 12h14M13 6l6 6-6 6" {...common} />}
      {name === 'tv' && (
        <>
          <Rect x="3" y="5" width="18" height="12" rx="2" {...common} />
          <Path d="M8 21h8M12 17v4" {...common} />
        </>
      )}
      {name === 'bus' && (
        <>
          <Rect x="4" y="4" width="16" height="13" rx="3" {...common} />
          <Path d="M4 11h16M8 17v3M16 17v3" {...common} />
        </>
      )}
      {name === 'bell' && (
        <>
          <Path d="M6 16v-5a6 6 0 1 1 12 0v5l2 2H4l2-2z" {...common} />
          <Path d="M10 20a2 2 0 0 0 4 0" {...common} />
        </>
      )}
      {name === 'wifiOff' && (
        <>
          <Path d="M2 2l20 20" {...common} />
          <Path d="M8.5 16.5a5 5 0 0 1 7 0" {...common} />
          <Path d="M5 12.5a10 10 0 0 1 5.2-2.7M14.3 9.7A10 10 0 0 1 19 12.5" {...common} />
          <Circle cx="12" cy="20" r="1" fill={color} />
        </>
      )}
      {name === 'trash' && (
        <>
          <Path d="M4 7h16M10 11v6M14 11v6" {...common} />
          <Path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" {...common} />
          <Path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" {...common} />
        </>
      )}
      {name === 'refresh' && (
        <>
          <Path d="M20 11a8 8 0 1 0 2 5.3" {...common} />
          <Path d="M20 4v7h-7" {...common} />
        </>
      )}
      {name === 'plus' && <Path d="M12 5v14M5 12h14" {...common} />}
      {name === 'star' && (
        <Path
          d="M12 3.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7z"
          {...common}
        />
      )}
      {name === 'sparkles' && (
        <>
          <Path d="M12 3l1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8L5.5 9.5l4.7-1.7z" {...common} />
          <Path d="M19 16l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" {...common} />
        </>
      )}
      {name === 'chevronLeft' && <Path d="M15 6l-6 6 6 6" {...common} />}
      {name === 'alertCircle' && (
        <>
          <Circle cx="12" cy="12" r="9" {...common} />
          <Path d="M12 8v4M12 16h.01" {...common} />
        </>
      )}
    </Svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Playful multi-color illustrated SVGs (Sunny Storybook Stage)               */
/* -------------------------------------------------------------------------- */
export type WiggleIllustrationName = 'bus' | 'sneaker' | 'tv' | 'lock' | 'starBurst';

export interface WiggleIllustrationProps {
  name: WiggleIllustrationName;
  size?: number;
}

export function WiggleIllustration({ name, size = 28 }: WiggleIllustrationProps) {
  const outline = '#1E2540';

  if (name === 'bus') {
    const height = Math.round(size * 0.82);
    return (
      <Svg
        width={size}
        height={height}
        viewBox="0 0 32 26"
        accessible={false}
        importantForAccessibility="no-hide-descendants"
      >
        <Rect x="2" y="4" width="28" height="17" rx="5" fill="#FBBF24" stroke={outline} strokeWidth="2" />
        <Rect x="5" y="7" width="7" height="6" rx="1.5" fill="#DBEAFE" stroke={outline} strokeWidth="1.4" />
        <Rect x="14" y="7" width="7" height="6" rx="1.5" fill="#DBEAFE" stroke={outline} strokeWidth="1.4" />
        <Rect x="23" y="7" width="4" height="6" rx="1.2" fill="#DBEAFE" stroke={outline} strokeWidth="1.4" />
        <Circle cx="9" cy="21" r="3.4" fill={outline} />
        <Circle cx="9" cy="21" r="1.2" fill="#FFFFFF" />
        <Circle cx="23" cy="21" r="3.4" fill={outline} />
        <Circle cx="23" cy="21" r="1.2" fill="#FFFFFF" />
      </Svg>
    );
  }

  if (name === 'sneaker') {
    const height = Math.round(size * 0.72);
    return (
      <Svg
        width={size}
        height={height}
        viewBox="0 0 48 34"
        accessible={false}
        importantForAccessibility="no-hide-descendants"
      >
        <Path
          d="M6 22v-6l8-9 6 6c5 4 11 4 18 4 3 0 5 2 5 5v4H6z"
          fill="#0F7D6E"
          stroke={outline}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <Path
          d="M6 25h37v2.5a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V25z"
          fill="#FFFFFF"
          stroke={outline}
          strokeWidth="2.2"
        />
        <Path d="M18 11l5-3M22 15l5-3" stroke="#FBBF24" strokeWidth="2.8" strokeLinecap="round" />
      </Svg>
    );
  }

  if (name === 'tv') {
    const height = Math.round(size * 0.86);
    return (
      <Svg
        width={size}
        height={height}
        viewBox="0 0 28 24"
        accessible={false}
        importantForAccessibility="no-hide-descendants"
      >
        <Path d="M10 2l4 4 4-4" fill="none" stroke={outline} strokeWidth="2.2" strokeLinecap="round" />
        <Rect x="2" y="6" width="24" height="16" rx="4" fill="#F59E0B" stroke={outline} strokeWidth="2" />
        <Rect x="5" y="9" width="18" height="10" rx="2" fill="#E0F2FE" stroke={outline} strokeWidth="1.4" />
        <Polygon points="12,11.5 17.5,14 12,16.5" fill="#0F7D6E" />
      </Svg>
    );
  }

  if (name === 'lock') {
    return (
      <Svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        accessible={false}
        importantForAccessibility="no-hide-descendants"
      >
        <Path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke={outline} strokeWidth="2.2" strokeLinecap="round" />
        <Rect x="5" y="11" width="14" height="10" rx="3" fill="#FBBF24" stroke={outline} strokeWidth="2" />
        <Circle cx="12" cy="16" r="1.4" fill={outline} />
      </Svg>
    );
  }

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      <Circle cx="20" cy="20" r="18" fill="#FFF4D4" stroke="#F4C45E" strokeWidth="2" />
      <Path
        d="M20 8l3.1 6.7 7.3.9-5.4 5 1.4 7.2-6.4-3.5-6.4 3.5 1.4-7.2-5.4-5 7.3-.9z"
        fill="#F59E0B"
        stroke={outline}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
