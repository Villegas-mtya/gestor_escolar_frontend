<template>

<MainLayout>

<div class="grades-page">

  <!-- encabezado superior -->
  <div class="top-bar">

    <div class="title">
      Calificaciones
    </div>

    <div class="student">
      Nombre alumno Apellido alumno
    </div>

  </div>

  <!-- selector de periodo -->
  <div class="period">

    <span>Periodo:</span>

    <select v-model="period">
      <option>Actual</option>
      <option>Anterior</option>
    </select>

  </div>

  <!-- grid de materias -->
  <div class="grades-grid">

    <div
      class="grade-card"
      v-for="n in 6"
      :key="n"
    >

      <div class="info">
        <div class="subject">
          Materia {{n}}
        </div>

        <div class="faltas">
          Faltas: 0/0
        </div>
      </div>

      <div class="score">
        000
      </div>

    </div>

  </div>

</div>

</MainLayout>

</template>

<script setup>
import { ref } from "vue"
import MainLayout from "../layouts/MainLayout.vue"

const period = ref("Actual")
</script>

<style scoped>

.grades-page{
  width:100%;
}

/* barra superior */

.top-bar{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:30px;
}

.title{
  font-size:26px;
  font-weight:600;
}

.student{
  font-size:14px;
}

/* periodo */

.period{
  display:flex;
  align-items:center;
  gap:15px;
  margin-bottom:30px;
}

select{
  padding:5px 10px;
}

/* grid */

.grades-grid{
  display:grid;
  grid-template-columns: 1fr 1fr;
  gap:25px 40px;
}

/* tarjeta */

.grade-card{
  background:#d6d6d6;
  padding:18px;
  display:flex;
  justify-content:space-between;
  align-items:center;

  transition: box-shadow 0.15s ease;
}

.grade-card:hover{
  box-shadow:0px 6px 14px rgba(0,0,0,0.2);
}

.subject{
  font-size:18px;
}

.faltas{
  font-size:12px;
}

.score{
  font-size:20px;
  font-weight:600;
}

</style>