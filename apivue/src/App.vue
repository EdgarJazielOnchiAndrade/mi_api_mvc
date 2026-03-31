<template>
  <div>
    <h1>Mis Tareas</h1>
    <p>Total: {{ tareas.length }}</p>

    <form @submit.prevent="agregarTarea">
      <input v-model="nuevaTarea" placeholder="Nueva tarea" required>
      <button type="submit">Agregar</button>
    </form>

    <ul>
      <li v-for="t in tareas" :key="t.id">{{ t.titulo }}</li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      tareas: [],
      nuevaTarea: ''
    }
  },
  mounted() {
    console.log('Intentando conectar al backend...')
    fetch('/api/tareas')
      .then(res => res.json())
      .then(data => {
        console.log('Datos recibidos:', data)
        this.tareas = data
      })
      .catch(err => {
        console.error('Error:', err)
      })
  },
  methods: {
    async agregarTarea() {
      try {
        const response = await fetch('/api/tareas', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            titulo: this.nuevaTarea,
            completada: false
          })
        })

        if (response.ok) {
          const tareaCreada = await response.json()
          this.tareas.push(tareaCreada)
          this.nuevaTarea = ''
        } else {
          console.error('No se pudo agregar la tarea')
        }
      } catch (err) {
        console.error('Error:', err)
      }
    }
  }
}
</script>