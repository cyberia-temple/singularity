<script setup lang="ts">
import { Head, router, usePage } from '@inertiajs/vue3';
import { useMediaQuery } from '@vueuse/core';
import {
    Bot,
    ExternalLink,
    Images,
    Landmark,
    Lock,
    MessageCircle,
    MoreHorizontal,
    Newspaper,
    Settings,
    WalletCards,
} from 'lucide-vue-next';
import type { Component } from 'vue';
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import NetworkMark from '@/components/wallet/NetworkMark.vue';
import QrScanner from '@/components/wallet/QrScanner.vue';
import WalletAccounts from '@/components/wallet/WalletAccounts.vue';
import WalletAddNetwork from '@/components/wallet/WalletAddNetwork.vue';
import WalletAnalytics from '@/components/wallet/WalletAnalytics.vue';
import WalletArena from '@/components/wallet/WalletArena.vue';
import WalletBridge from '@/components/wallet/WalletBridge.vue';
import WalletBrowse from '@/components/wallet/WalletBrowse.vue';
import WalletBuy from '@/components/wallet/WalletBuy.vue';
import WalletChainControl from '@/components/wallet/WalletChainControl.vue';
import WalletChart from '@/components/wallet/WalletChart.vue';
import WalletChat from '@/components/wallet/WalletChat.vue';
import WalletChatToast from '@/components/wallet/WalletChatToast.vue';
import type { ChatToast } from '@/components/wallet/WalletChatToast.vue';
import WalletContextBar from '@/components/wallet/WalletContextBar.vue';
import WalletCrossSwap from '@/components/wallet/WalletCrossSwap.vue';
import WalletDaily from '@/components/wallet/WalletDaily.vue';
import WalletDao from '@/components/wallet/WalletDao.vue';
import WalletDeveloper from '@/components/wallet/WalletDeveloper.vue';
import WalletDoctrine from '@/components/wallet/WalletDoctrine.vue';
import WalletDomains from '@/components/wallet/WalletDomains.vue';
import WalletEarn from '@/components/wallet/WalletEarn.vue';
import WalletExperiments from '@/components/wallet/WalletExperiments.vue';
import WalletExperimentsLayer from '@/components/wallet/WalletExperimentsLayer.vue';
import WalletFeed from '@/components/wallet/WalletFeed.vue';
import WalletGallery from '@/components/wallet/WalletGallery.vue';
import WalletGasStation from '@/components/wallet/WalletGasStation.vue';
import WalletImportAccount from '@/components/wallet/WalletImportAccount.vue';
import WalletInvite from '@/components/wallet/WalletInvite.vue';
import WalletIpfs from '@/components/wallet/WalletIpfs.vue';
import WalletLain from '@/components/wallet/WalletLain.vue';
import WalletLaunchpad from '@/components/wallet/WalletLaunchpad.vue';
import WalletLiquidity from '@/components/wallet/WalletLiquidity.vue';
import WalletLocked from '@/components/wallet/WalletLocked.vue';
import WalletMarkets from '@/components/wallet/WalletMarkets.vue';
import WalletMore from '@/components/wallet/WalletMore.vue';
import WalletNetworkDetail from '@/components/wallet/WalletNetworkDetail.vue';
import WalletNetworks from '@/components/wallet/WalletNetworks.vue';
import WalletNft from '@/components/wallet/WalletNft.vue';
import WalletNftMint from '@/components/wallet/WalletNftMint.vue';
import WalletOnboarding from '@/components/wallet/WalletOnboarding.vue';
import WalletOtc from '@/components/wallet/WalletOtc.vue';
import type { WalletPlace } from '@/components/wallet/WalletPlaces.vue';
import WalletPlayer from '@/components/wallet/WalletPlayer.vue';
import WalletPortfolio from '@/components/wallet/WalletPortfolio.vue';
import WalletPreferences from '@/components/wallet/WalletPreferences.vue';
import WalletProfile from '@/components/wallet/WalletProfile.vue';
import WalletProxy from '@/components/wallet/WalletProxy.vue';
import WalletReceive from '@/components/wallet/WalletReceive.vue';
import WalletSecurity from '@/components/wallet/WalletSecurity.vue';
import WalletSend from '@/components/wallet/WalletSend.vue';
import WalletShop from '@/components/wallet/WalletShop.vue';
import WalletSideShift from '@/components/wallet/WalletSideShift.vue';
import WalletStocks from '@/components/wallet/WalletStocks.vue';
import WalletSwap from '@/components/wallet/WalletSwap.vue';
import WalletToken from '@/components/wallet/WalletToken.vue';
import WalletTokenAdmin from '@/components/wallet/WalletTokenAdmin.vue';
import WalletTokens from '@/components/wallet/WalletTokens.vue';
import WalletTorrent from '@/components/wallet/WalletTorrent.vue';
import WalletTracker from '@/components/wallet/WalletTracker.vue';
import WalletTrackerPublish from '@/components/wallet/WalletTrackerPublish.vue';
import WalletTradingArena from '@/components/wallet/WalletTradingArena.vue';
import WalletUnderground from '@/components/wallet/WalletUnderground.vue';
import WalletWorkshop from '@/components/wallet/WalletWorkshop.vue';
import { useLocale } from '@/composables/useLocale';
import { useMultiWallet } from '@/composables/useMultiWallet';
import { useSwipeNav } from '@/composables/useSwipeNav';
import { useWalletAuth } from '@/composables/useWalletAuth';
import { useWalletChatInbox } from '@/composables/useWalletChatInbox';
import { useWalletExperiments } from '@/composables/useWalletExperiments';
import { useWalletMode } from '@/composables/useWalletMode';
import { useWalletTheme } from '@/composables/useWalletTheme';
import { analytics } from '@/lib/analytics';
import { arcadeMessages } from '@/lib/arcadeMessages';
import { CYBERIA_FUJI_CHAIN_ID } from '@/lib/evmChains';
import { qrScanSupported } from '@/lib/mobileShell';
import { isNativeShell, nativeShell, onHardwareBack } from '@/lib/native';
import {
    hiddenInStore,
    homeScreen,
    socialOnly,
    storeEdition,
} from '@/lib/storeEdition';
import {
    hideMainButton,
    setBackButton,
    setMainButton,
    telegramHaptic,
} from '@/lib/telegram';
import { tradingArenaMessages } from '@/lib/tradingArenaMessages';
import {
    createMnemonic,
    formatUnits,
    walletChain,
    walletChains,
} from '@/lib/wallet';
import type { WalletChainId, WalletTokenBalance } from '@/lib/wallet';
import type { BridgeConfig } from '@/lib/wallet/bridge';
import type { QuestDestination } from '@/lib/wallet/daily';
import { shortAddress } from '@/lib/wallet/format';
import type { Market } from '@/lib/wallet/markets';
import {
    announceWalletEvent,
    playWalletSound,
} from '@/lib/wallet/notifications';
import { parsePaymentUri } from '@/lib/wallet/paymentUri';
import type { PlayerTrack } from '@/lib/wallet/player';
import { NO_CHANGES } from '@/lib/wallet/priceChange';
import type { PriceChanges } from '@/lib/wallet/priceChange';
import { rememberInvite } from '@/lib/wallet/referrals';
import type { SwipeIntent } from '@/lib/wallet/swipe';
import { signInWithTelegram } from '@/lib/wallet/sync';
import { canStream, torrentBridge } from '@/lib/wallet/torrent';
import type { WrapDirection } from '@/lib/wallet/wrap';
import { walletMessages } from '@/lib/walletMessages';

/**
 * The unified multichain wallet — and the home screen of the desktop and
 * mobile apps.
 *
 * One seed phrase, three networks, and a console that stays dark in either
 * site theme because the whole visual language depends on it. All three shells
 * render this same page: inside a native shell it drops the site chrome and
 * fills the frame, in a browser it sits inside the site like any other page.
 *
 * The server is deliberately almost absent. It hands over a public Solana RPC
 * URL, USD quotes and whatever XMR payout address is already on the profile;
 * balances, history, fees, signing and the seed itself never leave the browser.
 * The route is public for the same reason: a local key must not be gated behind
 * an account on a server that never sees it.
 */

const props = defineProps<{
    solanaRpcUrl: string;
    moneroPayoutAddress: string | null;
    quotes: {
        prices: Record<string, number | null>;
        /** Chain id → (lowercased contract → USD price). */
        tokens: Record<string, Record<string, number>>;
        /** 24h price changes in percent, only where one was measured. */
        changes?: PriceChanges;
        fetchedAt: string;
    };
    /** Which contract the holders' room counts, and how much of it it wants. */
    lain: {
        enabled: boolean;
        tokenAddress: string;
        minimumShareBps: number;
    };
    arena: {
        enabled: boolean;
        contractAddress: string;
        rpcUrl: string;
        explorerUrl: string;
    };
    /** Which bridge corridors exist, which are open, and where deposits go. */
    bridge: BridgeConfig;
    /** The limits this server pins under, so the screens can say them first. */
    ipfs: {
        enabled: boolean;
        maxBytes: number;
        gateway: string;
    };
}>();

const { t } = useLocale(walletMessages);
const { t: arenaT } = useLocale(arcadeMessages);
const { t: agentsT } = useLocale(tradingArenaMessages);

// Only Solana takes an override: the server picks that endpoint, while every
// other chain carries its own public default in the registry.
const wallet = useMultiWallet({ solana: props.solanaRpcUrl });
const walletAuth = useWalletAuth();

const page = usePage();

/** Signing in adds only the XMR payout binding; the wallet itself needs none. */
const authenticated = computed(() => !!page.props.auth?.user);

/** The wallet the signed-in profile belongs to (sync compares against it). */
const signedInAddress = computed(
    () =>
        (
            page.props.auth?.user as
                | { wallet_address?: string | null }
                | undefined
        )?.wallet_address ?? null,
);

/**
 * Whether the reader runs the place — the console gate's own flag, shared on
 * every page. It decides one line on the swap screen and nothing else: what a
 * trade pays is already net of this project's fee, for everybody.
 */
const operator = computed(() => page.props.auth?.canAccessCrm === true);

/** Inside the desktop or mobile app the wallet owns the whole window. */
const native = isNativeShell();

/*
 * Light or dark. The attribute goes on the same element the tokens are defined
 * on, so a screen never renders half-swapped: one element changes and every
 * colour under it is already the other palette.
 */
const { scheme, palette } = useWalletTheme();

const desktop = useMediaQuery('(min-width: 1024px)');

type Section =
    | 'portfolio'
    | 'tokens'
    | 'token'
    | 'markets'
    | 'chart'
    | 'analytics'
    | 'chat'
    | 'accounts'
    | 'importAccount'
    | 'network'
    | 'networks'
    | 'security'
    | 'preferences'
    | 'more'
    | 'feed'
    | 'profile'
    | 'launchpad'
    | 'dao'
    | 'lain'
    | 'nft'
    | 'nftMint'
    | 'ipfs'
    | 'torrent'
    | 'tracker'
    | 'trackerPublish'
    | 'player'
    | 'gas'
    | 'proxy'
    | 'earn'
    | 'liquidity'
    | 'otc'
    | 'stocks'
    | 'bridge'
    | 'buy'
    | 'crosschain'
    | 'sideshift'
    | 'arena'
    | 'agents'
    | 'daily'
    | 'invite'
    | 'browse'
    | 'domains'
    | 'shop'
    | 'developer'
    | 'chain'
    | 'tokenAdmin'
    | 'experiments'
    | 'gallery'
    | 'underground'
    | 'workshop'
    | 'doctrine';
type Overlay = 'send' | 'receive' | 'swap' | 'addNetwork';

const requestedScreen = new URLSearchParams(window.location.search).get(
    'screen',
);
const section = ref<Section>(
    requestedScreen === 'arena' && !hiddenInStore('arena')
        ? 'arena'
        : (homeScreen() as Section),
);
const overlay = ref<Overlay | null>(null);

