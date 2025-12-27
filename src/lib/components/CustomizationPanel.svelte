<script lang="ts">
	import {
		qrConfig,
		resetConfig,
		applyStyle,
		applyPalette,
		stylePresets,
		paletteCategories,
		type DotType,
		type CornerSquareType,
		type CornerDotType,
		type ErrorCorrectionLevel,
		type GradientType
	} from '$lib/stores/qrConfig';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { Slider } from '$lib/components/ui/slider';
	import * as Card from '$lib/components/ui/card';
	import * as Tabs from '$lib/components/ui/tabs';

	const dotTypes: DotType[] = ['square', 'dots', 'rounded', 'extra-rounded', 'classy', 'classy-rounded'];
	const cornerSquareTypes: CornerSquareType[] = ['square', 'dot', 'extra-rounded'];
	const cornerDotTypes: CornerDotType[] = ['square', 'dot'];
	const errorLevels: ErrorCorrectionLevel[] = ['L', 'M', 'Q', 'H'];
	const gradientTypes: GradientType[] = ['none', 'linear', 'radial'];
	const frameStyles = ['simple', 'rounded', 'banner', 'badge'] as const;

	let selectedCategory = $state(paletteCategories[0]?.name || 'Neutral');

	function handleLogoUpload(event: Event) {
		const input = event.target as HTMLInputElement;
		const file = input.files?.[0];
		if (file) {
			const reader = new FileReader();
			reader.onload = (e) => {
				qrConfig.update((c) => ({ ...c, logo: e.target?.result as string }));
			};
			reader.readAsDataURL(file);
		}
	}

	function removeLogo() {
		qrConfig.update((c) => ({ ...c, logo: null }));
	}

	function handleWidthChange(value: number[]) {
		qrConfig.update((c) => ({ ...c, width: value[0], height: value[0] }));
	}

	function handleMarginChange(value: number[]) {
		qrConfig.update((c) => ({ ...c, margin: value[0] }));
	}

	function handleLogoSizeChange(value: number[]) {
		qrConfig.update((c) => ({ ...c, logoSize: value[0] }));
	}

	function handleGradientRotationChange(value: number[]) {
		qrConfig.update((c) => ({
			...c,
			dotsGradient: { ...c.dotsGradient, rotation: value[0] }
		}));
	}

	function setGradientType(type: GradientType) {
		qrConfig.update((c) => {
			if (type === 'none') {
				return {
					...c,
					dotsGradient: { type: 'none', rotation: 0, colorStops: [] }
				};
			}
			return {
				...c,
				dotsGradient: {
					type,
					rotation: c.dotsGradient.rotation || 0,
					colorStops:
						c.dotsGradient.colorStops.length > 0
							? c.dotsGradient.colorStops
							: [
									{ offset: 0, color: c.dotsColor },
									{ offset: 1, color: '#888888' }
								]
				}
			};
		});
	}

	function updateGradientColor(index: number, color: string) {
		qrConfig.update((c) => {
			const colorStops = [...c.dotsGradient.colorStops];
			colorStops[index] = { ...colorStops[index], color };
			return {
				...c,
				dotsGradient: { ...c.dotsGradient, colorStops }
			};
		});
	}

	function addGradientStop() {
		qrConfig.update((c) => {
			if (c.dotsGradient.colorStops.length >= 4) return c;
			const colorStops = [...c.dotsGradient.colorStops];
			const lastOffset = colorStops[colorStops.length - 1]?.offset || 0;
			colorStops.push({ offset: Math.min(lastOffset + 0.25, 1), color: '#666666' });
			return {
				...c,
				dotsGradient: { ...c.dotsGradient, colorStops }
			};
		});
	}

	function removeGradientStop(index: number) {
		qrConfig.update((c) => {
			if (c.dotsGradient.colorStops.length <= 2) return c;
			const colorStops = c.dotsGradient.colorStops.filter((_, i) => i !== index);
			return {
				...c,
				dotsGradient: { ...c.dotsGradient, colorStops }
			};
		});
	}

	function toggleFrame() {
		qrConfig.update((c) => ({
			...c,
			frame: { ...c.frame, enabled: !c.frame.enabled }
		}));
	}

	function getCurrentPalettes() {
		return paletteCategories.find((cat) => cat.name === selectedCategory)?.palettes || [];
	}
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Customization</Card.Title>
		<Card.Description>Customize your QR code appearance</Card.Description>
	</Card.Header>
	<Card.Content>
		<Tabs.Root value="style" class="w-full">
			<Tabs.List class="mb-4 grid w-full grid-cols-4">
				<Tabs.Trigger value="style">Style</Tabs.Trigger>
				<Tabs.Trigger value="palette">Palette</Tabs.Trigger>
				<Tabs.Trigger value="advanced">Advanced</Tabs.Trigger>
				<Tabs.Trigger value="extras">Extras</Tabs.Trigger>
			</Tabs.List>

			<!-- STYLE TAB -->
			<Tabs.Content value="style" class="space-y-4">
				<div class="space-y-2">
					<Label for="data">Content (URL or Text)</Label>
					<Input
						type="text"
						id="data"
						bind:value={$qrConfig.data}
						placeholder="https://example.com"
					/>
				</div>

				<div class="space-y-2">
					<Label>Style Presets</Label>
					<div class="grid grid-cols-3 gap-2">
						{#each stylePresets as preset}
							<Button
								variant="outline"
								size="sm"
								class="flex flex-col gap-1 h-auto py-2"
								onclick={() => applyStyle(preset)}
							>
								<div class="flex items-center gap-1">
									<div class="h-3 w-3 rounded-sm bg-current opacity-80"></div>
									<div class="h-3 w-3 rounded-full bg-current opacity-60"></div>
								</div>
								<span class="text-xs">{preset.name}</span>
							</Button>
						{/each}
					</div>
				</div>

				<!-- Size Controls -->
				<div class="grid grid-cols-2 gap-4">
					<div class="space-y-2">
						<Label>Size: {$qrConfig.width}px</Label>
						<Slider
							value={[$qrConfig.width]}
							min={100}
							max={500}
							step={10}
							onValueChange={handleWidthChange}
						/>
					</div>
					<div class="space-y-2">
						<Label>Margin: {$qrConfig.margin}px</Label>
						<Slider
							value={[$qrConfig.margin]}
							min={0}
							max={50}
							step={1}
							onValueChange={handleMarginChange}
						/>
					</div>
				</div>
			</Tabs.Content>

			<!-- PALETTE TAB -->
			<Tabs.Content value="palette" class="space-y-4">
				<!-- Category Selection -->
				<div class="space-y-2">
					<Label>Color Category</Label>
					<div class="flex flex-wrap gap-1">
						{#each paletteCategories as category}
							<Button
								variant={selectedCategory === category.name ? 'default' : 'outline'}
								size="sm"
								onclick={() => (selectedCategory = category.name)}
							>
								{category.name}
							</Button>
						{/each}
					</div>
				</div>

				<!-- Palettes in Selected Category -->
				<div class="space-y-2">
					<Label>Color Palettes</Label>
					<div class="grid grid-cols-2 gap-2">
						{#each getCurrentPalettes() as palette}
							<Button
								variant="outline"
								size="sm"
								class="flex flex-col gap-1 h-auto py-2"
								onclick={() => applyPalette(palette)}
							>
								<div class="flex gap-0.5">
									<div
										class="h-4 w-4 rounded-l border"
										style="background-color: {palette.primary};"
									></div>
									<div
										class="h-4 w-4 border"
										style="background-color: {palette.secondary};"
									></div>
									<div
										class="h-4 w-4 border"
										style="background-color: {palette.accent};"
									></div>
									<div
										class="h-4 w-4 rounded-r border"
										style="background-color: {palette.background};"
									></div>
								</div>
								<span class="text-xs">{palette.name}</span>
							</Button>
						{/each}
					</div>
				</div>

				<!-- Gradient Type -->
				<div class="space-y-2">
					<Label>Dots Gradient</Label>
					<div class="flex gap-2">
						{#each gradientTypes as type}
							<Button
								variant={$qrConfig.dotsGradient.type === type ? 'default' : 'outline'}
								size="sm"
								class="flex-1"
								onclick={() => setGradientType(type)}
							>
								{type === 'none' ? 'Solid' : type.charAt(0).toUpperCase() + type.slice(1)}
							</Button>
						{/each}
					</div>
				</div>

				{#if $qrConfig.dotsGradient.type !== 'none'}
					<!-- Gradient Colors -->
					<div class="space-y-2">
						<div class="flex items-center justify-between">
							<Label>Gradient Colors</Label>
							{#if $qrConfig.dotsGradient.colorStops.length < 4}
								<Button variant="ghost" size="sm" onclick={addGradientStop}>
									+ Add Stop
								</Button>
							{/if}
						</div>
						{#each $qrConfig.dotsGradient.colorStops as stop, i}
							<div class="flex gap-2 items-center">
								<input
									type="color"
									value={stop.color}
									onchange={(e) => updateGradientColor(i, (e.target as HTMLInputElement).value)}
									class="h-10 w-14 cursor-pointer rounded-md border border-input"
								/>
								<Input
									value={stop.color}
									onchange={(e) => updateGradientColor(i, (e.target as HTMLInputElement).value)}
									class="flex-1"
								/>
								{#if $qrConfig.dotsGradient.colorStops.length > 2}
									<Button variant="ghost" size="sm" onclick={() => removeGradientStop(i)}>
										x
									</Button>
								{/if}
							</div>
						{/each}
					</div>

					{#if $qrConfig.dotsGradient.type === 'linear'}
						<div class="space-y-2">
							<Label>Rotation: {$qrConfig.dotsGradient.rotation}</Label>
							<Slider
								value={[$qrConfig.dotsGradient.rotation]}
								min={0}
								max={360}
								step={15}
								onValueChange={handleGradientRotationChange}
							/>
						</div>
					{/if}
				{/if}
			</Tabs.Content>

			<!-- ADVANCED TAB -->
			<Tabs.Content value="advanced" class="space-y-4">
				<!-- Custom Colors -->
				<div class="space-y-3">
					<Label class="text-sm font-medium">Custom Colors</Label>

					<div class="space-y-2">
						<Label for="dotsColor" class="text-xs text-muted-foreground">Dots Color</Label>
						<div class="flex gap-2">
							<input
								type="color"
								id="dotsColor"
								bind:value={$qrConfig.dotsColor}
								class="h-10 w-14 cursor-pointer rounded-md border border-input"
							/>
							<Input bind:value={$qrConfig.dotsColor} class="flex-1" />
						</div>
					</div>

					<div class="space-y-2">
						<Label for="bgColor" class="text-xs text-muted-foreground">Background</Label>
						<div class="flex gap-2">
							<input
								type="color"
								id="bgColor"
								bind:value={$qrConfig.backgroundColor}
								class="h-10 w-14 cursor-pointer rounded-md border border-input"
							/>
							<Input bind:value={$qrConfig.backgroundColor} class="flex-1" />
						</div>
					</div>

					<div class="grid grid-cols-2 gap-4">
						<div class="space-y-2">
							<Label for="cornerSquareColor" class="text-xs text-muted-foreground">Corner Square</Label>
							<div class="flex gap-2">
								<input
									type="color"
									id="cornerSquareColor"
									bind:value={$qrConfig.cornerSquareColor}
									class="h-10 w-14 cursor-pointer rounded-md border border-input"
								/>
								<Input bind:value={$qrConfig.cornerSquareColor} class="flex-1" />
							</div>
						</div>
						<div class="space-y-2">
							<Label for="cornerDotColor" class="text-xs text-muted-foreground">Corner Dot</Label>
							<div class="flex gap-2">
								<input
									type="color"
									id="cornerDotColor"
									bind:value={$qrConfig.cornerDotColor}
									class="h-10 w-14 cursor-pointer rounded-md border border-input"
								/>
								<Input bind:value={$qrConfig.cornerDotColor} class="flex-1" />
							</div>
						</div>
					</div>
				</div>

				<!-- Dot Style -->
				<div class="space-y-2">
					<Label>Dot Style</Label>
					<div class="grid grid-cols-3 gap-2">
						{#each dotTypes as type}
							<Button
								variant={$qrConfig.dotType === type ? 'default' : 'outline'}
								size="sm"
								onclick={() => qrConfig.update((c) => ({ ...c, dotType: type }))}
							>
								{type}
							</Button>
						{/each}
					</div>
				</div>

				<!-- Corner Styles -->
				<div class="grid grid-cols-2 gap-4">
					<div class="space-y-2">
						<Label>Corner Square Style</Label>
						<div class="flex flex-wrap gap-2">
							{#each cornerSquareTypes as type}
								<Button
									variant={$qrConfig.cornerSquareType === type ? 'default' : 'outline'}
									size="sm"
									onclick={() => qrConfig.update((c) => ({ ...c, cornerSquareType: type }))}
								>
									{type}
								</Button>
							{/each}
						</div>
					</div>
					<div class="space-y-2">
						<Label>Corner Dot Style</Label>
						<div class="flex flex-wrap gap-2">
							{#each cornerDotTypes as type}
								<Button
									variant={$qrConfig.cornerDotType === type ? 'default' : 'outline'}
									size="sm"
									onclick={() => qrConfig.update((c) => ({ ...c, cornerDotType: type }))}
								>
									{type}
								</Button>
							{/each}
						</div>
					</div>
				</div>

				<!-- Error Correction Level -->
				<div class="space-y-2">
					<Label>Error Correction Level</Label>
					<div class="flex gap-2">
						{#each errorLevels as level}
							<Button
								variant={$qrConfig.errorCorrectionLevel === level ? 'default' : 'outline'}
								size="sm"
								class="flex-1"
								onclick={() => qrConfig.update((c) => ({ ...c, errorCorrectionLevel: level }))}
							>
								{level}
							</Button>
						{/each}
					</div>
					<p class="text-xs text-muted-foreground">L=7%, M=15%, Q=25%, H=30% recovery</p>
				</div>
			</Tabs.Content>

			<!-- EXTRAS TAB -->
			<Tabs.Content value="extras" class="space-y-4">
				<!-- Logo Upload -->
				<div class="space-y-2">
					<Label>Logo</Label>
					{#if $qrConfig.logo}
						<div class="flex items-center gap-4">
							<img src={$qrConfig.logo} alt="Logo preview" class="h-12 w-12 rounded object-contain" />
							<Button variant="destructive" size="sm" onclick={removeLogo}>
								Remove
							</Button>
						</div>
						<div class="space-y-2">
							<Label class="text-sm text-muted-foreground">
								Logo Size: {Math.round($qrConfig.logoSize * 100)}%
							</Label>
							<Slider
								value={[$qrConfig.logoSize]}
								min={0.1}
								max={0.5}
								step={0.05}
								onValueChange={handleLogoSizeChange}
							/>
						</div>
					{:else}
						<input
							type="file"
							accept="image/*"
							onchange={handleLogoUpload}
							class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
						/>
					{/if}
				</div>

				<!-- Frame Options -->
				<div class="space-y-3">
					<div class="flex items-center justify-between">
						<Label>Frame / Border</Label>
						<Button
							variant={$qrConfig.frame.enabled ? 'default' : 'outline'}
							size="sm"
							onclick={toggleFrame}
						>
							{$qrConfig.frame.enabled ? 'Enabled' : 'Disabled'}
						</Button>
					</div>

					{#if $qrConfig.frame.enabled}
						<div class="space-y-3 pl-2 border-l-2 border-muted">
							<div class="space-y-2">
								<Label>Frame Style</Label>
								<div class="grid grid-cols-2 gap-2">
									{#each frameStyles as style}
										<Button
											variant={$qrConfig.frame.style === style ? 'default' : 'outline'}
											size="sm"
											onclick={() => qrConfig.update((c) => ({ ...c, frame: { ...c.frame, style } }))}
										>
											{style.charAt(0).toUpperCase() + style.slice(1)}
										</Button>
									{/each}
								</div>
							</div>

							<div class="space-y-2">
								<Label>Frame Text</Label>
								<Input
									bind:value={$qrConfig.frame.text}
									placeholder="SCAN ME"
								/>
							</div>

							<div class="space-y-2">
								<Label>Text Position</Label>
								<div class="flex gap-2">
									<Button
										variant={$qrConfig.frame.textPosition === 'top' ? 'default' : 'outline'}
										size="sm"
										class="flex-1"
										onclick={() => qrConfig.update((c) => ({ ...c, frame: { ...c.frame, textPosition: 'top' } }))}
									>
										Top
									</Button>
									<Button
										variant={$qrConfig.frame.textPosition === 'bottom' ? 'default' : 'outline'}
										size="sm"
										class="flex-1"
										onclick={() => qrConfig.update((c) => ({ ...c, frame: { ...c.frame, textPosition: 'bottom' } }))}
									>
										Bottom
									</Button>
								</div>
							</div>

							<div class="grid grid-cols-2 gap-4">
								<div class="space-y-2">
									<Label>Frame Color</Label>
									<div class="flex gap-2">
										<input
											type="color"
											bind:value={$qrConfig.frame.color}
											class="h-10 w-14 cursor-pointer rounded-md border border-input"
										/>
									</div>
								</div>
								<div class="space-y-2">
									<Label>Text Color</Label>
									<div class="flex gap-2">
										<input
											type="color"
											bind:value={$qrConfig.frame.textColor}
											class="h-10 w-14 cursor-pointer rounded-md border border-input"
										/>
									</div>
								</div>
							</div>
						</div>
					{/if}
				</div>
			</Tabs.Content>
		</Tabs.Root>
	</Card.Content>
	<Card.Footer>
		<Button variant="outline" class="w-full" onclick={resetConfig}>
			Reset to Defaults
		</Button>
	</Card.Footer>
</Card.Root>
