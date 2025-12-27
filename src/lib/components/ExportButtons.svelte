<script lang="ts">
	import type QRCodeStyling from 'qr-code-styling';
	import { Button } from '$lib/components/ui/button';

	interface Props {
		getQRCode: () => QRCodeStyling | null;
	}

	let { getQRCode }: Props = $props();

	async function downloadAs(format: 'png' | 'jpeg' | 'svg') {
		const qrCode = getQRCode();
		if (!qrCode) return;

		const filename = `qrcode-${Date.now()}`;
		await qrCode.download({ name: filename, extension: format });
	}
</script>

<div class="flex w-full gap-2">
	<Button class="flex-1" onclick={() => downloadAs('png')}>
		PNG
	</Button>
	<Button variant="secondary" class="flex-1" onclick={() => downloadAs('svg')}>
		SVG
	</Button>
	<Button variant="outline" class="flex-1" onclick={() => downloadAs('jpeg')}>
		JPEG
	</Button>
</div>
