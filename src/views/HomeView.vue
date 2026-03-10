<template>

<MainLayout>

<div class="grid">

  <button
    class="card"
    v-for="n in 6"
    :key="n"
  >

    <div class="image"></div>

    <div class="title">
      Materia {{n}}
    </div>

  </button>

</div>

</MainLayout>

</template>

<script setup>
import MainLayout from "../layouts/MainLayout.vue"
</script>

<style scoped>

.grid{
  display:grid;
  grid-template-columns: repeat(3, 1fr);
  gap:40px;
}

/* tarjeta completa como botón */

.card{
  border:none;
  padding:0;
  text-align:left;
  background:white;
  cursor:pointer;

  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
}

/* animación hover */

.card:hover{
  transform: translateY(-4px);
  box-shadow: 0px 8px 18px rgba(0,0,0,0.2);
}

.image{
  height:160px;
  background:#c8c8c8;
}

.title{
  padding:12px;
  background:#e3e3e3;
}

</style>