import React from 'react';
import { render } from '@testing-library/react-native';
import {
  MIN_TOUCH_TARGET_DP,
  PRIMARY_CTA_HEIGHT_DP,
  WiggleButton,
  getTheme,
} from '@/theme';

describe('WigglePace theme tokens & components', () => {
  test('provides Sunny Storybook light and Cozy Twilight dark palettes', () => {
    const light = getTheme('light');
    const dark = getTheme('dark');

    expect(light.colors.background).toBe('#FFF9F0');
    expect(light.colors.brand).toBe('#0F7D6E');
    expect(dark.colors.background).toBe('#141828');
    expect(dark.colors.brand).toBe('#3DD1BB');
    expect(MIN_TOUCH_TARGET_DP).toBe(48);
    expect(PRIMARY_CTA_HEIGHT_DP).toBe(60);
  });

  test('propagates brand token changes into WiggleButton', async () => {
    const custom = getTheme('light');
    const rebranded = {
      ...custom,
      colors: {
        ...custom.colors,
        brand: '#2C5E4F',
      },
    };

    const { getByRole } = await render(
      <WiggleButton label="All Done!" onPress={() => {}} theme={rebranded} />,
    );
    const button = getByRole('button', { name: 'All Done!' });
    const flattened = Array.isArray(button.props.style)
      ? Object.assign({}, ...button.props.style.filter(Boolean))
      : button.props.style;

    expect(flattened.backgroundColor).toBe('#2C5E4F');
    expect(flattened.minHeight).toBe(PRIMARY_CTA_HEIGHT_DP);
  });
});
