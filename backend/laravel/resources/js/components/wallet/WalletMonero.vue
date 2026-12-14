<script setup lang="ts">
import QrCode from "./QrCode.vue";
import { ref } from 'vue';
import { useLocale } from '@/composables/useLocale';
import { walletMessages } from '@/lib/walletMessages';
const { locale } = useLocale(walletMessages);
type Payment = { from: string; to: string; amount: string };
const rpc = (
    window as unknown as {
        cyberiaNative?: {
            monero?: (payment?: Payment) => Promise<string | null>;
        };
    }
).cyberiaNative?.monero;
const from = ref(''),
    to = ref(''),
    amount = ref(''),
    status = ref(''),
    busy = ref(false);
async function run() {
    if (!rpc || busy.value) return;
    busy.value = true;
    status.value = '';
    try {
        if (!from.value) from.value = (await rpc()) ?? '';
        else {
            status.value =
                (await rpc({
                    from: from.value,
                    to: to.value.trim(),
                    amount: amount.value,
                })) ?? '';
            if (status.value) amount.value = '';
        }
    } catch (e) {
        status.value = String(e);
    } finally {
        busy.value = false;
    }
}
</script>
<template>
    <div
        v-if="rpc"
        class="cw-card"
        data-replay-block
        style="overflow-wrap: anywhere"
    >
        <p>
            {{
                locale === 'ru'
                    ? 'Отдельный локальный кошелёк Monero · счёт 0. Для отправки получайте XMR на адрес ниже.'
                    : 'Separate local Monero wallet · account 0. Receive at the address below to spend here.'
            }}
        </p>
        <template v-if="from">
            <QrCode :value="from" label="Monero RPC" /><p>{{ from }}</p>
            <input
                v-model="to"
                class="cw-input"
                placeholder="4… / 8…"
                :disabled="busy"
            />
            <input
                v-model="amount"
                class="cw-input"
                placeholder="XMR"
                inputmode="decimal"
                :disabled="busy"
            />
        </template>
        <button class="cw-btn cw-btn-secondary" :disabled="busy" @click="run">
            {{
                from
                    ? locale === 'ru'
                        ? 'Проверить перевод'
                        : 'Review transfer'
                    : 'Connect monero-wallet-rpc'
            }}
        </button>
        <p role="status">{{ status }}</p>
    </div>
</template>
