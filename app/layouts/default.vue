<script setup lang='ts'>

const storeApartments = useApartments();

</script>
<template>
  <div class="page x-center">
    <slot></slot>

    <div v-show="storeApartments.load" class="page__loader"> <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'>
        <rect fill='#000000' stroke='#000000' stroke-width='11' width='30' height='30' x='25' y='85'>
          <animate attributeName='opacity' calcMode='spline' dur='2' values='1;0;1;' keySplines='.5 0 .5 1;.5 0 .5 1'
            repeatCount='indefinite' begin='-.4'></animate>
        </rect>
        <rect fill='#000000' stroke='#000000' stroke-width='11' width='30' height='30' x='85' y='85'>
          <animate attributeName='opacity' calcMode='spline' dur='2' values='1;0;1;' keySplines='.5 0 .5 1;.5 0 .5 1'
            repeatCount='indefinite' begin='-.2'></animate>
        </rect>
        <rect fill='#000000' stroke='#000000' stroke-width='11' width='30' height='30' x='145' y='85'>
          <animate attributeName='opacity' calcMode='spline' dur='2' values='1;0;1;' keySplines='.5 0 .5 1;.5 0 .5 1'
            repeatCount='indefinite' begin='0'></animate>
        </rect>
      </svg></div>

  </div>


</template>
<style lang="scss" scoped>

.page {
  max-width: 1440px;
  width: 100%;
  padding: 96px 80px;

&__loader {
  top: 100px;
  position: fixed;
  z-index: 100;
  left:50%;
  width: 300px;
  height: 300px;
  transform: translateX(-50%);
  @media (max-width:700px) {
    width: 200px;
  height:  200px;
  }
}

  @media (max-width:1400px) {
    padding: 48px 54px;
  }

  @media (max-width:959px) {
    padding: 48px 20px;
  }
}

</style>