// The Google Play build has no send, receive, swap or network screens.
watch(overlay, (next) => {
    if (next !== null && socialOnly()) {
        overlay.value = null;
    }
});
const chain = ref<WalletChainId>('cyberia');
const prices = ref(props.quotes.prices);
const tokenPrices = ref(props.quotes.tokens ?? {});
const priceChanges = ref<PriceChanges>(props.quotes.changes ?? NO_CHANGES);
const online = ref(true);
const error = ref<string | null>(null);
const payoutSaved = ref(false);

/**
 * Restoring from seed while a vault already exists — the only way back in
 * after a forgotten password, and the reason that path is offered at all.
 */
const restoring = ref(false);

/**
 * There is no welcome screen. A device with no vault gets one made for it.
 *
 * The screen that used to stand here asked a newcomer to choose between two
 * words before anything existed — and the honest answer to "create or import"
 * is that almost everybody arriving has nothing to import. Every step after it
 * (the risk notice, the held reveal, the backup check, the password) was a form
 * standing between a person and an address that takes one millisecond to
 * derive, so `starting` is a frame long: the phrase is generated here, the
 * vault is written open, and the portfolio is what a first launch shows.
 *
 * Nothing about custody changed. The phrase is still made on the device and
 * never sent anywhere, it is still the only way back, and the two facts that
 * were previously enforced by a ritual — nobody has written it down, nothing
 * locks it — are stated on the portfolio itself, where they stay until they
 * stop being true. `import` remains for the phrase somebody already has.
 */
const stage = computed<'import' | 'starting' | 'locked' | 'app'>(() => {
    if (restoring.value) {
        return 'import';
    }

    if (!wallet.exists.value) {
        return 'starting';
    }

    return wallet.unlocked.value ? 'app' : 'locked';
});

/**
 * Overlays that take the whole body even on a wide screen.
 *
 * The third column is for a *composer*: send and receive are one address, one
 * amount and a button, and having the network's balance still on screen beside
 * them is the reason the column exists at all.
 *
 * Swap stopped being that. It carries a network strip, a pay row, a search
 * box, a scrolling list of thirty markets and a price chart — in 340 pixels
 * that is not a column, it is a nightmare, and the body next to it went on
 * showing an unrelated screen so the wallet was in two places at once: the
 * title said Обмен, the rail highlighted История, and the chart was a
 * letterbox. Adding a network was already here for the milder version of the
 * same reason, and its note is worth keeping: a 392px column wraps every
 * paired field.
 */
const BODY_OVERLAYS: Overlay[] = ['addNetwork', 'swap'];

const takesBody = (value: Overlay | null): boolean =>
    value !== null && BODY_OVERLAYS.includes(value);

const asideOverlay = computed(() =>
    desktop.value && !takesBody(overlay.value) ? overlay.value : null,
);

const bodyOverlay = computed(() =>
    takesBody(overlay.value) || !desktop.value ? overlay.value : null,
);

type RailEntry = { id: Section; label: () => string };

/**
 * The rail, in the two groups it always was.
 *
 * Read as one flat list of twenty it looked like a second and longer
 * navigation than the tab bar's seven — History, Accounts, Messages and
 * Tracker appearing in one and not the other reads as two different apps. The
 * headings say what is actually true: the same seven destinations a phone has,
 * plus the places that live *inside* the wallet tab and are reached from the
 * portfolio there.
 */
const RAIL: { heading: () => string; items: RailEntry[] }[] = [
    {
        heading: () => t('railInWallet'),
        items: [
            { id: 'portfolio', label: () => t('navPortfolio') },
            { id: 'crosschain', label: () => t('crossTile') },
            { id: 'sideshift', label: () => 'SideShift' },
            { id: 'tokens', label: () => t('tokens') },
            { id: 'markets', label: () => t('markets') },
            { id: 'stocks', label: () => t('stocks') },
            { id: 'analytics', label: () => t('navAnalytics') },
            { id: 'network', label: () => t('navActivity') },
            // Three things done *with* a balance rather than three ways of
            // reading one, which is why they sit apart from the screens above.
            { id: 'bridge', label: () => t('bridgeTitle') },
            { id: 'earn', label: () => t('earnTitle') },
            { id: 'liquidity', label: () => t('poolTitle') },
            { id: 'agents', label: () => agentsT('nav') },
            { id: 'arena', label: () => arenaT('nav') },
            { id: 'otc', label: () => t('otcTitle') },
            { id: 'daily', label: () => t('dailyTitle') },
            { id: 'invite', label: () => t('inviteTitle') },
            { id: 'browse', label: () => t('browseTitle') },
            { id: 'gas', label: () => t('gasStation') },
            // Listed, but last and marked: no provider is configured yet, so
            // the screen has nothing to sell.
            { id: 'buy', label: () => `${t('tileBuy')} (WIP)` },
            { id: 'preferences', label: () => t('navPreferences') },
        ],
    },
    {
        heading: () => t('railSections'),
        items: [
            { id: 'feed', label: () => t('feed') },
            { id: 'chat', label: () => t('chatTitle') },
            { id: 'launchpad', label: () => t('launchpad') },
            { id: 'nft', label: () => t('nftTitle') },
            { id: 'domains', label: () => t('domainsTitle') },
            { id: 'shop', label: () => t('shopTitle') },
            { id: 'tracker', label: () => t('trackerTitle') },
            { id: 'dao', label: () => t('dao') },
            // Listed even for wallets that hold no $LAIN: the room says what it
            // wants and what this account has, which is the only way to know
            // it exists.
            { id: 'lain', label: () => t('navLain') },
        ],
    },
];

const SECTIONS: RailEntry[] = RAIL.flatMap((group) => group.items);

/**
 * The phone's destinations, and they are what this app is: the wallet, the
 * messages that wallet sends, the feed, the launchpad, what you own that is
 * not fungible, the DAO and Lain.
 *
 * Messages started life as a shortcut on the portfolio, on the theory that five
 * labels are all 390px holds. That was wrong in the way that matters: a
 * correspondence is not a way of reading your holdings, and nobody looks for it
 * inside them. NFT is here for the same reason — a thing you own is not a way
 * of reading a balance, and it is where minting, pinning and downloading are
 * reached from.
 *
 * Seven labels is ~56px each on a 390px phone, which the bar spends its
 * tracking and then a point of its font size to hold; the label is what
 * survives, because a tab nobody can read is not a destination.
 *
 * Everything else genuinely is a place inside one of these: tokens, analytics,
 * accounts and security are all ways of reading the wallet, reached from the
 * portfolio.
 */
const TABS: { id: Section; label: () => string; icon: Component }[] = [
    { id: 'portfolio', label: () => t('tabWallet'), icon: WalletCards },
    { id: 'feed', label: () => t('feed'), icon: Newspaper },
    { id: 'chat', label: () => t('tabChat'), icon: MessageCircle },
    // A vote is a thing somebody comes to the app to do, so it is one tap
    // away — not More → The Wired → a row → a page that asks for a browser
    // extension on a phone, which is where it was.
    { id: 'dao', label: () => t('dao'), icon: Landmark },
    { id: 'nft', label: () => t('nftTitle'), icon: Images },
    { id: 'lain', label: () => t('navLain'), icon: Bot },
];

/** The Google Play build: the feed, messages and settings, no balance. */
const PLAY_TABS: { id: Section; label: () => string; icon: Component }[] = [
    { id: 'feed', label: () => t('feed'), icon: Newspaper },
    { id: 'chat', label: () => t('tabChat'), icon: MessageCircle },
    { id: 'preferences', label: () => t('navPreferences'), icon: Settings },
];

/** Which tab a screen lives under, for the bar's active state. */
const TAB_OF: Record<Section, Section> = {
    portfolio: 'portfolio',
    tokens: 'portfolio',
    token: 'portfolio',
    markets: 'portfolio',
    chart: 'portfolio',
    analytics: 'portfolio',
    chat: 'chat',
    accounts: 'portfolio',
    importAccount: 'portfolio',
    network: 'portfolio',
    networks: 'preferences',
    security: 'portfolio',
    preferences: 'portfolio',
    more: 'portfolio',
    gas: 'portfolio',
    proxy: 'portfolio',
    earn: 'portfolio',
    liquidity: 'portfolio',
    otc: 'portfolio',
    stocks: 'portfolio',
    bridge: 'portfolio',
    buy: 'portfolio',
    crosschain: 'portfolio',
    sideshift: 'portfolio',
    arena: 'portfolio',
    agents: 'portfolio',
    daily: 'portfolio',
    invite: 'portfolio',
    browse: 'portfolio',
    developer: 'portfolio',
    chain: 'portfolio',
    tokenAdmin: 'portfolio',
    experiments: 'portfolio',
    gallery: 'portfolio',
    underground: 'portfolio',
    workshop: 'portfolio',
    doctrine: 'portfolio',
    feed: 'feed',
    profile: 'feed',
    launchpad: 'portfolio',
    dao: 'dao',
    lain: 'lain',
    nft: 'nft',
    nftMint: 'nft',
    domains: 'nft',
    shop: 'nft',
    ipfs: 'nft',
    torrent: 'nft',
    tracker: 'nft',
    trackerPublish: 'nft',
    player: 'nft',
};

const { simple } = useWalletMode();

const experiments = useWalletExperiments();

/**
 * Simple mode's rail and tab bar: the balance (recent movement is on it) and
 * the community, with every other place behind More (`WalletMore` carries the
 * grid). Full mode is `RAIL` and `TABS` as they were.
 *
 * The daily board used to be a tab here, which put levels and streaks in
 * front of somebody who had not sent anything yet. Progress now starts under
 * Settings (`lib/wallet/layers.ts`): whoever goes looking there already wants
 * more than a wallet, and that is who it is for.
 */
const SIMPLE_RAIL: { heading: () => string; items: RailEntry[] }[] = [
    {
        heading: () => t('railInWallet'),
        items: [
            { id: 'portfolio', label: () => t('navPortfolio') },
            { id: 'feed', label: () => t('feed') },
            { id: 'chat', label: () => t('chatTitle') },
            { id: 'more', label: () => t('navMore') },
            { id: 'preferences', label: () => t('navPreferences') },
        ],
    },
];

const SIMPLE_TABS: { id: Section; label: () => string; icon: Component }[] = [
    { id: 'portfolio', label: () => t('tabWallet'), icon: WalletCards },
    { id: 'feed', label: () => t('feed'), icon: Newspaper },
    { id: 'chat', label: () => t('tabChat'), icon: MessageCircle },
    { id: 'more', label: () => t('navMore'), icon: MoreHorizontal },
];

/*
 * A store build of the mobile app leaves a few screens out
 * (`lib/storeEdition.ts`); the lists are filtered once here, and
 * `openSection` refuses the same screens, so a link naming one lands on the
 * portfolio instead.
 */
const rail = computed(() =>
    (simple.value ? SIMPLE_RAIL : RAIL).map((group) => ({
        ...group,
        items: group.items.filter((entry) => !hiddenInStore(entry.id)),
    })),
);
const tabs = computed(() =>
    (socialOnly() ? PLAY_TABS : simple.value ? SIMPLE_TABS : TABS).filter(
        (entry) => !hiddenInStore(entry.id),
    ),
);

/** A store build stays on the wallet, so the masthead has no site to open. */
const storeBuild = storeEdition() !== null;

const inSimpleTabs = (id: Section): boolean =>
    SIMPLE_TABS.some((entry) => entry.id === id);

const activeTab = computed<Section>(() => {
    if (socialOnly()) {
        return ['feed', 'chat'].includes(section.value)
            ? section.value
            : section.value === 'profile'
              ? 'feed'
              : 'preferences';
    }

    if (!simple.value) {
        return TAB_OF[section.value];
    }

    if (inSimpleTabs(section.value)) {
        return section.value;
    }

    const parent = PARENTS[section.value] ?? TAB_OF[section.value];

    return inSimpleTabs(parent) && parent !== 'portfolio' ? parent : 'more';
});

