<script lang="ts">
	import { qrConfig } from '$lib/stores/qrConfig';
	import QRCodeStyling from 'qr-code-styling';
	import JSZip from 'jszip';
	import pkg from 'file-saver';
	const { saveAs } = pkg;
	import { Button } from '$lib/components/ui/button';
	import { Label } from '$lib/components/ui/label';
	import { Textarea } from '$lib/components/ui/textarea';
	import * as Card from '$lib/components/ui/card';

	let textInput = $state('');
	let items = $state<string[]>([]);
	let qrCodes = $state<{ data: string; element: HTMLDivElement | null; qr: QRCodeStyling | null }[]>([]);
	let isGenerating = $state(false);
	let isDownloading = $state(false);

	function parseInput() {
		items = textInput
			.split('\n')
			.map((line) => line.trim())
			.filter((line) => line.length > 0);
		generateQRCodes();
	}

	function handleFileUpload(event: Event) {
		const input = event.target as HTMLInputElement;
		const file = input.files?.[0];
		if (!file) return;

		const reader = new FileReader();
		reader.onload = (e) => {
			const content = e.target?.result as string;
			if (file.name.endsWith('.csv')) {
				items = content
					.split('\n')
					.map((line) => {
						const cols = line.split(',');
						return cols[0]?.trim().replace(/^["']|["']$/g, '') || '';
					})
					.filter((line) => line.length > 0);
			} else {
				items = content
					.split('\n')
					.map((line) => line.trim())
					.filter((line) => line.length > 0);
			}
			textInput = items.join('\n');
			generateQRCodes();
		};
		reader.readAsText(file);
	}

	function clearContainer(element: HTMLDivElement) {
		while (element.firstChild) {
			element.removeChild(element.firstChild);
		}
	}

	function generateQRCodes() {
		isGenerating = true;
		qrCodes = items.map((data) => ({
			data,
			element: null,
			qr: null
		}));

		setTimeout(() => {
			qrCodes.forEach((item) => {
				if (item.element) {
					clearContainer(item.element);
					const qr = new QRCodeStyling({
						width: 200,
						height: 200,
						margin: $qrConfig.margin,
						data: item.data,
						dotsOptions: {
							color: $qrConfig.dotsColor,
							type: $qrConfig.dotType
						},
						backgroundOptions: {
							color: $qrConfig.backgroundColor
						},
						cornersSquareOptions: {
							color: $qrConfig.cornerSquareColor,
							type: $qrConfig.cornerSquareType
						},
						cornersDotOptions: {
							color: $qrConfig.cornerDotColor,
							type: $qrConfig.cornerDotType
						},
						qrOptions: {
							errorCorrectionLevel: $qrConfig.errorCorrectionLevel
						},
						imageOptions: {
							hideBackgroundDots: true,
							crossOrigin: 'anonymous',
							margin: 5
						}
					});
					qr.append(item.element);
					item.qr = qr;
				}
			});
			isGenerating = false;
		}, 100);
	}

	async function downloadAll() {
		if (qrCodes.length === 0) return;

		isDownloading = true;
		const zip = new JSZip();

		for (let i = 0; i < qrCodes.length; i++) {
			const item = qrCodes[i];
			if (item.qr) {
				const blob = await item.qr.getRawData('png');
				if (blob) {
					const safeName = item.data.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 50);
					zip.file(`qr_${i + 1}_${safeName}.png`, blob);
				}
			}
		}

		const content = await zip.generateAsync({ type: 'blob' });
		saveAs(content, `qr-codes-batch-${Date.now()}.zip`);
		isDownloading = false;
	}

	function clearAll() {
		textInput = '';
		items = [];
		qrCodes = [];
	}
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Batch Generator</Card.Title>
		<Card.Description>Generate multiple QR codes at once</Card.Description>
	</Card.Header>
	<Card.Content class="space-y-4">
		<div class="space-y-2">
			<Label>Enter URLs/Text (one per line)</Label>
			<Textarea
				bind:value={textInput}
				oninput={parseInput}
				placeholder="https://example.com&#10;https://google.com&#10;Hello World"
				rows={5}
			/>
		</div>

		<div class="flex gap-2">
			<Button variant="outline" class="flex-1 relative">
				Upload CSV/TXT
				<input
					type="file"
					accept=".csv,.txt"
					onchange={handleFileUpload}
					class="absolute inset-0 cursor-pointer opacity-0"
				/>
			</Button>
			<Button variant="outline" onclick={clearAll}>
				Clear
			</Button>
		</div>

		{#if items.length > 0}
			<div class="flex items-center justify-between">
				<p class="text-sm text-muted-foreground">
					{items.length} QR code{items.length !== 1 ? 's' : ''} to generate
				</p>
				<Button onclick={downloadAll} disabled={isDownloading || isGenerating}>
					{isDownloading ? 'Zipping...' : 'Download All (ZIP)'}
				</Button>
			</div>

			<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
				{#each qrCodes as item, i}
					<Card.Root class="p-2">
						<div bind:this={item.element} class="aspect-square"></div>
						<p class="mt-1 truncate text-center text-xs text-muted-foreground" title={item.data}>
							{item.data}
						</p>
					</Card.Root>
				{/each}
			</div>
		{/if}
	</Card.Content>
</Card.Root>
