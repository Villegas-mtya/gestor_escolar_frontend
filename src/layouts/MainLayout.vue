<template>

<div class="layout">

  <Sidebar/>

  <div class="content">

    <div class="page">
      <slot/>
    </div>

  </div>

</div>

</template>

<script setup>
import Sidebar from "../components/sidebar.vue"
</script>

<style scoped>

.layout{
  display:flex;
  height:100vh;
  width:100vw;
}

.content{
  flex:1;
  display:flex;
  flex-direction:column;
  background:#eeeeee;
}

.header{
  background:#cfcfcf;
  padding:20px;
  flex-shrink:0;
}

.page{
  flex:1;
  padding:30px;
}

</style>