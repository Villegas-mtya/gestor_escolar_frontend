<template>
  <div class="page">

    <h1 class="title">Gestor Escolar</h1>

    <div class="login-card">

      <img class="logo" src="/Gus.jpeg" alt="logo"/>

      <h2>Inicia sesion</h2>

      <label>Correo Electronico</label>
      <input
        type="email"
        v-model="email"
        placeholder="******"
      />

      <label>Contraseña</label>
      <input
        type="password"
        v-model="password"
        placeholder="******"
      />

      <button @click="login">
        Iniciar
      </button>

      <div class="links">
        <a href="#">Olvidé mi contraseña</a>
        <a href="#">Registrarse</a>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const email = ref("")
const password = ref("")

const router = useRouter()

function login(){

  // aquí después irá la validación con backend

  router.push("/home")

}
</script>

<style scoped>

.page{
  position:fixed;
  top:0;
  left:0;
  width:100vw;
  height:100vh;

  background:#e5e5e5;

  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:flex-start;

  padding-top:30px;
}

.title{
  font-size:40px;
  font-weight:700;
  margin-bottom:20px;
}

.login-card{
  background:#d8d1c7;
  padding:40px;
  border-radius:6px;
  width:500px;
  display:flex;
  flex-direction:column;
}

.logo{
  width:120px;
  margin:0 auto 20px auto;
}

h2{
  margin-bottom:10px;
}

label{
  margin-top:15px;
  font-size:14px;
}

input{
  padding:12px;
  border:none;
  border-radius:4px;
  margin-top:5px;
  background:#c7c7c7;
}

button{
  margin-top:20px;
  padding:12px;
  border:none;
  background:#1f1f1f;
  color:white;
  border-radius:4px;
  font-size:16px;
  cursor:pointer;
}

.links{
  display:flex;
  justify-content:space-between;
  margin-top:15px;
  font-size:14px;
}

.links a{
  text-decoration:none;
  color:#333;
}

</style>