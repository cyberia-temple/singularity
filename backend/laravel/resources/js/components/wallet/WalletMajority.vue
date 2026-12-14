<script setup lang="ts">
import { ref, watch } from 'vue';
import type { MultiWallet } from '@/composables/useMultiWallet';
import { useLocale } from '@/composables/useLocale';
import { walletMessages } from '@/lib/walletMessages';
import type { Request } from '@/lib/wallet/majority';
const props = defineProps<{ wallet: MultiWallet }>();
const { locale } = useLocale(walletMessages);
const t = (en: string, ru: string) => (locale.value === 'ru' ? ru : en);
const safe = ref(''),
    owners = ref(''),
    to = ref(''),
    amount = ref(''),
    status = ref(''),
    expected = ref(''),
    busy = ref(false);
watch(
    [safe, owners, to, amount, props.wallet.activeAccountId],
    () => {
        expected.value = '';
        status.value = '';
    },
    { flush: 'sync' },
);
async function run(action: Request['action']) {
    if (busy.value) return;
    if (
        action !== 'check' &&
        !window.confirm(
            action === 'create'
                ? t(
                      'Create majority Safe · up to 3 paid transactions',
                      'Создать Safe · до 3 платных транзакций',
                  ) +
                      '\n' +
                      owners.value
                : action +
                      ' ' +
                      amount.value +
                      ' CYBER\n' +
                      safe.value +
                      ' → ' +
                      to.value +
                      '\n' +
                      expected.value,
        )
    )
        return;
    busy.value = true;
    try {
        const result = await props.wallet.majority({
            action,
            safe: safe.value,
            to: to.value,
            amount: amount.value,
            owners: owners.value,
            expected: expected.value,
        });
        safe.value = result.address;
        status.value = result.status;
        expected.value = result.id;
    } catch (e) {
        status.value = String(e);
        expected.value = '';
    } finally {
        busy.value = false;
    }
}
</script>
<template>
    <details class="cw-card" data-replay-block>
        <summary>Cyberia · Safe Multisig &gt; 50%</summary>
        <fieldset
            :disabled="busy"
            style="
                border: none;
                min-width: 0;
                padding: 0;
                display: grid;
                gap: 10px;
            "
        >
            <p>
                {{
                    t(
                        'Create with one address per line including yours. Save the resulting Safe address.',
                        'Для создания укажите по адресу в строке, включая свой. Сохраните полученный адрес Safe.',
                    )
                }}
            </p>
            <textarea
                v-model.trim="owners"
                class="cw-input"
                placeholder="0x…"
            ></textarea>
            <button class="cw-btn cw-btn-secondary" @click="run('create')">
                {{ t('Create Safe', 'Создать Safe') }}
            </button>
            <p>
                {{
                    t(
                        'Each owner checks the same transfer hash and approves on chain. After a majority, one executes.',
                        'Каждый владелец сверяет хеш перевода и подтверждает его в сети. После набора большинства один из владельцев исполняет перевод.',
                    )
                }}
            </p>
            <input
                v-model.trim="safe"
                class="cw-input"
                placeholder="Safe 0x…"
            />
            <input
                v-model.trim="to"
                class="cw-input"
                :placeholder="t('Recipient', 'Получатель')"
            />
            <input v-model.trim="amount" class="cw-input" placeholder="CYBER" />
            <button class="cw-btn cw-btn-secondary" @click="run('check')">
                {{ t('Check approvals', 'Проверить подписи') }}
            </button>
            <p style="overflow-wrap: anywhere" role="status">
                {{ busy ? '…' : status }}
            </p>
            <template v-if="expected">
                <button class="cw-btn cw-btn-secondary" @click="run('approve')">
                    {{ t('Approve', 'Подписать') }}
                </button>
                <button class="cw-btn cw-btn-secondary" @click="run('execute')">
                    {{ t('Execute', 'Исполнить') }}
                </button>
            </template>
        </fieldset>
    </details>
</template>
