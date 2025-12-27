<script lang="ts">
	import { browser } from '$app/environment';
	import QRPreview from '$lib/components/QRPreview.svelte';
	import CustomizationPanel from '$lib/components/CustomizationPanel.svelte';
	import ExportButtons from '$lib/components/ExportButtons.svelte';
	import BatchGenerator from '$lib/components/BatchGenerator.svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import * as Tabs from '$lib/components/ui/tabs';

	let qrPreview: QRPreview;
	let darkMode = $state(false);

	function toggleDarkMode() {
		darkMode = !darkMode;
		if (browser) {
			document.documentElement.classList.toggle('dark', darkMode);
			localStorage.setItem('darkMode', darkMode.toString());
		}
	}

	if (browser) {
		darkMode = localStorage.getItem('darkMode') === 'true';
		document.documentElement.classList.toggle('dark', darkMode);
	}

	function getQRCode() {
		return qrPreview?.getQRCode() ?? null;
	}
</script>

<div class="min-h-screen bg-background">
	<!-- Header -->
	<header class="border-b">
		<div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
			<h1 class="text-2xl font-bold">QR Code Generator</h1>
			<Button variant="ghost" size="icon" onclick={toggleDarkMode} aria-label="Toggle dark mode">
				{#if darkMode}
					<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
						/>
					</svg>
				{:else}
					<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
						/>
					</svg>
				{/if}
			</Button>
		</div>
	</header>

	<!-- Main Content -->
	<main class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
		<Tabs.Root value="single" class="w-full">
			<Tabs.List class="mb-6">
				<Tabs.Trigger value="single">Single QR Code</Tabs.Trigger>
				<Tabs.Trigger value="batch">Batch Generator</Tabs.Trigger>
			</Tabs.List>

			<Tabs.Content value="single">
				<div class="grid gap-6 lg:grid-cols-2">
					<!-- Left Column: Preview and Export -->
					<div class="space-y-6">
						<Card.Root>
							<Card.Header>
								<Card.Title>Preview</Card.Title>
							</Card.Header>
							<Card.Content class="flex items-center justify-center">
								{#if browser}
									<QRPreview bind:this={qrPreview} />
								{:else}
									<div class="flex h-[300px] items-center justify-center">
										<p class="text-muted-foreground">Loading QR Preview...</p>
									</div>
								{/if}
							</Card.Content>
							<Card.Footer>
								{#if browser}
									<ExportButtons {getQRCode} />
								{/if}
							</Card.Footer>
						</Card.Root>
					</div>

					<!-- Right Column: Customization -->
					<div>
						<CustomizationPanel />
					</div>
				</div>
			</Tabs.Content>

			<Tabs.Content value="batch">
				{#if browser}
					<BatchGenerator />
				{:else}
					<div class="flex h-[300px] items-center justify-center rounded-lg border">
						<p class="text-muted-foreground">Loading Batch Generator...</p>
					</div>
				{/if}
			</Tabs.Content>
		</Tabs.Root>
	</main>

	<!-- Footer -->
	<footer class="border-t py-4">
		<div class="mx-auto max-w-7xl px-4 text-center text-sm text-muted-foreground sm:px-6 lg:px-8">
			QR Code Generator - Built with SvelteKit & shadcn-svelte
		</div>
	</footer>
</div>