/**
 * What this screen is called — for the browser tab, the history entry, the
 * bookmark, and for the one `<h1>` the page has.
 *
 * Every screen in this app used to be titled "Singularity", which is the name
 * of the monorepo: the wallet could not be found in a history list, in a
 * bookmark bar or in a row of tabs by anything it calls itself. `| Cyberia` is
 * the suffix `app.ts` leaves alone, so the whole title is composed here rather
 * than half here and half in an env var.
 */
const screenTitle = computed(() => {
    const overlayTitle: Record<Overlay, string> = {
        send: t('send'),
        receive: t('receive'),
        swap: t(swapMode.value === 'wrap' ? 'wrapTitle' : 'swapTitle'),
        addNetwork: t('addNetwork'),
    };

    if (overlay.value) {
        return overlayTitle[overlay.value];
    }

    return (
        SECTIONS.find((entry) => entry.id === section.value)?.label() ??
        t('wallet')
    );
});

/** Whether this device's vault was created without a password. */
const unprotectedVault = computed(() => wallet.protection.value === 'none');

/**
 * The wallet's mailbox, kept checking while the vault is open.
 *
 * It used to be checked only from inside the chat screen, on the theory that
 * asking for mail takes a signed proof and a wallet that signs things nobody
 * asked for is worse than a stale badge. In practice that meant nobody was
 * ever told they had a message. The proof it signs now is one the wallet
 * composes itself and signs only verbatim (`useWalletChatInbox`), and the
 * count it feeds — the badge on the tab bar and the rail, the number in the
 * window title — is counted from envelope metadata, so it costs no key and
 * survives a locked vault.
 */
const inbox = useWalletChatInbox();
inbox.attach(wallet);

const unread = computed(() => inbox.unread.value);

/** "Somebody wrote to you", shown over whatever screen is open. */
const chatToast = ref<ChatToast | null>(null);

/** Older than this and an arrival is history catching up, not news. */
const FRESH_MESSAGE_MS = 3 * 86_400_000;

const announceArrivals = async (
    arrivals: {
        row: { from: string; sentAt: string };
        preview: string | null;
    }[],
): Promise<void> => {
    const fresh = arrivals.filter(
        (entry) => Date.now() - Date.parse(entry.row.sentAt) < FRESH_MESSAGE_MS,
    );
    const latest = fresh[fresh.length - 1];

    if (!latest) {
        return;
    }

    const from = latest.row.from.toLowerCase();
    const visible =
        typeof document === 'undefined' ||
        document.visibilityState === 'visible';

    // Already reading this thread: a quiet chime is all an arrival needs.
    if (visible && section.value === 'chat' && inbox.viewing.value === from) {
        playWalletSound('message');

        return;
    }

    await inbox.resolve([from]);

    const person = inbox.directory.value[from];
    const name = person?.name || shortAddress(from);
    const text = latest.preview ?? t('chatToastSealed');

    announceWalletEvent({
        title: name,
        body: text,
        sound: 'message',
        tag: 'wallet-chat',
    });

    chatToast.value = {
        peer: from,
        name,
        avatar: person?.avatar ?? null,
        text,
        count: fresh.filter((entry) => entry.row.from.toLowerCase() === from)
            .length,
        at: Date.now(),
    };
};

const openChatToast = (peer: string): void => {
    chatToast.value = null;
    openChatWith(peer);
};

// Arriving in the chat by any other way answers the toast just as well.
watch(section, (next) => {
    if (next === 'chat') {
        chatToast.value = null;
    }
});

/*
 * An installed app shows the count on its icon too, where the platform has a
 * place for it. Best effort: a browser without the API simply has no badge.
 */
watch(unread, (count) => {
    const badged = navigator as Navigator & {
        setAppBadge?: (count?: number) => Promise<void>;
        clearAppBadge?: () => Promise<void>;
    };

    try {
        void (
            count > 0 ? badged.setAppBadge?.(count) : badged.clearAppBadge?.()
        )?.catch(() => undefined);
    } catch {
        // No badge here, which is fine.
    }
});

/**
 * The network chip only belongs above the screens that are about one network.
 * On the feed or in the DAO it would be answering a question nobody asked.
 */
const showNetworkBar = computed(
    () => activeTab.value === 'portfolio' || overlay.value !== null,
);

/**
 * The network the launchpad should open on, when a screen sends someone there
 * for one — the gateway screen sends a "new token" to Cyberia 2.0. A request,
 * not a state: every other way in opens on the network last picked there.
 */
const launchpadChainId = ref<number | null>(null);

const openSection = (next: Section): void => {
    section.value = hiddenInStore(next) ? (homeScreen() as Section) : next;
    overlay.value = null;
    launchpadChainId.value = null;
};

const openLaunchpadOn = (chainId: number): void => {
    openSection('launchpad');
    launchpadChainId.value = chainId;
};

/** Whose profile the profile screen is about — null means this wallet's own. */
const profileAddress = ref<string | null>(null);

/**
 * Somebody the wallet is about to write to, handed to the chat on arrival.
 *
 * The feed prints an address on every post, and that address is the only thing
 * the encrypted chat needs — so "write to this person" is one tap rather than
 * copying twelve characters into a lookup field. Cleared once the chat has
 * taken it, because it is a request and not a state: coming back to the chat
 * later should open on whatever thread was last read.
 */
const chatPeer = ref<string | null>(null);
/** What the composer should already hold for that peer, e.g. an OTC offer. */
const chatDraft = ref<string | null>(null);

/** A new OTC offer selling one token, opened from that token's screen. */
const otcPrefill = ref<{ chain: WalletChainId; sell: string } | null>(null);

const openOtcFor = (token: WalletTokenBalance): void => {
    otcPrefill.value = { chain: chain.value, sell: token.address };
    openSection('otc');
};

const openChatWith = (address: string, draft: string | null = null): void => {
    chatPeer.value = address;
    chatDraft.value = draft;
    openSection('chat');
};

const openProfile = (address: string | null): void => {
    profileAddress.value = address;
    openSection('profile');
};

/**
 * Which navigation entry a screen belongs under. A few screens are places you
 * arrive at from another one rather than destinations of their own, so the
 * navigation keeps pointing at where they came from.
 */
const PARENTS: Partial<Record<Section, Section>> = {
    token: 'tokens',
    chart: 'markets',
    networks: 'preferences',
    importAccount: 'accounts',
    security: 'preferences',
    proxy: 'preferences',
    earn: 'portfolio',
    stocks: 'portfolio',
    bridge: 'portfolio',
    more: 'portfolio',
    // Reached from "Ещё" and nowhere else on a phone, so back goes there
    // rather than skipping the screen the person was actually on.
    buy: 'more',
    gas: 'more',
    otc: 'more',
    preferences: 'portfolio',
    accounts: 'preferences',
    developer: 'preferences',
    chain: 'preferences',
    tokenAdmin: 'preferences',
    experiments: 'preferences',
    gallery: 'preferences',
    underground: 'preferences',
    workshop: 'preferences',
    doctrine: 'preferences',
    profile: 'feed',
    nftMint: 'nft',
    shop: 'nft',
    ipfs: 'nft',
    torrent: 'nft',
    trackerPublish: 'tracker',
    player: 'tracker',
};

/**
 * Which rail item is the page you are on — and none of them, when an overlay
 * has taken the body.
 *
 * The rail marks a `Section`, and an overlay is not one: with the swap open in
 * the middle column the rail went on highlighting whatever section was
 * underneath, so the window title read Обмен while the rail said История. A
 * highlight that names the wrong screen is worse than no highlight, because it
 * is the control people use to find out where they are.
 */
const current = computed<Section | null>(() => {
    if (bodyOverlay.value !== null) {
        return null;
    }

    const page = PARENTS[section.value] ?? section.value;

    if (!simple.value) {
        // A screen the rail lists is its own item. PARENTS is where back
        // goes, not what is lit: following it lit Портфель for stocks, the
        // bridge, earn and settings, and nothing at all for the gas station
        // and buy, whose parent (More) the full rail does not list.
        return SECTIONS.some((entry) => entry.id === section.value)
            ? section.value
            : page;
    }

    const listed = (id: Section): boolean =>
        SIMPLE_RAIL[0].items.some((entry) => entry.id === id);

    // A place opened from More keeps More lit: the simple rail doesn't list it.
    if (listed(section.value)) {
        return section.value;
    }

    return listed(page) ? page : 'more';
});

/** The asset the send screen opens on: a token row, or the network's coin. */
const sendToken = ref<WalletTokenBalance | null>(null);

/** The contract the token screen is about, and where it was opened from. */
const tokenContract = ref<string | null>(null);
const tokenOrigin = ref<Section>('tokens');

/**
 * The market the chart screen is drawing. Held here rather than looked up by id
 * on the screen itself, because half of these rows are tokens this browser
 * discovered a moment ago — an id is not something the chart can resolve on its
 * own after a reload.
 */
const chartMarket = ref<Market | null>(null);

const openChart = (market: Market): void => {
    chartMarket.value = market;
    section.value = 'chart';
};

/** The recipient the send screen opens with, when one was already chosen. */
const sendRecipient = ref<string | null>(null);

const openSend = (token?: WalletTokenBalance): void => {
    sendToken.value = token ?? null;
    sendRecipient.value = null;
    overlay.value = 'send';
};

/**
 * Paying somebody whose profile is on screen. A profile is an EVM address, so
 * a network that is not EVM is swapped for Cyberia's rather than handing a
 * Solana form a 0x recipient.
 */
const openSendTo = (address: string): void => {
    if (walletChain(chain.value).family !== 'evm') {
        chain.value = 'cyberia';
    }

    sendToken.value = null;
    sendRecipient.value = address;
    overlay.value = 'send';
};

/**
 * Trading, from wherever the asset was tapped. A swap belongs to one network —
 * it is that network's router, that network's pools and that network's gas —
 * so it opens as a composer over the network the asset lives on, exactly like
 * sending does.
 */
const swapToken = ref<WalletTokenBalance | null>(null);

/** A contract to buy, from a screen that knows an address and nothing else. */
const swapContract = ref<string | null>(null);
const swapMode = ref<'swap' | 'wrap'>('swap');
const swapDirection = ref<WrapDirection>('wrap');

const openSwap = (token?: WalletTokenBalance): void => {
    swapMode.value = 'swap';
    swapToken.value = token ?? null;
    swapContract.value = null;
    overlay.value = 'swap';
};

const openWrap = (
    direction: WrapDirection = 'wrap',
    on: WalletChainId = chain.value,
): void => {
    chain.value = on;
    swapToken.value = null;
    swapContract.value = null;
    swapMode.value = 'wrap';
    swapDirection.value = direction;
    overlay.value = 'swap';
};

/**
 * Go and do what a quest asks for.
 *
 * The daily board decides *what* the destination is — it reads the quest's
 * actions, which travel with it from the server — and this decides how to get
 * there, which is the shell's business: a screen, the swap composer, or a page
 * on the site for the parts of Cyberia the wallet does not carry. A quest with
 * no destination never reaches here; its row draws no button at all.
 */
const openQuest = (destination: QuestDestination): void => {
    if (destination === null) {
        return;
    }

    if (destination.kind === 'overlay') {
        openSwap();

        return;
    }

    if (destination.kind === 'section') {
        openSection(destination.section as Section);

        return;
    }

    window.location.href = destination.href;
};

/**
 * Buying one specific token — a launch, so far. It lives on the launchpad's
 * chain, and the swap screen reads the contract itself rather than trusting
 * the row that was tapped for anything but its address.
 */
const openSwapContract = (
    contract: string,
    on: WalletChainId = 'cyberia',
): void => {
    swapMode.value = 'swap';
    swapToken.value = null;
    swapContract.value = contract;
    /*
     * The network is part of the request and not an assumption.
     *
     * It was Cyberia for as long as the only thing that opened this was a
     * launch on Cyberia. A tokenised stock is the counter-example that had to
     * change it: the contract only exists on Robinhood Chain, and opening the
     * composer on the wrong network reads the address there — where it is
     * nothing — and refuses the trade.
     */
    chain.value = on;
    overlay.value = 'swap';
};

