# Pong Intervenido

Pong con niebla de guerra y ondas sonoras.

## Ejecutar

Abrir `index.html` directamente.

No requiere servidor local porque el proyecto no usa módulos ES ni imports.

## Controles

- Jugador 1: W / S
- Jugador 2: Flecha arriba / Flecha abajo
- R: reiniciar después de terminar

## Ajustes visuales

- Score siempre visible
- Paletas siempre visibles
- Halo gradiente alrededor de cada paleta, sin borde circular marcado
- Pelota aparece y desaparece gradualmente al entrar/salir del campo de visión
- Paletas con puntas redondeadas
- Niebla más clara y localizada
- Soundwave chica, apenas más grande que pelota

## Reglas

- Juego arranca automático
- Puntajes inician en 0
- Pelota inicia en centro con ángulo aleatorio
- Gana quien llega a 10
- Pelota acelera por rebote
- Al anotar punto, velocidad vuelve a base
- Niebla tapa mapa
- Pelota solo visible cerca de paletas
- Cada choque genera onda circular sonora
