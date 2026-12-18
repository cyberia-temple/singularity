<script setup lang="ts">
import { usePage } from '@inertiajs/vue3';
import { RefreshCw } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import { useLocale } from '@/composables/useLocale';
import { nativeShell } from '@/lib/native';
import { walletMessages } from '@/lib/walletMessages';

const { locale } = useLocale(walletMessages);
const copy = computed(
    () =>
        ({
            en: {
                reload: 'Reload latest version',
                download: 'Check and download update',
                current: 'You have the latest version.',
                failed: 'Could not check for updates. Try again.',
                opened: 'Download opened in your browser. Run the installer or replace the portable app.',
                changes: 'What’s new',
                previous: 'Added swaps from Robinhood ETH to BTC and LTC.',
                note: 'Check for updates and see your wallet version in Settings.',
                warning:
                    'Reloading closes the current screen. You may need to unlock your wallet again.',
            },
            ru: {
                reload: 'Загрузить свежую версию',
                download: 'Проверить и скачать обновление',
                current: 'У вас последняя версия.',
                failed: 'Не удалось проверить обновления. Попробуйте ещё раз.',
                opened: 'Загрузка открыта в браузере. Запустите установщик или замените переносимую версию.',
                changes: 'Что нового',
                previous: 'Добавили обмен ETH из сети Robinhood на BTC и LTC.',
                note: 'В настройках теперь можно посмотреть версию кошелька и обновить его.',
                warning:
                    'Текущий экран закроется. Возможно, потребуется снова разблокировать кошелёк.',
            },
            zh: {
                reload: '重新加载最新版本',
                download: '检查并下载更新',
                current: '已是最新版本。',
                failed: '无法检查更新，请重试。',
                opened: '已在浏览器中打开下载。请运行安装程序或替换便携版。',
                changes: '更新日志',
                previous: '支持将 Robinhood 网络上的 ETH 兑换为 BTC 和 LTC。',
                note: '现在可以在设置中查看钱包版本并更新钱包。',
                warning: '当前页面将关闭，可能需要重新解锁钱包。',
            },
        })[locale.value],
);
const desktop = nativeShell() === 'desktop';
const page = usePage();
const version =
    window.cyberiaNative?.version ??
    navigator.userAgent.match(/CyberiaMobile\/([\d.]+)/)?.[1];
const build = page.version?.slice(0, 8);
const busy = ref(false);
const result = ref<'current' | 'failed' | 'opened'>();
const next = ref<string | null>(null);

async function update() {
    if (busy.value) {
return;
}

    busy.value = true;
    result.value = undefined;
    next.value = null;

    try {
        const download = window.cyberiaNative?.downloadUpdate;

        if (desktop && download) {
            next.value = await download();
            result.value = next.value ? 'opened' : 'current';
        } else if (desktop && window.cyberiaNative?.openExternal) {
            window.cyberiaNative.openExternal(
                'https://cyberia.church/download',
            );
        } else {
            const url = new URL(window.location.href);
            url.searchParams.set('_refresh', String(Date.now()));
            const response = await fetch(url, {
                method: 'HEAD',
                cache: 'no-store',
                signal: AbortSignal.timeout(10000),
            });

            if (!response.ok) {
throw new Error();
}

            window.location.replace(url.href);

            return;
        }
    } catch {
        result.value = 'failed';
    }

    busy.value = false;
}
</script>

<template>
    <section class="cw-stack" style="gap: 10px; margin-bottom: 24px">
        <span class="cw-label"
            >Cyberia Wallet <template v-if="version">v{{ version }}</template>
            <template v-if="!desktop && build"> · Web {{ build }}</template>
        </span>
        <button
            type="button"
            class="cw-line-row"
            :disabled="busy"
            :aria-busy="busy"
            @click="update"
        >
            <RefreshCw
                :size="18"
                :class="{ 'animate-spin': busy }"
                aria-hidden="true"
            />
            {{ desktop ? copy.download : copy.reload }}
        </button>
        <p v-if="!desktop" class="cw-prose">{{ copy.warning }}</p>
        <p role="status" v-if="result" class="cw-prose">
            {{ next ? 'v' + next + ' · ' : '' }}{{ copy[result] }}
        </p>
        <details class="cw-prose">
            <summary style="cursor: pointer">{{ copy.changes }}</summary>
            <p style="margin-top: 8px">
                <strong>1.5.0</strong> · {{ copy.note }}
            </p>
            <p style="margin-top: 8px">
                <strong>2026-12-14</strong> · {{ copy.previous }}
            </p>
        </details>
    </section>
</template>