/**
 * A token somebody was sent here to buy.
 *
 * `/wallet?swap=0x…` is how the Telegram bot hands a chat-token holder to the
 * swap screen: the bot has no key and must never have one, so it opens the
 * mini app — which is this page, with the vault in its own browser storage —
 * rather than trying to trade on anybody's behalf.
 *
 * Two things this has to survive. The vault is usually locked when the link
 * lands, so the request waits rather than being dropped on the floor. And the
 * parameter is removed from the address immediately: a reload should not
 * re-open the composer, and a contract address has no business sitting in the
 * history of a wallet.
 */
const requestedSwap = ref<{ contract: string; chain: WalletChainId } | null>(
    null,
);
const requestedWrap = ref<WrapDirection | null>(null);

const takeWrapRequest = (): void => {
    const url = new URL(window.location.href);
    const wanted = url.searchParams.get('wrap');

    if (wanted !== 'wrap' && wanted !== 'unwrap') {
        return;
    }

    requestedWrap.value = wanted;
    url.searchParams.delete('wrap');
    window.history.replaceState(
        window.history.state,
        '',
        url.pathname + url.search + url.hash,
    );
};

const applyWrapRequest = (): void => {
    if (requestedWrap.value === null || !wallet.unlocked.value) {
        return;
    }

    const wanted = requestedWrap.value;
    requestedWrap.value = null;
    openWrap(wanted, 'cyberia');
};

/**
 * A link that names a screen: `/wallet?section=feed`.
 *
 * What a push notification lands on. Tapping "new post" has to arrive at the
 * feed rather than at the portfolio with the feed one tap away — a
 * notification that does not open what it is about is a notification people
 * stop tapping.
 *
 * Only a destination of the tab bar is honoured — an address that can name any
 * screen is an address that can be sent to somebody to open their wallet on a
 * composer, and a name that is not a tab is simply ignored. The parameter stays
 * in the address: this is a link to a place, and reopening it should land in
 * the same place. `?swap=` deletes itself for the opposite reason — it opens a
 * form over somebody's money, which must not come back on a refresh.
 */
const takeSectionRequest = (): void => {
    if (typeof window === 'undefined') {
        return;
    }

    const url = new URL(window.location.href);
    const wanted = url.searchParams.get('section');

    if (wanted === null) {
        return;
    }

    /*
     * A tab, or any screen the rail names. It used to be the five tabs only,
     * which was enough while the only link into the wallet was a push
     * notification pointing at the feed — and then the on-ramp started sending
     * people back from a provider's checkout to `?section=buy&ref=…` and they
     * landed on the portfolio with no sign of the purchase they had just made.
     * A link that names a screen opens that screen.
     */
    if (
        TABS.some((entry) => entry.id === wanted) ||
        SECTIONS.some((entry) => entry.id === wanted)
    ) {
        openSection(wanted as Section);
    }
};

/*
 * `?scan=1` — the app's "Scan QR" home-screen shortcut. The camera opens over
 * the wallet; an address goes to the send form, or, in a store build that has
 * no sending, to a chat with that address. The parameter removes itself: a
 * refresh should not reopen the camera.
 */
const scanOpen = ref(false);
const scanRefused = ref(false);
const takeScanRequest = (): void => {
    if (typeof window === 'undefined') {
        return;
    }

    const url = new URL(window.location.href);

    if (url.searchParams.get('scan') === null) {
        return;
    }

    url.searchParams.delete('scan');
    window.history.replaceState(window.history.state, '', url.toString());
    scanOpen.value = qrScanSupported();
};

const takeScanned = (text: string): void => {
    scanOpen.value = false;
    const scanned = parsePaymentUri(text);
    scanRefused.value = scanned === null || scanned.family !== 'evm';

    if (scanned === null || scanned.family !== 'evm') {
        return;
    }

    if (socialOnly()) {
        openChatWith(scanned.address);
    } else {
        openSendTo(scanned.address);
    }
};

/**
 * A shared invite: `/r/CODE` lands here as `?section=invite&invite=CODE`.
 *
 * The code is kept in this browser rather than in the address, because the
 * person following an invite usually has no account yet — it is accepted by
 * the invite screen the moment there is one. Deleted from the address like
 * `?swap=`: a refresh should not re-announce an invite already taken in.
 */
const takeInviteRequest = (): void => {
    if (typeof window === 'undefined') {
        return;
    }

    const url = new URL(window.location.href);
    const code = url.searchParams.get('invite');

    if (code === null) {
        return;
    }

    rememberInvite(code);
    url.searchParams.delete('invite');
    window.history.replaceState(
        window.history.state,
        '',
        url.pathname + url.search + url.hash,
    );
};

const takeSwapRequest = (): void => {
    if (typeof window === 'undefined') {
        return;
    }

    const url = new URL(window.location.href);
    const requested = url.searchParams.get('swap');
    /*
     * The network the contract is on, because a contract address does not
     * carry one. It was safe to leave out while the only sender was the
     * Telegram bot handing over a Cyberia launch; a link to a tokenised stock
     * is the case that made it necessary, and a link naming a network this
     * wallet does not have falls back rather than opening on nothing.
     */
    const on = url.searchParams.get('chain');

    if (requested === null) {
        return;
    }

    url.searchParams.delete('swap');
    url.searchParams.delete('chain');
    window.history.replaceState(
        window.history.state,
        '',
        url.pathname + url.search + url.hash,
    );

    // Anything that is not an address is somebody's typo or somebody's probe;
    // the swap screen reads the contract from the chain either way, but there
    // is no reason to open a composer over a string that cannot be one.
    if (/^0x[0-9a-fA-F]{40}$/.test(requested)) {
        const known = walletChains().some((entry) => entry.id === on);

        requestedSwap.value = {
            contract: requested,
            chain: known ? (on as WalletChainId) : 'cyberia',
        };
    }
};

const applySwapRequest = (): void => {
    if (requestedSwap.value === null || !wallet.unlocked.value) {
        return;
    }

    const { contract, chain: on } = requestedSwap.value;
    requestedSwap.value = null;
    openSwapContract(contract, on);
};

/**
 * A CID the mint screen should open with.
 *
 * Publishing a file and minting a token that points at it are two acts, and
 * the second one costs gas — so the CID travels between the screens rather
 * than one screen quietly doing both.
 */
const mintPreset = ref<string | null>(null);

/**
 * Where back from the daily board goes. In simple mode it is reached from
 * layer 02 and nowhere else, and back should not drop somebody on the
 * portfolio three floors up from where they were.
 */
const dailyFrom = ref<Section>('portfolio');

/**
 * The workshop opens on a token when somebody came for that token: from its
 * launchpad screen, or from their own lot in the underground. Back goes to
 * whichever of the two it was.
 */
const workshopPreset = ref<string | null>(null);
const workshopFrom = ref<Section>('underground');

const openWorkshop = (address: string | null, from: Section): void => {
    workshopPreset.value = address;
    workshopFrom.value = from;
    openSection('workshop');
};

const openDaily = (from: Section): void => {
    dailyFrom.value = from;
    openSection('daily');
};

const openMint = (uri: string | null): void => {
    mintPreset.value = uri;
    openSection('nftMint');
};

/**
 * A name handed between the browser and the domains screen: "open this in the
 * browser" from a domain, "register / manage this" from a page.
 */
const browseInitial = ref<string | null>(null);
const domainsInitial = ref<string | null>(null);

const openBrowse = (name: string | null): void => {
    browseInitial.value = name;
    openSection('browse');
};

const openDomains = (name: string | null): void => {
    domainsInitial.value = name;
    openSection('domains');
};

/**
 * Where the back arrow of the tracker, IPFS and torrents leads. They live under
 * NFT, but the portfolio grid and "More" open them too, and back should return
 * to the screen that was actually tapped.
 */
const nftPlaceFrom = ref<Section>('nft');

const openNftPlace = (
    next: 'tracker' | 'ipfs' | 'torrent',
    from: Section,
): void => {
    nftPlaceFrom.value = from;
    openSection(next);
};

/** A tile in the places grid — under the balance, or on More. */
const openPlace = (place: WalletPlace, from: Section): void => {
    if (place === 'browse') {
        openBrowse(null);
    } else if (place === 'domains') {
        openDomains(null);
    } else if (place === 'tracker' || place === 'ipfs') {
        openNftPlace(place, from);
    } else {
        openSection(place);
    }
};

/**
 * What the player is playing, and where it came from.
 *
 * Held here rather than inside the tracker screen because a playlist can be
 * opened from more than one place — a release, and eventually anything else
 * that turns out to have media in it — and because the player is a
 * destination: going back from it should return to the screen that opened it,
 * not unmount the audio.
 */
const playerQueue = ref<{
    tracks: PlayerTrack[];
    heading: string;
    poster: string | null;
    infoHash: string | null;
}>({ tracks: [], heading: '', poster: null, infoHash: null });

const openPlayer = (payload: typeof playerQueue.value): void => {
    playerQueue.value = payload;
    openSection('player');
};

/**
 * Hand one track to the system's own player.
 *
 * The answer for Matroska and AVI, which no browser has ever decoded and which
 * are most of what a film in a swarm actually is. Only the desktop shell can
 * do it, and only for a file it is already holding.
 */
const playExternally = async (track: PlayerTrack): Promise<void> => {
    const bridge = torrentBridge();
    const [infoHash, index] = track.id.split(':');

    if (!bridge?.openFile || infoHash === undefined || index === undefined) {
        return;
    }

    try {
        await bridge.openFile(infoHash, Number(index));
    } catch (failure) {
        error.value =
            failure instanceof Error ? failure.message : String(failure);
    }
};

const openChain = (next: WalletChainId): void => {
    chain.value = next;
    section.value = 'network';
    overlay.value = null;
};

/*
 * The top of three funnels, and the only screen-view events in this wallet.
 *
 * Nothing else is counted for being looked at: a taxonomy that recorded every
 * tap would answer no question anybody asks and would make the interesting
 * events harder to find. These three are here because each is the denominator
 * of a conversion that matters — how many of the people who opened the swap
 * screen ever completed a swap is the whole reason to instrument a swap.
 *
 * Watched rather than wired into each caller because every one of these
 * screens is reachable from several places, and an event that depends on
 * which button you pressed is an event that will be missing from one of them.
 */
const OPENED = {
    swap: 'swap_opened',
    bridge: 'bridge_opened',
    earn: 'staking_opened',
} as const;

watch(overlay, (next) => {
    if (next === 'swap') {
        analytics.track(OPENED.swap, { chain: chain.value });
    }
});

watch(section, (next) => {
    if (next === 'bridge' || next === 'earn') {
        analytics.track(OPENED[next], { chain: chain.value });
    }
});

/**
 * One token, from wherever it was tapped. A token is only ever reached through
 * a network — its own or the list's — so the chain moves with it and the send
 * screen that opens next is already pointed at the right account.
 */
const openToken = (next: WalletChainId, token: WalletTokenBalance): void => {
    tokenOrigin.value =
        section.value === 'network' || section.value === 'portfolio'
            ? section.value
            : 'tokens';
    chain.value = next;
    tokenContract.value = token.address;
    section.value = 'token';
    overlay.value = null;
};

const sendChainToken = (
    next: WalletChainId,
    token: WalletTokenBalance,
): void => {
    chain.value = next;
    openSend(token);
};

/* ------------------------------------------------------- telegram mini app --- */

/**
 * Inside Telegram the frame is not ours: the header carries a back arrow and
 * the bottom carries one main button, and an app that leaves those two wired to
 * nothing is an app that closes itself when someone tries to go back.
 *
 * This section has to sit *below* the navigation it reads. Its watches are
 * `immediate`, so they run while `setup` is still executing: reading
 * `goBack` there evaluates `PARENTS` and the openers, and a `const`
 * declared further down the file is not yet initialised. Higher up, the whole
 * page threw `ReferenceError` before its first paint and the Mini App opened
 * on a black screen — and only inside Telegram, since nothing else runs this.
 */
const telegram = nativeShell() === 'telegram';

