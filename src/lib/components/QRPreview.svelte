<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { qrConfig, type QRConfig } from '$lib/stores/qrConfig';
	import QRCodeStyling from 'qr-code-styling';

	let container: HTMLDivElement;
	let frameContainer: HTMLDivElement;
	let qrCode: QRCodeStyling | null = null;

	function clearContainer(element: HTMLDivElement) {
		while (element.firstChild) {
			element.removeChild(element.firstChild);
		}
	}

	function createQRCode(config: QRConfig): QRCodeStyling {
		const options: any = {
			width: config.width,
			height: config.height,
			margin: config.margin,
			data: config.data || 'https://example.com',
			dotsOptions: {
				color: config.dotsColor,
				type: config.dotType
			},
			backgroundOptions: {
				color: config.backgroundColor
			},
			cornersSquareOptions: {
				color: config.cornerSquareColor,
				type: config.cornerSquareType
			},
			cornersDotOptions: {
				color: config.cornerDotColor,
				type: config.cornerDotType
			},
			qrOptions: {
				errorCorrectionLevel: config.errorCorrectionLevel
			},
			imageOptions: {
				hideBackgroundDots: true,
				crossOrigin: 'anonymous',
				margin: 5,
				imageSize: config.logoSize
			}
		};

		// Add gradient if enabled
		if (config.dotsGradient.type !== 'none' && config.dotsGradient.colorStops.length >= 2) {
			options.dotsOptions.gradient = {
				type: config.dotsGradient.type,
				rotation: (config.dotsGradient.rotation * Math.PI) / 180,
				colorStops: config.dotsGradient.colorStops
			};
		}

		if (config.logo) {
			options.image = config.logo;
		}

		return new QRCodeStyling(options);
	}

	function handleConfigChange(config: QRConfig) {
		if (!container) return;

		// Recreate QR code on every change
		clearContainer(container);
		qrCode = createQRCode(config);
		qrCode.append(container);
	}

	onMount(() => {
		const unsubscribe = qrConfig.subscribe((config) => {
			handleConfigChange(config);
		});

		return () => {
			unsubscribe();
		};
	});

	onDestroy(() => {
		qrCode = null;
	});

	export function getQRCode(): QRCodeStyling | null {
		return qrCode;
	}

	function getFrameClasses(style: string): string {
		switch (style) {
			case 'rounded':
				return 'rounded-2xl';
			case 'banner':
				return 'rounded-none';
			case 'badge':
				return 'rounded-full';
			default:
				return 'rounded-lg';
		}
	}
</script>

<div bind:this={frameContainer} class="relative inline-block">
	{#if $qrConfig.frame.enabled}
		<!-- Frame with text -->
		<div
			class="flex flex-col items-center p-4 {getFrameClasses($qrConfig.frame.style)}"
			style="background-color: {$qrConfig.frame.color};"
		>
			{#if $qrConfig.frame.textPosition === 'top' && $qrConfig.frame.text}
				<div
					class="mb-2 text-center font-bold text-sm tracking-wider"
					style="color: {$qrConfig.frame.textColor};"
				>
					{$qrConfig.frame.text}
				</div>
			{/if}

			<div class="rounded-lg bg-white p-2">
				<div bind:this={container} class="qr-container"></div>
			</div>

			{#if $qrConfig.frame.textPosition === 'bottom' && $qrConfig.frame.text}
				<div
					class="mt-2 text-center font-bold text-sm tracking-wider"
					style="color: {$qrConfig.frame.textColor};"
				>
					{$qrConfig.frame.text}
				</div>
			{/if}
		</div>
	{:else}
		<!-- No frame -->
		<div class="rounded-lg bg-white p-4">
			<div bind:this={container} class="qr-container"></div>
		</div>
	{/if}
</div>

<style>
	.qr-container :global(canvas) {
		max-width: 100%;
		height: auto;
	}
</style>
