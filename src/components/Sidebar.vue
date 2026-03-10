<template>

<div class="sidebar">

  <div class="icon" @click="$router.push('/Home')">
    🏠
  </div>

  <div class="icon">
    ⬛
  </div>

  <div class="icon" @click="$router.push('/grades')">
    📄
  </div>

  <div class="icon">
    📅
  </div>

</div>

</template>

<style scoped>

.sidebar{
  width:70px;
  background:#d9d9d9;
  height:100%;
  display:flex;
  flex-direction:column;
  align-items:center;
  padding-top:20px;
  gap:25px;
}

.icon{
  font-size:24px;
  cursor:pointer;
}

</style>