/**
 * Where "back" goes, or null on a screen that is already the top of the app.
 *
 * Two things read it, because they are the same movement said two ways:
 * Telegram's own back arrow, and a swipe from left to right.
 */
const goBack = computed<(() => void) | null>(() => {
    if (overlay.value !== null) {
        return () => {
            overlay.value = null;
        };
    }

    // A screen that was opened from another one goes back to that one, which
    // is the only answer that matches what the user did to get here.
    const parent = PARENTS[section.value];

    if (parent) {
        return () => openSection(parent);
    }

    if (section.value !== 'portfolio' && activeTab.value === 'portfolio') {
        return () => openSection('portfolio');
    }

    return null;
});

if (telegram) {
    let releaseMain = (): void => {};
    let releaseBack = (): void => {};

    watch(
        // The main button mirrors the screen's primary action, and *only*
        // where that action is a tap. Signing is a hold in this wallet — a
        // gesture a page cannot perform and a thumb cannot perform by accident
        // — so the signing screens leave Telegram's button hidden rather than
        // quietly demoting a hold to a tap.
        () => [stage.value, section.value, overlay.value] as const,
        () => {
            releaseMain();

            if (
                stage.value === 'app' &&
                section.value === 'portfolio' &&
                overlay.value === null
            ) {
                releaseMain = setMainButton({
                    text: t('send').toUpperCase(),
                    onClick: () => {
                        telegramHaptic();
                        openSend();
                    },
                });
            } else {
                hideMainButton();
                releaseMain = () => {};
            }
        },
        { immediate: true },
    );

    watch(
        goBack,
        (handler) => {
            releaseBack();
            releaseBack = setBackButton(handler);
        },
        { immediate: true },
    );

    onBeforeUnmount(() => {
        releaseMain();
        releaseBack();
    });
}

/**
 * The screens this visit passed through, for the phone's own back button.
 *
 * `goBack` knows only the map (a screen and the one it hangs off), so a
 * person who tapped an author in the feed and landed in their chat had no way
 * back to the feed: chat is a top-level tab. The hardware button retraces
 * what the person actually did, then falls back to the map, then puts the app
 * away.
 */
const visited: Section[] = [];
let retracing = false;

watch(section, (next, previous) => {
    if (retracing) {
        retracing = false;

        return;
    }

    if (previous !== undefined && previous !== next) {
        visited.push(previous);

        if (visited.length > 40) {
            visited.shift();
        }
    }
});

if (nativeShell() === 'mobile') {
    const release = onHardwareBack(() => {
        if (overlay.value !== null) {
            overlay.value = null;

            return true;
        }

        while (visited.length > 0) {
            const previous = visited.pop() as Section;

            if (previous !== section.value) {
                const before = section.value;

                retracing = true;
                openSection(previous);
                // A screen the store build leaves out lands on home instead;
                // if that is where we already were, nothing will be watched.
                retracing = section.value !== before;

                return true;
            }
        }

        const back = goBack.value;

        if (back !== null) {
            back();

            return true;
        }

        return false;
    });

    onBeforeUnmount(release);
}

/**
 * A swipe across the screen, which on a phone is what "back" and "next" are.
 *
 * Two rules and no more. Going *back* means whatever the back arrow at the top
 * of this screen means — an overlay closes, a screen opened from another one
 * returns to it — so the two can never disagree about where back is. On a
 * screen that has no back, the gesture moves between the tabs, in the order
 * they are drawn, and stops at both ends rather than wrapping: a bar you can
 * see is a map, and a map that loops teleports you.
 *
 * The desktop is excluded outright. It has a rail, its pointer is a mouse, and
 * a mouse dragging across a page is somebody selecting text.
 */
/**
 * Where the screen is being held while a finger is on it.
 *
 * The transform is applied only while something is happening — during the drag
 * and for the fifth of a second it takes to settle — and removed afterwards,
 * because a permanent transform on the scrolling pane makes it a containing
 * block for anything inside it that is ever positioned against the window.
 */
const dragX = ref(0);
const dragLive = ref(false);
const dragSettling = ref(false);
let settleTimer: ReturnType<typeof setTimeout> | null = null;

/** The one case where the screen must not move: somebody asked it not to. */
const stillness =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const SETTLE_MS = 220;

const holdAt = (px: number, live: boolean): void => {
    if (stillness) {
        return;
    }

    dragX.value = px;
    dragLive.value = live;

    if (settleTimer !== null) {
        clearTimeout(settleTimer);
        settleTimer = null;
    }

    if (!live) {
        dragSettling.value = true;
        settleTimer = setTimeout(() => {
            dragSettling.value = false;
            settleTimer = null;
        }, SETTLE_MS + 40);
    }
};

/**
 * The new screen, arriving from the side the finger came from.
 *
 * Both screens are never on the page at once — mounting a second tab to slide
 * it across would load a second tab's worth of chain reads to animate 200ms —
 * so the direction is carried by where the arriving screen starts from. It is
 * placed there without a transition and comes home with one.
 */
const slideIn = (from: number): void => {
    if (stillness) {
        return;
    }

    holdAt(from, true);
    requestAnimationFrame(() => {
        requestAnimationFrame(() => holdAt(0, false));
    });
};

const bodyStyle = computed(() =>
    dragLive.value || dragSettling.value
        ? {
              transform: `translate3d(${dragX.value}px, 0, 0)`,
              transition: dragLive.value
                  ? 'none'
                  : `transform ${SETTLE_MS}ms cubic-bezier(0.2, 0.7, 0.3, 1)`,
          }
        : undefined,
);

/** Whether a swipe that way has anywhere to go, which the edge resists on. */
const canSwipe = (intent: SwipeIntent): boolean => {
    if (desktop.value || stage.value !== 'app') {
        return false;
    }

    if (intent === 'back' && goBack.value !== null) {
        return true;
    }

    if (overlay.value !== null) {
        return false;
    }

    const at = tabs.value.findIndex((entry) => entry.id === activeTab.value);

    return (
        at >= 0 && tabs.value[at + (intent === 'back' ? -1 : 1)] !== undefined
    );
};

const swipeTo = (intent: SwipeIntent): void => {
    if (!canSwipe(intent)) {
        holdAt(0, false);

        return;
    }

    const back = goBack.value;

    if (intent === 'back' && back !== null) {
        back();
        slideIn(-56);

        return;
    }

    const at = tabs.value.findIndex((entry) => entry.id === activeTab.value);
    const next = tabs.value[at + (intent === 'back' ? -1 : 1)];

    if (next) {
        openSection(next.id);
        slideIn(intent === 'back' ? -56 : 56);
    }
};

const swipe = useSwipeNav({ can: canSwipe, act: swipeTo, drag: holdAt });

const refreshPrices = async (): Promise<void> => {
    try {
        const response = await fetch('/api/wallet/prices', {
            headers: { Accept: 'application/json' },
        });

        if (response.ok) {
            const quotes = (await response.json()) as {
                prices: Record<string, number | null>;
                tokens?: Record<string, Record<string, number>>;
                changes?: PriceChanges;
            };

            prices.value = quotes.prices;
            tokenPrices.value = quotes.tokens ?? {};
            priceChanges.value = quotes.changes ?? NO_CHANGES;
        }
    } catch {
        // Quotes are a nicety; the balances underneath them are the product.
    }
};

/**
 * Has anything landed here yet?
 *
 * Funding is the step between "installed a wallet" and "has a wallet", and it
 * is the one the browser notices first — it is looking at the balance anyway.
 * What it reports is a *candidate*: the server confirms it against the chain
 * where it can, and stamps the milestone once, so a balance that goes up and
 * down cannot re-fire it and a claim nobody checked never becomes a number.
 *
 * The address travels only for the networks that server can actually read
 * (Cyberia, Robinhood, Solana); everywhere else this says which chain and
 * stops there. `reportFunding` keeps its own local mark, so the usual case is
 * one request in the lifetime of an installation.
 */
const reportFunding = (): void => {
    for (const entry of wallet.chains.value) {
        const coin = wallet.balances.value[entry.id]?.value ?? null;
        // A wallet holding USDC and no coin is funded, and is in fact the
        // exact wallet the gas station exists for — so tokens count too.
        const held =
            (coin !== null && coin > 0n) ||
            (wallet.tokens.value[entry.id]?.items ?? []).some(
                (token) => token.balance > 0n,
            );

        if (!held) {
            continue;
        }

        analytics.reportFunding(
            entry.id,
            wallet.accounts.value.find((account) => account.chain === entry.id)
                ?.address ?? null,
        );

        return;
    }
};

let loadPromise: Promise<void> | null = null;
let refreshTimer: ReturnType<typeof setInterval> | null = null;
let stopArrivals: (() => void) | null = null;
let historyPrimed = false;
let historyGeneration = 0;
let reloadAfterCurrent = false;
const knownHistory = new Set<string>();

const resetHistoryNotifications = (): void => {
    knownHistory.clear();
    historyPrimed = false;
    historyGeneration += 1;
    reloadAfterCurrent = loadPromise !== null;
};

/**
 * Announce only transfers discovered after the first complete history read.
 * Opening an old wallet must not replay years of receipts as fresh alerts.
 */
const announceIncomingTransfers = (): void => {
    const current = new Set<string>();

    for (const [chainId, entry] of Object.entries(wallet.history.value)) {
        const details = walletChain(chainId as WalletChainId);

        for (const transaction of entry.items) {
            const key = `${chainId}:${transaction.hash}`;

            current.add(key);

            if (
                historyPrimed &&
                !knownHistory.has(key) &&
                transaction.direction === 'in' &&
                transaction.status === 'confirmed'
            ) {
                const amount =
                    transaction.amount < 0n
                        ? -transaction.amount
                        : transaction.amount;

                announceWalletEvent({
                    title: t('notificationIncomingTitle'),
                    body: t('notificationIncomingBody', {
                        amount: formatUnits(amount, details.decimals, 6),
                        symbol: details.symbol,
                        chain: details.label,
                    }),
                    sound: 'incoming',
                    tag: `incoming:${key}`,
                });
            }
        }
    }

    knownHistory.clear();
    current.forEach((key) => knownHistory.add(key));
    historyPrimed = true;
};

/** Everything the unlocked app reads from chains, in one pass. */
const load = (): Promise<void> => {
    if (!wallet.unlocked.value) {
        return Promise.resolve();
    }

    if (loadPromise) {
        return loadPromise;
    }

    const generation = historyGeneration;

    loadPromise = Promise.all([
        wallet.refreshBalances(),
        ...wallet.chains.value
            .filter((entry) => entry.fetchHistory)
            .map((entry) => wallet.refreshHistory(entry.id)),
        ...wallet.chains.value
            .filter((entry) => entry.fetchTokens)
            .map((entry) => wallet.refreshTokens(entry.id)),
        refreshPrices(),
    ])
        .then(() => {
            reportFunding();

            if (generation === historyGeneration) {
                announceIncomingTransfers();
            }
        })
        .finally(() => {
            loadPromise = null;

            if (reloadAfterCurrent) {
                reloadAfterCurrent = false;
                void load();
            }
        });

    return loadPromise;
};

/** A network the user just derived opens on its own detail screen. */
const networkAdded = (added: WalletChainId): void => {
    overlay.value = null;
    openChain(added);
    void load();
};

