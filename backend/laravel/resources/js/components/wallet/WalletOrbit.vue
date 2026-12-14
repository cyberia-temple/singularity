<script setup lang="ts">
defineProps<{ from: string; to: string }>();
</script>
<template>
    <div class="orbit" aria-hidden="true">
        <div v-for="(label, i) in [from, to]" :key="i" class="world">
            <div class="sphere">
                <i
                    v-for="n in 12"
                    :key="n"
                    :style="{ transform: 'rotateY(' + n * 15 + 'deg)' }"
                ></i>
            </div>
            <strong>{{ label }}</strong>
        </div>
        <div class="beam"></div>
    </div>
</template>
<style scoped>
.orbit {
    display: flex;
    position: relative;
    justify-content: space-around;
    overflow: hidden;
    padding: 18px 0 12px;
    border-radius: 16px;
    background: radial-gradient(ellipse at bottom, #19253e, #090912 80%);
    color: #92fbea;
    font: 12px monospace;
}
.world {
    width: 45%;
    text-align: center;
    perspective: 400px;
}
.world:nth-child(2) {
    color: #c6a2ff;
}
.sphere,
i {
    border-radius: 50%;
    transform-style: preserve-3d;
}
.sphere {
    width: 72px;
    height: 72px;
    margin: 0 auto 13px;
    animation: spin 14s linear infinite;
    background: radial-gradient(circle at 30% 20%, #ffffff32, transparent);
    box-shadow: 0 0 28px -12px currentColor;
}
i {
    position: absolute;
    inset: 0;
    border: 1px solid;
    opacity: 0.62;
}
.beam {
    position: absolute;
    top: 54px;
    width: calc(50% - 88px);
    height: 1px;
    background: linear-gradient(90deg, #92fbea, #c6a2ff);
}
.beam:after {
    content: '›';
    position: absolute;
    right: 0;
    top: -12px;
    font-size: 20px;
}
@keyframes spin {
    from {
        transform: rotateZ(22deg) rotateX(-20deg) rotateY(0);
    }
    to {
        transform: rotateZ(22deg) rotateX(-20deg) rotateY(360deg);
    }
}
@media (prefers-reduced-motion: reduce) {
    .sphere {
        animation: none;
        transform: rotateX(-20deg);
    }
}
</style>
