import { writable } from 'svelte/store';

export type DotType = 'square' | 'dots' | 'rounded' | 'extra-rounded' | 'classy' | 'classy-rounded';
export type CornerSquareType = 'square' | 'dot' | 'extra-rounded';
export type CornerDotType = 'square' | 'dot';
export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';
export type GradientType = 'none' | 'linear' | 'radial';

export interface GradientConfig {
	type: GradientType;
	rotation: number;
	colorStops: { offset: number; color: string }[];
}

export interface FrameConfig {
	enabled: boolean;
	style: 'simple' | 'rounded' | 'banner' | 'badge';
	color: string;
	text: string;
	textColor: string;
	textPosition: 'top' | 'bottom';
}

export interface QRConfig {
	data: string;
	width: number;
	height: number;
	margin: number;
	dotsColor: string;
	dotsGradient: GradientConfig;
	backgroundColor: string;
	backgroundGradient: GradientConfig;
	dotType: DotType;
	cornerSquareType: CornerSquareType;
	cornerSquareColor: string;
	cornerDotType: CornerDotType;
	cornerDotColor: string;
	errorCorrectionLevel: ErrorCorrectionLevel;
	logo: string | null;
	logoSize: number;
	frame: FrameConfig;
}

// Style presets - defines shape and gradient type
export interface StylePreset {
	name: string;
	dotType: DotType;
	cornerSquareType: CornerSquareType;
	cornerDotType: CornerDotType;
	gradientType: GradientType;
	gradientRotation: number;
}

export const stylePresets: StylePreset[] = [
	{
		name: 'Classic',
		dotType: 'square',
		cornerSquareType: 'square',
		cornerDotType: 'square',
		gradientType: 'none',
		gradientRotation: 0
	},
	{
		name: 'Rounded',
		dotType: 'rounded',
		cornerSquareType: 'extra-rounded',
		cornerDotType: 'dot',
		gradientType: 'linear',
		gradientRotation: 45
	},
	{
		name: 'Dots',
		dotType: 'dots',
		cornerSquareType: 'dot',
		cornerDotType: 'dot',
		gradientType: 'linear',
		gradientRotation: 90
	},
	{
		name: 'Classy',
		dotType: 'classy',
		cornerSquareType: 'square',
		cornerDotType: 'square',
		gradientType: 'radial',
		gradientRotation: 0
	},
	{
		name: 'Elegant',
		dotType: 'classy-rounded',
		cornerSquareType: 'extra-rounded',
		cornerDotType: 'dot',
		gradientType: 'linear',
		gradientRotation: 135
	},
	{
		name: 'Modern',
		dotType: 'extra-rounded',
		cornerSquareType: 'extra-rounded',
		cornerDotType: 'dot',
		gradientType: 'radial',
		gradientRotation: 0
	}
];

// Color palette categories
export interface ColorPalette {
	name: string;
	primary: string;
	secondary: string;
	background: string;
	accent: string;
}

export interface PaletteCategory {
	name: string;
	palettes: ColorPalette[];
}