const adopt = async (
    phrase: string,
    password: string | null,
    origin: 'created' | 'imported' | 'auto' = 'created',
    backedUp = true,
): Promise<void> => {
    error.value = null;

    try {
        await wallet.adopt(phrase, password, backedUp);
        restoring.value = false;

        /*
         * Somebody who just adopted a phrase is looking at the screen that did
         * it, so the portfolio is where they go next — but the wallet that
         * makes itself on first open adopts one too, and it does it while a
         * link is being followed. `/wallet?section=feed` opened the feed and
         * was then dragged back to the portfolio by a vault nobody asked for,
         * which is every push notification landing on the wrong screen for
         * anyone whose first visit it is.
         */
        if (origin !== 'auto') {
            section.value = 'portfolio';
        }

        /*
         * The onboarding milestone, recorded at the only point where it is
         * unambiguously true: the vault is written and open. Every branch ends
         * here — a phrase this device generated and one the user typed in are
         * the same thing by now — so the branch travels with the event rather
         * than being guessed from it later.
         *
         * `auto` is a third branch and not a kind of `created`: a wallet that
         * made itself on first open is not somebody deciding to make one, and
         * counting the two together would report a funnel where every visitor
         * converts.
         *
         * Neither the phrase, the password nor anything derived from them is
         * involved; there is no field in the taxonomy that could hold one.
         */
        analytics.track(
            origin === 'imported' ? 'wallet_imported' : 'wallet_created',
            { origin },
        );
        analytics.track('onboarding_completed', { origin });

        await load();
    } catch (failure) {
        error.value =
            failure instanceof Error ? failure.message : String(failure);
    }
};

/**
 * First launch: the wallet makes itself.
 *
 * Open, with no password — a prompt at this point is asked of somebody who has
 * not seen the wallet yet, and Security can add one later without touching a
 * single account — and `backedUp: false`, because it is true: nobody has seen
 * these twelve words. That is the whole reason the portfolio carries the two
 * safety lines; they are what the skipped ritual turned into.
 */
const startFresh = async (): Promise<void> => {
    if (wallet.exists.value || restoring.value) {
        return;
    }

    await adopt(createMnemonic(12), null, 'auto', false);
};

const useForPayouts = async (address: string): Promise<void> => {
    error.value = null;

    try {
        await walletAuth.attachMoneroWallet(address);
        payoutSaved.value = true;
    } catch (failure) {
        error.value =
            failure instanceof Error ? failure.message : String(failure);
    }
};

const trackConnection = (): void => {
    online.value = navigator.onLine;
};

/**
 * Inside Telegram the profile signs in by itself: Telegram's signed launch data
 * is the login, so the wallet the profile keeps (sync) can open here with
 * nothing but its password.
 */
const signInInsideTelegram = async (): Promise<void> => {
    if (authenticated.value) {
        return;
    }

    try {
        if (await signInWithTelegram()) {
            router.reload({ only: ['auth'] });
        }
    } catch {
        // No profile is a wallet that still works; sync just isn't offered.
    }
};

/**
 * For whoever opens the console. One of the layers' secrets is in here.
 */
const greetConsole = (): void => {
    console.log(
        '%cCYBERIA // LAYER 01%c\nYou opened the console. That already says something about you.\nThe phrase is: let’s all love Lain. Two layers under Settings there is a terminal that wants it.',
        'font: 700 14px monospace; color: #72dccf',
        'font: 12px monospace; color: inherit',
    );
};

onMounted(() => {
    greetConsole();
    void signInInsideTelegram();
    void startFresh();
    takeInviteRequest();
    takeSectionRequest();
    takeScanRequest();
    takeWrapRequest();
    takeSwapRequest();
    applyWrapRequest();
    applySwapRequest();
    trackConnection();
    window.addEventListener('online', trackConnection);
    window.addEventListener('offline', trackConnection);
    stopArrivals = inbox.onArrival(
        (arrivals) => void announceArrivals(arrivals),
    );

    if (wallet.unlocked.value) {
        inbox.start();
    }

    void load();
    refreshTimer = setInterval(() => void load(), 60_000);
});

onBeforeUnmount(() => {
    window.removeEventListener('online', trackConnection);
    window.removeEventListener('offline', trackConnection);
    stopArrivals?.();
    inbox.stop();

    if (refreshTimer !== null) {
        clearInterval(refreshTimer);
        refreshTimer = null;
    }
});

/**
 * Switching accounts reloads everything, because everything on screen belonged
 * to the account that was active a moment ago.
 *
 * An imported key or a watched address exists on one chain only, so a screen
 * still pointing at a network this account does not have is moved to one it
 * does — otherwise the network detail would render an account that is not
 * there.
 */
watch(
    () => wallet.activeAccountId.value,
    () => {
        resetHistoryNotifications();

        if (
            !wallet.accounts.value.some(
                (account) => account.chain === chain.value,
            )
        ) {
            chain.value = wallet.accounts.value[0]?.chain ?? 'cyberia';
        }

        void load();
    },
);

// A vault that has just been unlocked has nothing loaded behind it yet.
watch(
    () => wallet.unlocked.value,
    (unlocked) => {
        if (unlocked) {
            inbox.start();
            resetHistoryNotifications();
            applySwapRequest();
            applyWrapRequest();
            void load();
        } else {
            inbox.stop();
            chatToast.value = null;
            resetHistoryNotifications();
            overlay.value = null;
            section.value = 'portfolio';
        }
    },
);
</script>

<template>
    <Head
        :title="`${unread > 0 ? `(${unread}) ` : ''}${screenTitle} | Cyberia`"
    />

    <!--
      `flex flex-col` is load-bearing and not decoration: `.cw-frame` hands the
      shell `flex: 1; min-height: 0`, which does nothing at all unless this
      element is the flex container. Dropped once, and the rail and the screen
      body grew to their content and took the document with them — a 1585px
      shell inside a 900px frame, scrolling as a page again.
    -->
    <div
        class="cw cw-frame flex flex-col"
        :data-cw-theme="scheme"
        :data-cw-palette="palette"
        :class="[
            native ? 'p-3 sm:p-4' : 'p-3 sm:p-5',
            { 'cw-x-glitch': experiments.isOn('glitch') },
        ]"
    >
        <!--
          The masthead, and only where a window needs one.

          In the desktop shell it is the title bar of a frameless window — the
          drag region, the app's name and the one link back to the rest of
          Cyberia, none of which a browser tab is missing. In a browser it was
          a second heading over a screen that already says what it is, beside a
          language button nobody changes twice, on top of a site header that is
          now gone as well. Language and theme moved to Preferences, where a
          setting belongs.
        -->
        <header v-if="native" class="cw-masthead">
            <div style="display: flex; align-items: center; gap: 12px">
                <span
                    style="
                        display: flex;
                        width: 26px;
                        height: 26px;
                        align-items: center;
                        justify-content: center;
                        border: 1px solid var(--cw-accent);
                    "
                >
                    <span
                        style="
                            width: 8px;
                            height: 8px;
                            background: var(--cw-accent);
                        "
                    />
                </span>
                <span
                    style="
                        font: 500 15px/1 var(--cw-mono);
                        letter-spacing: 0.07em;
                        color: var(--cw-text);
                        text-transform: uppercase;
                    "
                    >{{ t('wallet') }}</span
                >
            </div>
            <span class="cw-masthead-rule" />
            <span class="cw-label cw-masthead-tag">{{ t('subtitle') }}</span>
            <!--
              The app is the wallet, not only the wallet: without this the rest
              of Cyberia — bridge, swap, DAO — would be unreachable from inside
              the shell. In a browser the same link is on the Preferences
              screen, since a tab still has its own history.
            -->
            <a
                v-if="!storeBuild"
                href="/"
                class="cw-ghost"
                style="text-decoration: none"
            >
                <ExternalLink :size="14" aria-hidden="true" />
                {{ t('openSite') }}
            </a>
        </header>

        <!--
          The page had no `h1` at all — every screen opened at `h2`, so a
          screen reader landing here was told the level of a heading with
          nothing above it. It is not drawn, because each screen already prints
          its own title where a sighted reader is looking.
        -->
        <h1 class="cw-sr">{{ screenTitle }}</h1>

        <p v-if="error" class="cw-note cw-note-bad" style="margin-bottom: 16px">
            <span>{{ error }}</span>
        </p>

        <div
            class="cw-shell"
            :class="{ 'cw-shell-native': native }"
            @pointerdown="wallet.touch()"
            @touchstart="swipe.onTouchStart"
            @touchmove="swipe.onTouchMove"
            @touchend="swipe.onTouchEnd"
            @touchcancel="swipe.onTouchCancel"
            @keydown="wallet.touch()"
        >
            <WalletChatToast
                v-if="stage === 'app'"
                :toast="chatToast"
                @open="openChatToast"
                @dismiss="chatToast = null"
            />

            <!-- Desktop rail -->
            <nav v-if="stage === 'app'" class="cw-rail">
                <div
                    style="
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        padding: 0 20px 26px;
                    "
                >
                    <span
                        style="
                            display: flex;
                            width: 20px;
                            height: 20px;
                            align-items: center;
                            justify-content: center;
                            border: 1px solid var(--cw-accent);
                        "
                    >
                        <span
                            style="
                                width: 6px;
                                height: 6px;
                                background: var(--cw-accent);
                            "
                        />
                    </span>
                    <span
                        class="cw-label"
                        style="letter-spacing: 0.07em; color: var(--cw-text)"
                        >{{ t('vaultTag') }}</span
                    >
                </div>

                <div style="display: flex; flex-direction: column">
                    <template v-for="group in rail" :key="group.heading()">
                        <div class="cw-rail-group">
                            <span class="cw-label">{{ group.heading() }}</span>
                        </div>
                        <div
                            style="
                                padding: 0 12px;
                                display: flex;
                                flex-direction: column;
                            "
                        >
                            <button
                                v-for="entry in group.items"
                                :key="entry.id"
                                type="button"
                                class="cw-rail-item"
                                :aria-current="
                                    current === entry.id ? 'page' : undefined
                                "
                                @click="openSection(entry.id)"
                            >
                                {{ entry.label() }}
                                <span
                                    v-if="entry.id === 'chat' && unread > 0"
                                    class="cw-badge"
                                    >{{ unread }}</span
                                >
                            </button>
                        </div>
                    </template>
                </div>

                <div v-if="!simple" style="margin-top: 28px; padding: 0 20px">
                    <div class="cw-label" style="margin-bottom: 14px">
                        {{ t('networks') }}
                    </div>
                    <div class="cw-stack" style="gap: 12px">
                        <button
                            v-for="account in wallet.accounts.value"
                            :key="account.chain"
                            type="button"
                            style="
                                display: flex;
                                align-items: center;
                                gap: 10px;
                                border: none;
                                background: none;
                                padding: 0;
                                cursor: pointer;
                            "
                            @click="openChain(account.chain)"
                        >
                            <NetworkMark :chain="account.chain" dot :size="7" />
                            <span class="cw-data">{{ account.label }}</span>
                            <span
                                class="cw-label"
                                style="
                                    margin-left: auto;
                                    color: var(--cw-faint);
                                "
                                >{{ account.symbol }}</span
                            >
                        </button>
                    </div>
                </div>

                <div class="cw-fill"></div>

                <!--
                  Simple mode doesn't open on what isn't set up yet: the home
                  asks for the backup once there is money to protect, and the
                  rail shows the vault once there is a lock to press.
                -->
                <div
                    v-if="!simple || !unprotectedVault"
                    style="padding: 0 20px"
                >
                    <div
                        style="
                            padding: 13px 14px;
                            border-radius: 16px;
                            background: var(--cw-surface);
                        "
                    >
                        <div
                            style="
                                display: flex;
                                align-items: center;
                                gap: 8px;
                                margin-bottom: 6px;
                            "
                        >
                            <!--
                              Green for a sealed vault, amber for one with no
                              password on it. The rail's one line about the
                              vault has to be about *this* vault.
                            -->
                            <span
                                style="
                                    width: 5px;
                                    height: 5px;
                                    border-radius: 50%;
                                "
                                :style="{
                                    background: unprotectedVault
                                        ? 'var(--cw-pending)'
                                        : 'var(--cw-ok)',
                                }"
                            />
                            <span
                                class="cw-label"
                                style="letter-spacing: 0.07em"
                                >{{ t('localVault') }}</span
                            >
                        </div>
                        <div
                            style="
                                font: 500 12px/1.5 var(--cw-mono);
                                color: var(--cw-faint);
                            "
                        >
                            <template v-if="unprotectedVault">
                                {{ t('noPasswordTitle') }} ·
                                {{ t('storageValue') }}
                            </template>
                            <template v-else>
                                {{ t('autoLock') }}
                                {{ wallet.autoLockMinutes.value }}m ·
                                {{ t('storageValue') }}
                            </template>
                        </div>
                    </div>
                    <!--
                      Nothing to lock without a password, and `lock()` refuses
                      it — a button that does nothing is worse than no button.
                    -->
                    <button
                        v-if="!unprotectedVault"
                        type="button"
                        class="cw-ghost"
                        style="width: 100%; margin-top: 10px"
                        @click="wallet.lock()"
                    >
                        <Lock :size="13" aria-hidden="true" />
                        {{ t('lock') }}
                    </button>
                </div>
            </nav>

            <div class="cw-main">
                <!--
                  Context bar: whose money this is, on which network, at what
                  price — and both of the first two changed from here rather
                  than from a screen you have to leave this one to reach.
                -->
                <WalletContextBar
                    v-if="stage === 'app'"
                    :wallet="wallet"
                    :chain="chain"
                    :prices="prices"
                    :show-network="showNetworkBar"
                    @pick="chain = $event"
                    @accounts="openSection('accounts')"
                    @add-network="openSection('networks')"
                    @preferences="openSection('preferences')"
                    @refresh="load()"
                />

                <!--
                  The pane a swipe moves. It holds one screen at a time, so the
                  gesture drags this and the arriving screen comes in from the
                  side the finger came from.
                -->
                <div class="cw-body" :style="bodyStyle">
                    <div v-if="stage !== 'app'" class="cw-column">
                        <WalletOnboarding
                            v-if="stage === 'import'"
                            :busy="wallet.busy.value"
                            @adopt="adopt"
                            @cancel="restoring = false"
                        />
                        <!--
                          A frame, normally: the phrase is generated and the
                          vault written before the first balance is asked for.
                          It says what is happening anyway, because the one
                          case where it stays on screen is the one where
                          something went wrong, and a blank column would be the
                          worst way to say so. The error itself prints above.
                        -->
                        <p
                            v-else-if="stage === 'starting'"
                            class="cw-prose"
                            style="margin-top: 28px"
                        >
                            {{ t('preparingWallet') }}
                        </p>
                        <WalletLocked
                            v-else
                            :wallet="wallet"
                            @restore="restoring = true"
                        />
                    </div>

                    <WalletAddNetwork
                        v-else-if="bodyOverlay === 'addNetwork'"
                        :wallet="wallet"
                        @back="overlay = null"
                        @added="networkAdded"
                    />

                    <WalletSend
                        v-else-if="bodyOverlay === 'send'"
                        :wallet="wallet"
                        :chain="chain"
                        :prices="prices"
                        :token-prices="tokenPrices"
                        :token="sendToken"
                        :recipient="sendRecipient"
                        @back="overlay = null"
                        @pick="chain = $event"
                        @sent="load()"
                        @add-network="openSection('networks')"
                    />

                    <WalletSwap
                        v-else-if="bodyOverlay === 'swap'"
                        :wallet="wallet"
                        :chain="chain"
                        :prices="prices"
                        :token-prices="tokenPrices"
                        :token="swapToken"
                        :contract="swapContract"
                        :initial-mode="swapMode"
                        :initial-direction="swapDirection"
                        :operator="operator"
                        @back="overlay = null"
                        @pick="chain = $event"
                        @swapped="load()"
                        @markets="openSection('markets')"
                        @daily="openSection('daily')"
                        @crosschain="openSection('crosschain')"
                    />

                    <WalletReceive
                        v-else-if="bodyOverlay === 'receive'"
                        :wallet="wallet"
                        :chain="chain"
                        :monero-payout-address="props.moneroPayoutAddress"
                        :payout-saved="payoutSaved"
                        :authenticated="authenticated"
                        @back="overlay = null"
                        @pick="chain = $event"
                        @use-payout="useForPayouts"
                        @add-network="openSection('networks')"
                    />

                    <!--
                        Arriving from a chat, the first question is what
                        Telegram can see. It is answered before the balances,
                        not in a policy page nobody opens.
                    -->
                    <template v-else-if="section === 'portfolio'">
                        <p
                            v-if="telegram"
                            class="cw-note"
                            style="margin-bottom: 16px"
                        >
                            {{ t('tgCustody') }}
                        </p>

                        <!--
                            And the part that is only true while the phrase
                            exists nowhere else: Telegram empties this storage
                            without asking. It stops once the phrase is written
                            down, which is exactly when it stops being true.
                        -->
                        <p
                            v-if="telegram && !wallet.backedUp.value"
                            class="cw-note cw-note-warn"
                            style="margin-bottom: 16px"
                        >
                            {{ t('tgStorageWarning') }}
                        </p>

                        <WalletPortfolio
                            :wallet="wallet"
                            :prices="prices"
                            :token-prices="tokenPrices"
                            :price-changes="priceChanges"
                            :online="online"
                            :authenticated="authenticated"
                            :profile-address="signedInAddress"
                            @open="openChain"
                            @token="openToken"
                            @restored="load()"
                            @send="openSend()"
                            @swap="openSwap()"
                            @receive="overlay = 'receive'"
                            @place="openPlace($event, 'portfolio')"
                            @accounts="openSection('accounts')"
                            @security="openSection('security')"
                        />
                    </template>

                    <WalletChat
                        v-else-if="section === 'chat'"
                        :wallet="wallet"
                        :open-with="chatPeer"
                        :open-with-draft="chatDraft"
                        @opened="chatPeer = null"
                    />

                    <WalletTradingArena
                        v-else-if="section === 'agents'"
                        @back="openSection('portfolio')"
                    />

                    <WalletArena
                        v-else-if="section === 'arena'"
                        :wallet="wallet"
                        :config="props.arena"
                        @back="openSection('portfolio')"
                    />

                    <WalletAccounts
                        v-else-if="section === 'accounts'"
                        :wallet="wallet"
                        @back="openSection('preferences')"
                        @import="openSection('importAccount')"
                    />

                    <WalletImportAccount
                        v-else-if="section === 'importAccount'"
                        :wallet="wallet"
                        @back="openSection('accounts')"
                        @imported="
                            openSection('accounts');
                            load();
                        "
                    />

                    <WalletTokens
                        v-else-if="section === 'tokens'"
                        :wallet="wallet"
                        :token-prices="tokenPrices"
                        @back="openSection('portfolio')"
                        @open="openToken"
                        @send="sendChainToken"
                    />

                    <!--
                      Price history, and the two honest ways to get one: an
                      exchange's book where a book exists, and this chain's own
                      pools where it does not.
                    -->
                    <!--
                      The rest of the wallet, one level below the portfolio's
                      eight names. It is a list and not a screen full of tiles,
                      because a destination needs a name and nothing else.
                    -->
                    <WalletMore
                        v-else-if="section === 'more'"
                        :wallet="wallet"
                        @back="openSection('portfolio')"
                        @buy="openSection('buy')"
                        @gas="openSection('gas')"
                        @otc="
                            otcPrefill = null;
                            openSection('otc');
                        "
                        @wrap="openWrap('wrap', 'cyberia')"
                        @torrent="openNftPlace('torrent', 'more')"
                        @dao="openSection('dao')"
                        @preferences="openSection('preferences')"
                        @place="openPlace($event, 'more')"
                    />

                    <WalletMarkets
                        v-else-if="section === 'markets'"
                        :wallet="wallet"
                        :prices="prices"
                        :token-prices="tokenPrices"
                        @back="openSection('portfolio')"
                        @open="openChart"
                    />

                    <!--
                      Shares, held by a broker and represented on a chain we do
                      not run. Listed here because the wallet already signs on
                      that chain and the pools that trade them are already the
                      ones its swap screen quotes.
                    -->
                    <WalletStocks
                        v-else-if="section === 'stocks'"
                        :wallet="wallet"
                        @back="openSection('portfolio')"
                        @trade="openSwapContract($event, 'robinhood')"
                    />

                    <WalletChart
                        v-else-if="section === 'chart' && chartMarket"
                        :market="chartMarket"
                        :scheme="scheme"
                        :price="
                            chartMarket.address
                                ? (tokenPrices[chartMarket.chain]?.[
                                      chartMarket.address.toLowerCase()
                                  ] ?? null)
                                : (prices[chartMarket.chain] ?? null)
                        "
                        @back="openSection('markets')"
                        @swap="openSwap()"
                    />

                    <WalletToken
                        v-else-if="section === 'token' && tokenContract"
                        :wallet="wallet"
                        :chain="chain"
                        :address="tokenContract"
                        :prices="tokenPrices[chain] ?? {}"
                        @back="openSection(tokenOrigin)"
                        @send="openSend"
                        @swap="openSwap"
                        @otc="openOtcFor"
                        @unwrap="openWrap('unwrap')"
                        @hidden="openSection(tokenOrigin)"
                    />

                    <!--
                      Sponsored fees as a place, not only as the offer that
                      appears mid-transaction: what the station is, and why it
                      said no, are questions asked when nobody is signing.
                    -->
                    <!--
                      Fixed-price offers wallet to wallet: the trade a pool
                      would price against itself.
                    -->
                    <WalletOtc
                        v-else-if="section === 'otc'"
                        :key="
                            otcPrefill
                                ? `${otcPrefill.chain}:${otcPrefill.sell}`
                                : 'otc'
                        "
                        :wallet="wallet"
                        :prefill="otcPrefill"
                        @back="openSection('more')"
                        @discuss="openChatWith"
                    />

                    <WalletGasStation
                        v-else-if="section === 'gas'"
                        :wallet="wallet"
                        :prices="prices"
                        @back="openSection('more')"
                    />

                    <!--
                      The directory of what is on this chain — and the plain
                      answer to what a page can and cannot ask a wallet for.
                    -->
                    <WalletBrowse
                        v-else-if="section === 'browse'"
                        :key="browseInitial ?? 'browse'"
                        :wallet="wallet"
                        :initial="browseInitial"
                        @domains="openDomains"
                        @swap="openSwap()"
                        @earn="openSection('earn')"
                        @launchpad="openSection('launchpad')"
                        @dao="openSection('dao')"
                        @bridge="openSection('bridge')"
                    />

                    <!--
                      Leaving the chain: one transfer signed here, one payout
                      made there, and nothing in between that can be undone.
                    -->
                    <WalletBridge
                        v-else-if="section === 'bridge'"
                        :wallet="wallet"
                        :config="props.bridge"
                        :prices="prices"
                        @back="openSection('portfolio')"
                    />

                    <!--
                      Where the first coins come from, for somebody holding a
                      card and nothing else. A provider sells them and settles
                      to this wallet's own address; nothing here touches a card
                      or holds the money, and the screen says both.
                    -->
                    <WalletBuy
                        v-else-if="section === 'buy'"
                        :wallet="wallet"
                        @back="openSection('more')"
                        @crosschain="openSection('crosschain')"
                    />

                    <!--
                      The other kind of swap: one this chain has no liquidity
                      for, routed by somebody who does, for a fee that is in
                      the quote before anything is signed.
                    -->
                    <WalletSideShift
                        v-else-if="section === 'sideshift'"
                        @back="openSection('portfolio')"
                    />

                    <WalletCrossSwap
                        @sideshift="openSection('sideshift')"
                        v-else-if="section === 'crosschain'"
                        :wallet="wallet"
                        :chain="chain"
                        @back="openSection('portfolio')"
                        @networks="openSection('networks')"
                    />

                    <!--
                      What today pays. The one wallet screen whose subject is
                      an account rather than an address: experience belongs to
                      a person, so the screen says so and offers the wallet's
                      own key as the proof instead of drawing an empty score.
                    -->
                    <WalletDaily
                        v-else-if="section === 'daily'"
                        :wallet="wallet"
                        @back="openSection(dailyFrom)"
                        @gas="openSection('gas')"
                        @go="openQuest"
                    />

                    <!--
                      Invite friends: a share of the fee Cyberia collected
                      from them. An account screen like the daily board — a
                      referral links two people, not two keys.
                    -->
                    <WalletInvite
                        v-else-if="section === 'invite'"
                        :wallet="wallet"
                        @back="openSection('portfolio')"
                    />

                    <!--
                      A pool position is not a balance: it is money at work,
                      with its own risk and its own unclaimed half.
                    -->
                    <WalletEarn
                        v-else-if="section === 'earn'"
                        :wallet="wallet"
                        :chain="chain"
                        :prices="prices"
                        @back="openSection('portfolio')"
                        @liquidity="openSection('liquidity')"
                    />

                    <!--
                      And where the thing the farm stakes comes from. Adding
                      liquidity was a link to the site until now, which made
                      the farm a screen about a position this wallet offered
                      no way of making.
                    -->
                    <WalletLiquidity
                        v-else-if="section === 'liquidity'"
                        :wallet="wallet"
                        :chain="chain"
                        :prices="prices"
                        :token-prices="tokenPrices"
                        @back="openSection('portfolio')"
                        @earn="openSection('earn')"
                    />

                    <WalletAnalytics
                        v-else-if="section === 'analytics'"
                        :wallet="wallet"
                        :prices="prices"
                        :token-prices="tokenPrices"
                        @back="openSection('portfolio')"
                    />

                    <!--
                      Which of the shipped networks are on. A hundred and
                      twenty accounts the seed already derives, and the switch
                      is about what the portfolio reads, never about keys.
                    -->
                    <WalletNetworks
                        v-else-if="section === 'networks'"
                        :wallet="wallet"
                        @back="openSection('preferences')"
                        @add-network="overlay = 'addNetwork'"
                        @open="openChain"
                    />

                    <WalletNetworkDetail
                        v-else-if="section === 'network'"
                        :wallet="wallet"
                        :chain="chain"
                        :prices="prices"
                        :token-prices="tokenPrices"
                        @back="openSection('portfolio')"
                        @send="openSend"
                        @swap="openSwap()"
                        @receive="overlay = 'receive'"
                        @wrap="openWrap()"
                        @open-token="openToken(chain, $event)"
                    />

                    <WalletFeed
                        v-else-if="section === 'feed'"
                        :wallet="wallet"
                        :authenticated="authenticated"
                        @profile="openProfile"
                        @message="openChatWith"
                        @signed-in="router.reload({ only: ['auth'] })"
                        @buy="(contract) => openSwapContract(contract)"
                        @dao="openSection('dao')"
                    />

                    <WalletProfile
                        v-else-if="section === 'profile'"
                        :wallet="wallet"
                        :address="profileAddress"
                        :can-send="!socialOnly()"
                        @back="openSection('feed')"
                        @send="openSendTo"
                    />

                    <WalletLaunchpad
                        v-else-if="section === 'launchpad'"
                        :wallet="wallet"
                        :prices="prices"
                        :initial-chain-id="launchpadChainId"
                        @swap="openSwapContract"
                        @domains="openDomains(null)"
                        @dao="openSection('dao')"
                        @homepage="openWorkshop($event, 'launchpad')"
                    />

                    <WalletDao v-else-if="section === 'dao'" :wallet="wallet" />

                    <!--
                      One tab for the things that are not balances: what this
                      account owns, where a file can be published, and how a
                      file gets here in the first place.
                    -->
                    <WalletNft
                        v-else-if="section === 'nft'"
                        :wallet="wallet"
                        @mint="openMint(null)"
                        @ipfs="openNftPlace('ipfs', 'nft')"
                        @torrents="openNftPlace('torrent', 'nft')"
                        @tracker="openNftPlace('tracker', 'nft')"
                        @domains="openDomains(null)"
                        @shop="openSection('shop')"
                    />

                    <!--
                      Digital goods through escrow: keys, subscriptions,
                      accounts, domains, hosting, AI credits.
                    -->
                    <WalletShop
                        v-else-if="section === 'shop' && !hiddenInStore('shop')"
                        :wallet="wallet"
                    />

                    <!--
                      Names as NFTs, in .cyber and in every zone a launchpad
                      token opened — and what each of them points at.
                    -->
                    <WalletDomains
                        v-else-if="section === 'domains'"
                        :key="domainsInitial ?? 'domains'"
                        :wallet="wallet"
                        :ipfs="props.ipfs"
                        :initial="domainsInitial"
                        @browse="openBrowse"
                        @launchpad="openSection('launchpad')"
                        @swap="(contract) => openSwapContract(contract)"
                    />

                    <WalletNftMint
                        v-else-if="section === 'nftMint'"
                        :wallet="wallet"
                        :ipfs="props.ipfs"
                        :preset="mintPreset"
                        @back="openSection('nft')"
                        @minted="load()"
                    />

                    <WalletIpfs
                        v-else-if="section === 'ipfs'"
                        :ipfs="props.ipfs"
                        @back="openSection(nftPlaceFrom)"
                        @mint="openMint"
                    />

                    <WalletTorrent
                        v-else-if="section === 'torrent'"
                        @back="openSection(nftPlaceFrom)"
                        @mint="openMint"
                    />

                    <!--
                      The tracker: releases that exist because somebody minted
                      them. Reading needs nothing; publishing is a mint, and
                      making the torrent in the first place needs the desktop
                      shell — each of those is said on the screen that needs it.
                    -->
                    <WalletTracker
                        v-else-if="section === 'tracker'"
                        :address="
                            wallet.accounts.value.find(
                                (account) => account.family === 'evm',
                            )?.address ?? null
                        "
                        @back="openSection(nftPlaceFrom)"
                        @publish="openSection('trackerPublish')"
                        @play="openPlayer"
                    />

                    <WalletTrackerPublish
                        v-else-if="section === 'trackerPublish'"
                        :wallet="wallet"
                        :ipfs="props.ipfs"
                        @back="openSection('tracker')"
                    />

                    <WalletPlayer
                        v-else-if="section === 'player'"
                        :tracks="playerQueue.tracks"
                        :heading="playerQueue.heading"
                        :poster="playerQueue.poster"
                        :can-open-externally="canStream(torrentBridge())"
                        @back="openSection('tracker')"
                        @open-externally="playExternally"
                    />

                    <WalletLain
                        v-else-if="section === 'lain'"
                        :wallet="wallet"
                        :config="props.lain"
                    />

                    <!--
                      Where the requests go, which is the half of privacy a
                      local key does not cover on its own.
                    -->
                    <WalletProxy
                        v-else-if="section === 'proxy'"
                        :wallet="wallet"
                        @back="openSection('preferences')"
                    />

                    <!--
                      The layers under Settings: progress, strange switches,
                      a terminal, and at the bottom the gallery. Nothing above
                      Settings shows any of it.
                    -->
                    <WalletDeveloper
                        v-else-if="section === 'developer'"
                        :wallet="wallet"
                        @back="openSection('preferences')"
                        @experiments="openSection('experiments')"
                        @daily="openDaily('developer')"
                    />

                    <WalletExperiments
                        v-else-if="section === 'experiments'"
                        :wallet="wallet"
                        @back="openSection('developer')"
                        @gallery="openSection('gallery')"
                        @underground="openSection('underground')"
                    />

                    <WalletGallery
                        v-else-if="section === 'gallery'"
                        :wallet="wallet"
                        :ipfs="props.ipfs"
                        @back="openSection('experiments')"
                        @mint="openMint"
                        @underground="openSection('underground')"
                    />

                    <!--
                      Below the gallery: the launchpad's homepages (08), the
                      workshop that builds them (09) and the bottom (13).
                    -->
                    <WalletUnderground
                        v-else-if="section === 'underground'"
                        :wallet="wallet"
                        @back="openSection('gallery')"
                        @workshop="openWorkshop($event, 'underground')"
                        @doctrine="openSection('doctrine')"
                    />

                    <WalletWorkshop
                        v-else-if="section === 'workshop'"
                        :key="workshopPreset ?? 'workshop'"
                        :wallet="wallet"
                        :preset="workshopPreset"
                        @back="openSection(workshopFrom)"
                        @launchpad="openSection('launchpad')"
                    />

                    <WalletDoctrine
                        v-else-if="section === 'doctrine'"
                        :wallet="wallet"
                        @back="openSection('underground')"
                        @workshop="openWorkshop(null, 'doctrine')"
                    />

                    <!-- Cyberia 2.0's own panel, under Settings beside Networks. -->
                    <WalletChainControl
                        v-else-if="section === 'chain'"
                        :wallet="wallet"
                        @back="openSection('preferences')"
                    />

                    <WalletTokenAdmin
                        v-else-if="section === 'tokenAdmin'"
                        :wallet="wallet"
                        @back="openSection('preferences')"
                        @launchpad="openLaunchpadOn(CYBERIA_FUJI_CHAIN_ID)"
                    />

                    <WalletPreferences
                        v-else-if="section === 'preferences'"
                        :wallet="wallet"
                        :authenticated="authenticated"
                        :profile-address="signedInAddress"
                        @restored="load()"
                        @security="openSection('security')"
                        @accounts="openSection('accounts')"
                        @networks="openSection('networks')"
                        @chain="openSection('chain')"
                        @token-admin="openSection('tokenAdmin')"
                        @proxy="openSection('proxy')"
                        @developer="openSection('developer')"
                        @back="openSection('portfolio')"
                    />

                    <WalletSecurity
                        v-else
                        :wallet="wallet"
                        @locked="section = 'portfolio'"
                        @back="openSection('preferences')"
                        @forgotten="
                            restoring = false;
                            section = 'portfolio';
                        "
                    />
                </div>

                <!-- Mobile tab bar -->
                <nav v-if="stage === 'app'" class="cw-tabs">
                    <button
                        v-for="entry in tabs"
                        :key="entry.id"
                        type="button"
                        class="cw-tab"
                        :aria-current="
                            activeTab === entry.id && overlay === null
                                ? 'page'
                                : undefined
                        "
                        @click="openSection(entry.id)"
                    >
                        <component
                            :is="entry.icon"
                            class="cw-tab-icon"
                            :size="18"
                            :stroke-width="1.6"
                            aria-hidden="true"
                        />
                        <span class="cw-tab-label">{{ entry.label() }}</span>
                        <!--
                          Over the corner rather than beside the label: at 65px
                          a tab has no room for a second word, and a count that
                          pushed the label would be the one thing on this bar
                          that changes width while you read it.
                        -->
                        <span
                            v-if="entry.id === 'chat' && unread > 0"
                            class="cw-badge cw-tab-badge"
                            >{{ unread }}</span
                        >
                    </button>
                </nav>
            </div>

            <!-- Desktop composer column -->
            <aside v-if="stage === 'app' && asideOverlay" class="cw-aside">
                <WalletSend
                    v-if="asideOverlay === 'send'"
                    :wallet="wallet"
                    :chain="chain"
                    :prices="prices"
                    :token-prices="tokenPrices"
                    :token="sendToken"
                    :recipient="sendRecipient"
                    @back="overlay = null"
                    @pick="chain = $event"
                    @sent="load()"
                    @add-network="openSection('networks')"
                />
                <WalletReceive
                    v-else
                    :wallet="wallet"
                    :chain="chain"
                    :monero-payout-address="props.moneroPayoutAddress"
                    :payout-saved="payoutSaved"
                    :authenticated="authenticated"
                    @back="overlay = null"
                    @pick="chain = $event"
                    @use-payout="useForPayouts"
                    @add-network="openSection('networks')"
                />
            </aside>

            <div class="cw-raster" aria-hidden="true"></div>
            <div class="cw-scan" aria-hidden="true"></div>
            <WalletExperimentsLayer v-if="experiments.anyOn.value" />
            <QrScanner
                v-if="scanOpen"
                @detected="takeScanned"
                @close="scanOpen = false"
            />
            <p
                v-if="scanRefused"
                class="cw-note cw-note-warn"
                role="status"
                style="
                    position: fixed;
                    left: 16px;
                    right: 16px;
                    bottom: calc(16px + env(safe-area-inset-bottom));
                    z-index: 70;
                "
                @click="scanRefused = false"
            >
                <span>{{ t('qrNotAddress') }}</span>
            </p>
        </div>
    </div>
</template>

<style src="../../css/wallet.css"></style>