export const paletteCategories: PaletteCategory[] = [
	{
		name: 'Neutral',
		palettes: [
			{ name: 'Classic', primary: '#000000', secondary: '#333333', background: '#ffffff', accent: '#000000' },
			{ name: 'Charcoal', primary: '#1f2937', secondary: '#374151', background: '#f3f4f6', accent: '#111827' },
			{ name: 'Slate', primary: '#475569', secondary: '#64748b', background: '#f1f5f9', accent: '#334155' },
			{ name: 'Steel', primary: '#374151', secondary: '#4b5563', background: '#e5e7eb', accent: '#1f2937' },
			{ name: 'Noir', primary: '#18181b', secondary: '#27272a', background: '#fafafa', accent: '#09090b' }
		]
	},
	{
		name: 'Blue',
		palettes: [
			{ name: 'Ocean', primary: '#0077b6', secondary: '#023e8a', background: '#caf0f8', accent: '#03045e' },
			{ name: 'Cobalt', primary: '#1d4ed8', secondary: '#3b82f6', background: '#dbeafe', accent: '#1e40af' },
			{ name: 'Navy', primary: '#1e3a5f', secondary: '#0369a1', background: '#e0f2fe', accent: '#0c4a6e' },
			{ name: 'Sapphire', primary: '#2563eb', secondary: '#3b82f6', background: '#eff6ff', accent: '#1d4ed8' },
			{ name: 'Sky', primary: '#0284c7', secondary: '#0ea5e9', background: '#e0f2fe', accent: '#0369a1' },
			{ name: 'Arctic', primary: '#4ea8de', secondary: '#90e0ef', background: '#f0f9ff', accent: '#0077b6' }
		]
	},
	{
		name: 'Green',
		palettes: [
			{ name: 'Forest', primary: '#2d6a4f', secondary: '#40916c', background: '#d8f3dc', accent: '#1b4332' },
			{ name: 'Mint', primary: '#10b981', secondary: '#34d399', background: '#d1fae5', accent: '#059669' },
			{ name: 'Emerald', primary: '#047857', secondary: '#10b981', background: '#d1fae5', accent: '#065f46' },
			{ name: 'Teal', primary: '#0d9488', secondary: '#14b8a6', background: '#ccfbf1', accent: '#0f766e' },
			{ name: 'Olive', primary: '#4d7c0f', secondary: '#65a30d', background: '#ecfccb', accent: '#3f6212' },
			{ name: 'Lime', primary: '#65a30d', secondary: '#84cc16', background: '#ecfccb', accent: '#4d7c0f' }
		]
	},
	{
		name: 'Red',
		palettes: [
			{ name: 'Fire', primary: '#dc2f02', secondary: '#e85d04', background: '#fff0e6', accent: '#9d0208' },
			{ name: 'Ruby', primary: '#e11d48', secondary: '#f43f5e', background: '#ffe4e6', accent: '#be123c' },
			{ name: 'Crimson', primary: '#b91c1c', secondary: '#dc2626', background: '#fee2e2', accent: '#991b1b' },
			{ name: 'Coral', primary: '#ff6b6b', secondary: '#ff8787', background: '#fff9f0', accent: '#ee5a5a' },
			{ name: 'Rose', primary: '#b76e79', secondary: '#c9a0a0', background: '#fff5f5', accent: '#8b4557' }
		]
	},
	{
		name: 'Purple',
		palettes: [
			{ name: 'Lavender', primary: '#7b2cbf', secondary: '#9d4edd', background: '#f3e8ff', accent: '#5a189a' },
			{ name: 'Grape', primary: '#6a0dad', secondary: '#8b5cf6', background: '#e6d5f2', accent: '#4a0080' },
			{ name: 'Plum', primary: '#7e22ce', secondary: '#a855f7', background: '#fae8ff', accent: '#6b21a8' },
			{ name: 'Violet', primary: '#7c3aed', secondary: '#8b5cf6', background: '#ede9fe', accent: '#6d28d9' },
			{ name: 'Indigo', primary: '#4f46e5', secondary: '#6366f1', background: '#e0e7ff', accent: '#4338ca' },
			{ name: 'Fuchsia', primary: '#c026d3', secondary: '#d946ef', background: '#fdf4ff', accent: '#a21caf' }
		]
	},
	{
		name: 'Orange',
		palettes: [
			{ name: 'Sunset', primary: '#f94144', secondary: '#f8961e', background: '#fff3e6', accent: '#f3722c' },
			{ name: 'Amber', primary: '#f59e0b', secondary: '#fbbf24', background: '#fef3c7', accent: '#d97706' },
			{ name: 'Peach', primary: '#ea580c', secondary: '#f97316', background: '#fff7ed', accent: '#c2410c' },
			{ name: 'Tangerine', primary: '#c2410c', secondary: '#ea580c', background: '#ffedd5', accent: '#9a3412' },
			{ name: 'Bronze', primary: '#92400e', secondary: '#b45309', background: '#fef3c7', accent: '#78350f' },
			{ name: 'Coffee', primary: '#78350f', secondary: '#92400e', background: '#fef3c7', accent: '#451a03' }
		]
	},
	{
		name: 'Cyan',
		palettes: [
			{ name: 'Aqua', primary: '#0891b2', secondary: '#06b6d4', background: '#cffafe', accent: '#0e7490' },
			{ name: 'Cyan', primary: '#0e7490', secondary: '#22d3ee', background: '#cffafe', accent: '#155e75' },
			{ name: 'Turquoise', primary: '#14b8a6', secondary: '#2dd4bf', background: '#ccfbf1', accent: '#0d9488' }
		]
	},
	{
		name: 'Dark',
		palettes: [
			{ name: 'Midnight', primary: '#4361ee', secondary: '#4cc9f0', background: '#0d1b2a', accent: '#7209b7' },
			{ name: 'Neon', primary: '#ff00ff', secondary: '#00ffff', background: '#0a0a0a', accent: '#00ffff' },
			{ name: 'Cyber', primary: '#00ff00', secondary: '#00cc00', background: '#000000', accent: '#00ff00' },
			{ name: 'Matrix', primary: '#22c55e', secondary: '#4ade80', background: '#052e16', accent: '#15803d' },
			{ name: 'Synthwave', primary: '#f472b6', secondary: '#a855f7', background: '#1e1b4b', accent: '#ec4899' }
		]
	}
];

export const defaultConfig: QRConfig = {
	data: 'https://example.com',
	width: 300,
	height: 300,
	margin: 10,
	dotsColor: '#000000',
	dotsGradient: {
		type: 'none',
		rotation: 0,
		colorStops: []
	},
	backgroundColor: '#ffffff',
	backgroundGradient: {
		type: 'none',
		rotation: 0,
		colorStops: []
	},
	dotType: 'square',
	cornerSquareType: 'square',
	cornerSquareColor: '#000000',
	cornerDotType: 'square',
	cornerDotColor: '#000000',
	errorCorrectionLevel: 'M',
	logo: null,
	logoSize: 0.4,
	frame: {
		enabled: false,
		style: 'simple',
		color: '#000000',
		text: 'SCAN ME',
		textColor: '#000000',
		textPosition: 'bottom'
	}
};

export const qrConfig = writable<QRConfig>({ ...defaultConfig });

export function resetConfig() {
	qrConfig.set({ ...defaultConfig });
}

export function applyStyle(style: StylePreset) {
	qrConfig.update((config) => ({
		...config,
		dotType: style.dotType,
		cornerSquareType: style.cornerSquareType,
		cornerDotType: style.cornerDotType,
		dotsGradient: {
			...config.dotsGradient,
			type: style.gradientType,
			rotation: style.gradientRotation
		}
	}));
}

export function applyPalette(palette: ColorPalette) {
	qrConfig.update((config) => {
		const newConfig = {
			...config,
			dotsColor: palette.primary,
			cornerSquareColor: palette.accent,
			cornerDotColor: palette.secondary,
			backgroundColor: palette.background
		};

		// Update gradient colors if gradient is enabled
		if (config.dotsGradient.type !== 'none') {
			newConfig.dotsGradient = {
				...config.dotsGradient,
				colorStops: [
					{ offset: 0, color: palette.primary },
					{ offset: 1, color: palette.secondary }
				]
			};
		}

		return newConfig;
	});
}
