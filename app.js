/* Los 40 de María Teresa: concurso tipo Furor + bingo musical.
   Una sola lógica para las tres páginas (presentador, pantalla y móviles).
   Con config.js rellenado usa Firebase; si no, funciona en "modo local" (solo este ordenador). */
(function(){
'use strict';
var PAGE = window.FUROR_PAGE || 'guest';
var JOIN_URL = 'https://rortegalola.github.io/los40deturu/';
var QR_SRC = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0nMS4wJyBlbmNvZGluZz0nVVRGLTgnPz4KPHN2ZyB3aWR0aD0iMzNtbSIgaGVpZ2h0PSIzM21tIiB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCAzMyAzMyIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCBmaWxsPSJ3aGl0ZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIvPjxwYXRoIGQ9Ik0yLDJIM1YzSDJ6TTMsMkg0VjNIM3pNNCwySDVWM0g0ek01LDJINlYzSDV6TTYsMkg3VjNINnpNNywySDhWM0g3ek04LDJIOVYzSDh6TTEzLDJIMTRWM0gxM3pNMTQsMkgxNVYzSDE0ek0xNiwySDE3VjNIMTZ6TTE3LDJIMThWM0gxN3pNMjEsMkgyMlYzSDIxek0yNCwySDI1VjNIMjR6TTI1LDJIMjZWM0gyNXpNMjYsMkgyN1YzSDI2ek0yNywySDI4VjNIMjd6TTI4LDJIMjlWM0gyOHpNMjksMkgzMFYzSDI5ek0zMCwySDMxVjNIMzB6TTIsM0gzVjRIMnpNOCwzSDlWNEg4ek0xMSwzSDEyVjRIMTF6TTEyLDNIMTNWNEgxMnpNMTMsM0gxNFY0SDEzek0xNiwzSDE3VjRIMTZ6TTE3LDNIMThWNEgxN3pNMTgsM0gxOVY0SDE4ek0xOSwzSDIwVjRIMTl6TTIwLDNIMjFWNEgyMHpNMjIsM0gyM1Y0SDIyek0yNCwzSDI1VjRIMjR6TTMwLDNIMzFWNEgzMHpNMiw0SDNWNUgyek00LDRINVY1SDR6TTUsNEg2VjVINXpNNiw0SDdWNUg2ek04LDRIOVY1SDh6TTEyLDRIMTNWNUgxMnpNMTMsNEgxNFY1SDEzek0xNCw0SDE1VjVIMTR6TTE2LDRIMTdWNUgxNnpNMTksNEgyMFY1SDE5ek0yMCw0SDIxVjVIMjB6TTI0LDRIMjVWNUgyNHpNMjYsNEgyN1Y1SDI2ek0yNyw0SDI4VjVIMjd6TTI4LDRIMjlWNUgyOHpNMzAsNEgzMVY1SDMwek0yLDVIM1Y2SDJ6TTQsNUg1VjZINHpNNSw1SDZWNkg1ek02LDVIN1Y2SDZ6TTgsNUg5VjZIOHpNMTEsNUgxMlY2SDExek0xNiw1SDE3VjZIMTZ6TTE3LDVIMThWNkgxN3pNMjAsNUgyMVY2SDIwek0yNCw1SDI1VjZIMjR6TTI2LDVIMjdWNkgyNnpNMjcsNUgyOFY2SDI3ek0yOCw1SDI5VjZIMjh6TTMwLDVIMzFWNkgzMHpNMiw2SDNWN0gyek00LDZINVY3SDR6TTUsNkg2VjdINXpNNiw2SDdWN0g2ek04LDZIOVY3SDh6TTExLDZIMTJWN0gxMXpNMTQsNkgxNVY3SDE0ek0xNSw2SDE2VjdIMTV6TTE3LDZIMThWN0gxN3pNMTgsNkgxOVY3SDE4ek0xOSw2SDIwVjdIMTl6TTIwLDZIMjFWN0gyMHpNMjQsNkgyNVY3SDI0ek0yNiw2SDI3VjdIMjZ6TTI3LDZIMjhWN0gyN3pNMjgsNkgyOVY3SDI4ek0zMCw2SDMxVjdIMzB6TTIsN0gzVjhIMnpNOCw3SDlWOEg4ek0xMCw3SDExVjhIMTB6TTExLDdIMTJWOEgxMXpNMTQsN0gxNVY4SDE0ek0xNSw3SDE2VjhIMTV6TTE3LDdIMThWOEgxN3pNMjEsN0gyMlY4SDIxek0yNCw3SDI1VjhIMjR6TTMwLDdIMzFWOEgzMHpNMiw4SDNWOUgyek0zLDhINFY5SDN6TTQsOEg1VjlINHpNNSw4SDZWOUg1ek02LDhIN1Y5SDZ6TTcsOEg4VjlIN3pNOCw4SDlWOUg4ek0xMCw4SDExVjlIMTB6TTEyLDhIMTNWOUgxMnpNMTQsOEgxNVY5SDE0ek0xNiw4SDE3VjlIMTZ6TTE4LDhIMTlWOUgxOHpNMjAsOEgyMVY5SDIwek0yMiw4SDIzVjlIMjJ6TTI0LDhIMjVWOUgyNHpNMjUsOEgyNlY5SDI1ek0yNiw4SDI3VjlIMjZ6TTI3LDhIMjhWOUgyN3pNMjgsOEgyOVY5SDI4ek0yOSw4SDMwVjlIMjl6TTMwLDhIMzFWOUgzMHpNMTEsOUgxMlYxMEgxMXpNMTMsOUgxNFYxMEgxM3pNMTQsOUgxNVYxMEgxNHpNMTcsOUgxOFYxMEgxN3pNMTgsOUgxOVYxMEgxOHpNMTksOUgyMFYxMEgxOXpNMjEsOUgyMlYxMEgyMXpNMjIsOUgyM1YxMEgyMnpNMiwxMEgzVjExSDJ6TTUsMTBINlYxMUg1ek03LDEwSDhWMTFIN3pNOCwxMEg5VjExSDh6TTEwLDEwSDExVjExSDEwek0xMywxMEgxNFYxMUgxM3pNMTQsMTBIMTVWMTFIMTR6TTE1LDEwSDE2VjExSDE1ek0xNiwxMEgxN1YxMUgxNnpNMjMsMTBIMjRWMTFIMjN6TTI1LDEwSDI2VjExSDI1ek0yLDExSDNWMTJIMnpNNCwxMUg1VjEySDR6TTYsMTFIN1YxMkg2ek05LDExSDEwVjEySDl6TTE1LDExSDE2VjEySDE1ek0xNiwxMUgxN1YxMkgxNnpNMTksMTFIMjBWMTJIMTl6TTIwLDExSDIxVjEySDIwek0yMiwxMUgyM1YxMkgyMnpNMjMsMTFIMjRWMTJIMjN6TTI0LDExSDI1VjEySDI0ek0yNywxMUgyOFYxMkgyN3pNMzAsMTFIMzFWMTJIMzB6TTIsMTJIM1YxM0gyek00LDEySDVWMTNINHpNNSwxMkg2VjEzSDV6TTcsMTJIOFYxM0g3ek04LDEySDlWMTNIOHpNMTEsMTJIMTJWMTNIMTF6TTEzLDEySDE0VjEzSDEzek0xNCwxMkgxNVYxM0gxNHpNMTUsMTJIMTZWMTNIMTV6TTIxLDEySDIyVjEzSDIxek0yMiwxMkgyM1YxM0gyMnpNMjMsMTJIMjRWMTNIMjN6TTI2LDEySDI3VjEzSDI2ek0yNywxMkgyOFYxM0gyN3pNMjgsMTJIMjlWMTNIMjh6TTI5LDEySDMwVjEzSDI5ek0yLDEzSDNWMTRIMnpNNSwxM0g2VjE0SDV6TTcsMTNIOFYxNEg3ek05LDEzSDEwVjE0SDl6TTEwLDEzSDExVjE0SDEwek0xMiwxM0gxM1YxNEgxMnpNMTMsMTNIMTRWMTRIMTN6TTE0LDEzSDE1VjE0SDE0ek0xNSwxM0gxNlYxNEgxNXpNMTcsMTNIMThWMTRIMTd6TTE4LDEzSDE5VjE0SDE4ek0yMCwxM0gyMVYxNEgyMHpNMjUsMTNIMjZWMTRIMjV6TTI4LDEzSDI5VjE0SDI4ek0yOSwxM0gzMFYxNEgyOXpNMiwxNEgzVjE1SDJ6TTQsMTRINVYxNUg0ek02LDE0SDdWMTVINnpNNywxNEg4VjE1SDd6TTgsMTRIOVYxNUg4ek0xMiwxNEgxM1YxNUgxMnpNMTQsMTRIMTVWMTVIMTR6TTE1LDE0SDE2VjE1SDE1ek0xOSwxNEgyMFYxNUgxOXpNMjEsMTRIMjJWMTVIMjF6TTIyLDE0SDIzVjE1SDIyek0yMywxNEgyNFYxNUgyM3pNMjQsMTRIMjVWMTVIMjR6TTI1LDE0SDI2VjE1SDI1ek0yNywxNEgyOFYxNUgyN3pNMjksMTRIMzBWMTVIMjl6TTMwLDE0SDMxVjE1SDMwek01LDE1SDZWMTZINXpNNywxNUg4VjE2SDd6TTksMTVIMTBWMTZIOXpNMTEsMTVIMTJWMTZIMTF6TTEzLDE1SDE0VjE2SDEzek0xNCwxNUgxNVYxNkgxNHpNMTYsMTVIMTdWMTZIMTZ6TTE4LDE1SDE5VjE2SDE4ek0xOSwxNUgyMFYxNkgxOXpNMjEsMTVIMjJWMTZIMjF6TTIzLDE1SDI0VjE2SDIzek0yLDE2SDNWMTdIMnpNMywxNkg0VjE3SDN6TTQsMTZINVYxN0g0ek03LDE2SDhWMTdIN3pNOCwxNkg5VjE3SDh6TTEyLDE2SDEzVjE3SDEyek0xMywxNkgxNFYxN0gxM3pNMTQsMTZIMTVWMTdIMTR6TTE1LDE2SDE2VjE3SDE1ek0yMCwxNkgyMVYxN0gyMHpNMjIsMTZIMjNWMTdIMjJ6TTIzLDE2SDI0VjE3SDIzek0yNCwxNkgyNVYxN0gyNHpNMjUsMTZIMjZWMTdIMjV6TTI3LDE2SDI4VjE3SDI3ek0yOCwxNkgyOVYxN0gyOHpNMjksMTZIMzBWMTdIMjl6TTMwLDE2SDMxVjE3SDMwek0yLDE3SDNWMThIMnpNNSwxN0g2VjE4SDV6TTYsMTdIN1YxOEg2ek03LDE3SDhWMThIN3pNMTAsMTdIMTFWMThIMTB6TTEzLDE3SDE0VjE4SDEzek0xNCwxN0gxNVYxOEgxNHpNMTUsMTdIMTZWMThIMTV6TTE5LDE3SDIwVjE4SDE5ek0yMSwxN0gyMlYxOEgyMXpNMjQsMTdIMjVWMThIMjR6TTI1LDE3SDI2VjE4SDI1ek0yNywxN0gyOFYxOEgyN3pNMjksMTdIMzBWMThIMjl6TTIsMThIM1YxOUgyek0zLDE4SDRWMTlIM3pNNCwxOEg1VjE5SDR6TTUsMThINlYxOUg1ek02LDE4SDdWMTlINnpNOCwxOEg5VjE5SDh6TTEzLDE4SDE0VjE5SDEzek0xOCwxOEgxOVYxOUgxOHpNMTksMThIMjBWMTlIMTl6TTIwLDE4SDIxVjE5SDIwek0yMSwxOEgyMlYxOUgyMXpNMjIsMThIMjNWMTlIMjJ6TTIzLDE4SDI0VjE5SDIzek0yNSwxOEgyNlYxOUgyNXpNMjksMThIMzBWMTlIMjl6TTMsMTlINFYyMEgzek00LDE5SDVWMjBINHpNNSwxOUg2VjIwSDV6TTYsMTlIN1YyMEg2ek05LDE5SDEwVjIwSDl6TTEwLDE5SDExVjIwSDEwek0xMSwxOUgxMlYyMEgxMXpNMTIsMTlIMTNWMjBIMTJ6TTEzLDE5SDE0VjIwSDEzek0xNCwxOUgxNVYyMEgxNHpNMTUsMTlIMTZWMjBIMTV6TTE4LDE5SDE5VjIwSDE4ek0xOSwxOUgyMFYyMEgxOXpNMjMsMTlIMjRWMjBIMjN6TTI0LDE5SDI1VjIwSDI0ek0yNSwxOUgyNlYyMEgyNXpNMjcsMTlIMjhWMjBIMjd6TTMwLDE5SDMxVjIwSDMwek0yLDIwSDNWMjFIMnpNNiwyMEg3VjIxSDZ6TTcsMjBIOFYyMUg3ek04LDIwSDlWMjFIOHpNMTAsMjBIMTFWMjFIMTB6TTExLDIwSDEyVjIxSDExek0xOSwyMEgyMFYyMUgxOXpNMjIsMjBIMjNWMjFIMjJ6TTI0LDIwSDI1VjIxSDI0ek0yNSwyMEgyNlYyMUgyNXpNMjksMjBIMzBWMjFIMjl6TTMwLDIwSDMxVjIxSDMwek01LDIxSDZWMjJINXpNNiwyMUg3VjIySDZ6TTcsMjFIOFYyMkg3ek05LDIxSDEwVjIySDl6TTEwLDIxSDExVjIySDEwek0xMSwyMUgxMlYyMkgxMXpNMTYsMjFIMTdWMjJIMTZ6TTE5LDIxSDIwVjIySDE5ek0yMiwyMUgyM1YyMkgyMnpNMjQsMjFIMjVWMjJIMjR6TTI2LDIxSDI3VjIySDI2ek0yOSwyMUgzMFYyMkgyOXpNMzAsMjFIMzFWMjJIMzB6TTIsMjJIM1YyM0gyek00LDIySDVWMjNINHpNNSwyMkg2VjIzSDV6TTcsMjJIOFYyM0g3ek04LDIySDlWMjNIOHpNOSwyMkgxMFYyM0g5ek0xMSwyMkgxMlYyM0gxMXpNMTIsMjJIMTNWMjNIMTJ6TTEzLDIySDE0VjIzSDEzek0xNCwyMkgxNVYyM0gxNHpNMTUsMjJIMTZWMjNIMTV6TTE3LDIySDE4VjIzSDE3ek0xOCwyMkgxOVYyM0gxOHpNMjEsMjJIMjJWMjNIMjF6TTIyLDIySDIzVjIzSDIyek0yMywyMkgyNFYyM0gyM3pNMjQsMjJIMjVWMjNIMjR6TTI1LDIySDI2VjIzSDI1ek0yNiwyMkgyN1YyM0gyNnpNMjgsMjJIMjlWMjNIMjh6TTEwLDIzSDExVjI0SDEwek0xMywyM0gxNFYyNEgxM3pNMTQsMjNIMTVWMjRIMTR6TTE4LDIzSDE5VjI0SDE4ek0yMSwyM0gyMlYyNEgyMXpNMjIsMjNIMjNWMjRIMjJ6TTI2LDIzSDI3VjI0SDI2ek0yOCwyM0gyOVYyNEgyOHpNMjksMjNIMzBWMjRIMjl6TTMwLDIzSDMxVjI0SDMwek0yLDI0SDNWMjVIMnpNMywyNEg0VjI1SDN6TTQsMjRINVYyNUg0ek01LDI0SDZWMjVINXpNNiwyNEg3VjI1SDZ6TTcsMjRIOFYyNUg3ek04LDI0SDlWMjVIOHpNMTMsMjRIMTRWMjVIMTN6TTE0LDI0SDE1VjI1SDE0ek0yMCwyNEgyMVYyNUgyMHpNMjIsMjRIMjNWMjVIMjJ6TTI0LDI0SDI1VjI1SDI0ek0yNiwyNEgyN1YyNUgyNnpNMjksMjRIMzBWMjVIMjl6TTIsMjVIM1YyNkgyek04LDI1SDlWMjZIOHpNMTAsMjVIMTFWMjZIMTB6TTEzLDI1SDE0VjI2SDEzek0xNCwyNUgxNVYyNkgxNHpNMTUsMjVIMTZWMjZIMTV6TTE3LDI1SDE4VjI2SDE3ek0xOCwyNUgxOVYyNkgxOHpNMjAsMjVIMjFWMjZIMjB6TTIyLDI1SDIzVjI2SDIyek0yNiwyNUgyN1YyNkgyNnpNMjcsMjVIMjhWMjZIMjd6TTI4LDI1SDI5VjI2SDI4ek0yOSwyNUgzMFYyNkgyOXpNMzAsMjVIMzFWMjZIMzB6TTIsMjZIM1YyN0gyek00LDI2SDVWMjdINHpNNSwyNkg2VjI3SDV6TTYsMjZIN1YyN0g2ek04LDI2SDlWMjdIOHpNMTQsMjZIMTVWMjdIMTR6TTE2LDI2SDE3VjI3SDE2ek0xNywyNkgxOFYyN0gxN3pNMTgsMjZIMTlWMjdIMTh6TTE5LDI2SDIwVjI3SDE5ek0yMiwyNkgyM1YyN0gyMnpNMjMsMjZIMjRWMjdIMjN6TTI0LDI2SDI1VjI3SDI0ek0yNSwyNkgyNlYyN0gyNXpNMjYsMjZIMjdWMjdIMjZ6TTIsMjdIM1YyOEgyek00LDI3SDVWMjhINHpNNSwyN0g2VjI4SDV6TTYsMjdIN1YyOEg2ek04LDI3SDlWMjhIOHpNMTAsMjdIMTFWMjhIMTB6TTExLDI3SDEyVjI4SDExek0xMywyN0gxNFYyOEgxM3pNMjEsMjdIMjJWMjhIMjF6TTIyLDI3SDIzVjI4SDIyek0yNCwyN0gyNVYyOEgyNHpNMjUsMjdIMjZWMjhIMjV6TTI2LDI3SDI3VjI4SDI2ek0yNywyN0gyOFYyOEgyN3pNMjgsMjdIMjlWMjhIMjh6TTI5LDI3SDMwVjI4SDI5ek0yLDI4SDNWMjlIMnpNNCwyOEg1VjI5SDR6TTUsMjhINlYyOUg1ek02LDI4SDdWMjlINnpNOCwyOEg5VjI5SDh6TTEzLDI4SDE0VjI5SDEzek0xNSwyOEgxNlYyOUgxNXpNMTYsMjhIMTdWMjlIMTZ6TTIxLDI4SDIyVjI5SDIxek0yMiwyOEgyM1YyOUgyMnpNMjYsMjhIMjdWMjlIMjZ6TTI3LDI4SDI4VjI5SDI3ek0yOCwyOEgyOVYyOUgyOHpNMzAsMjhIMzFWMjlIMzB6TTIsMjlIM1YzMEgyek04LDI5SDlWMzBIOHpNMTMsMjlIMTRWMzBIMTN6TTE0LDI5SDE1VjMwSDE0ek0xNSwyOUgxNlYzMEgxNXpNMTgsMjlIMTlWMzBIMTh6TTE5LDI5SDIwVjMwSDE5ek0yMCwyOUgyMVYzMEgyMHpNMjEsMjlIMjJWMzBIMjF6TTIyLDI5SDIzVjMwSDIyek0yNCwyOUgyNVYzMEgyNHpNMjUsMjlIMjZWMzBIMjV6TTI2LDI5SDI3VjMwSDI2ek0yOSwyOUgzMFYzMEgyOXpNMiwzMEgzVjMxSDJ6TTMsMzBINFYzMUgzek00LDMwSDVWMzFINHpNNSwzMEg2VjMxSDV6TTYsMzBIN1YzMUg2ek03LDMwSDhWMzFIN3pNOCwzMEg5VjMxSDh6TTEwLDMwSDExVjMxSDEwek0xMSwzMEgxMlYzMUgxMXpNMTIsMzBIMTNWMzFIMTJ6TTEzLDMwSDE0VjMxSDEzek0xNCwzMEgxNVYzMUgxNHpNMTUsMzBIMTZWMzFIMTV6TTE3LDMwSDE4VjMxSDE3ek0xOSwzMEgyMFYzMUgxOXpNMjAsMzBIMjFWMzFIMjB6TTIyLDMwSDIzVjMxSDIyek0yNiwzMEgyN1YzMUgyNnpNMjksMzBIMzBWMzFIMjl6IiBpZD0icXItcGF0aCIgZmlsbD0iIzAwMDAwMCIgZmlsbC1vcGFjaXR5PSIxIiBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZT0ibm9uZSIvPjwvc3ZnPg==';
var COLORS = ['var(--t0)','var(--t1)','var(--t2)','var(--t3)'];
var DEFAULT_NAMES = ['Gafas','Collar','Corbatas','Pulseras'];
var FIREBASE_VER = '10.12.2';

/* ---------- Las 5 pruebas: María Teresa en todas ---------- */
var ROUNDS = [
  {t:'adivina', title:'¿Qué canción es?', pts:'1 punto por acierto', hide:true,
   how:'Suena la intro. El primer equipo que pulse en el móvil responde: si acierta título y artista, se lleva el punto. María Teresa decide si vale.',
   note:'Antes de cada intro pulsa «Nueva ronda de pulsador». Cuando un equipo pulse, para la música y deja que responda. Si falla, responde el siguiente de la lista. Desvela la respuesta en pantalla al acertar.',
   steps:['Escuchad la intro que suena.','Pulsad «¡PULSA!» en el móvil lo más rápido posible.','Responde el equipo más rápido: título y artista.','Si falla, responde el siguiente equipo de la lista.'],
   items:[['Devuélveme a mi chica','Hombres G'],['Malamente','Rosalía'],['Cuando zarpa el amor','Camela'],['Tití me preguntó','Bad Bunny']]},
  {t:'dueto', fav:true, title:'Dueto con la cumpleañera', pts:'3 puntos al mejor dueto', hide:false,
   how:'Cada equipo manda a una persona a cantar con María Teresa. Ella elige el mejor dueto.',
   note:'Con 4 equipos, una estrofa o un estribillo por equipo. Usa el cronómetro de 30 s si se alarga.',
   steps:['Cada equipo elige a un cantante.','Sale al escenario y canta un trozo con María Teresa.','El resto del equipo anima: ¡también cuenta!','María Teresa da 3 puntos al mejor dueto.'],
   items:[['Completamente loca','Alejandro Sanz']]},
  {t:'letra', fav:true, title:'Sigue la letra', pts:'2 puntos por equipo que lo consiga', hide:false,
   how:'Se corta la música y el equipo tiene que seguir cantando de memoria. María Teresa decide si vale.',
   note:'Un turno por equipo: corta en un punto distinto de la canción cada vez.',
   steps:['Un equipo canta con la letra en pantalla.','De repente se corta la música.','El equipo sigue cantando de memoria.','Si lo clava, 2 puntos. Turno del siguiente equipo.'],
   items:[['Todos los besos','Los Rebujitos']]},
  {t:'baile', title:'Baila como María Teresa', pts:'3 puntos al mejor equipo', hide:false,
   how:'María Teresa marca los pasos y los equipos la copian. Ella elige al equipo que mejor lo hace.',
   note:'Que salgan todos los equipos a la vez. Pide un aplauso para cada equipo antes de que ella decida.',
   steps:['María Teresa sale a bailar y marca los pasos.','Todos los equipos la copian a la vez.','María Teresa elige al equipo que mejor baila: 3 puntos.'],
   items:[['Aserejé','Las Ketchup']]},
  {t:'final', fav:true, title:'Gran final con María Teresa', pts:'Comodín: 6 puntos', hide:false,
   how:'Todos los equipos cantan con María Teresa. Ella usa su comodín: elige un equipo y le da 6 puntos.',
   note:'El comodín puede darle la vuelta al marcador. Suma tú los puntos al equipo que elija y después anuncia el ganador con los botones del final.',
   steps:['Todos los equipos cantan con María Teresa.','¡Dadlo todo, es la última prueba!','María Teresa usa su comodín: elige un equipo.','Ese equipo gana 6 puntos… y puede cambiarlo todo.'],
   items:[['Tú y yo volvemos al amor','Mónica Naranjo']]}
];
var BINGO = {
  steps:['Abre tu cartón en el móvil.','Cuando suene una canción de tu cartón, tócala.','¿Fila o columna completa? Grita «¡Línea!».','¿Cartón completo? Grita «¡Bingo!» y enseña tu código.'],
  how:'Todos juegan con su cartón en el móvil. Escuchad, marcad y gritad «¡Línea!» o «¡Bingo!». Si suena una favorita de María Teresa, ¡todos a cantar con ella!',
  note:'Saca canciones y pídeselas al técnico. Deja sonar unos 20-30 segundos cada una. Hay premio para la primera línea y para el bingo.'
};
var POOL = [["A quién le importa", "Alaska y Dinarama"], ["...Baby One More Time", "Britney Spears"], ["Bailando", "Enrique Iglesias"], ["Bamboleo", "Gipsy Kings"], ["Billie Jean", "Michael Jackson"], ["Bulería", "David Bisbal"], ["Cadillac solitario", "Loquillo"], ["Caminando por la vida", "Melendi"], ["Colgando en tus manos", "Carlos Baute"], ["Columbia", "Quevedo"], ["Cómo hablar", "Amaral"], ["Corazón partío", "Alejandro Sanz"], ["Despacito", "Luis Fonsi"], ["Despechá", "Rosalía"], ["Don't Stop Me Now", "Queen"], ["Entre dos tierras", "Héroes del Silencio"], ["Escándalo", "Raphael"], ["Everybody", "Backstreet Boys"], ["Gasolina", "Daddy Yankee"], ["Hijo de la luna", "Mecano"], ["Hips Don't Lie", "Shakira"], ["I Wanna Dance with Somebody", "Whitney Houston"], ["I Will Survive", "Gloria Gaynor"], ["La bamba", "Ritchie Valens"], ["La bicicleta", "Carlos Vives y Shakira"], ["La flaca", "Jarabe de Palo"], ["La raja de tu falda", "Estopa"], ["La tortura", "Shakira"], ["Like a Prayer", "Madonna"], ["Livin' la vida loca", "Ricky Martin"], ["Macarena", "Los del Río"], ["Mamma Mia", "ABBA"], ["Marinero de luces", "Isabel Pantoja"], ["Me colé en una fiesta", "Mecano"], ["Mi gran noche", "Raphael"], ["Mon Amour", "Aitana"], ["Puedes contar conmigo", "La Oreja de Van Gogh"], ["Quiero tener tu presencia", "Seguridad Social"], ["Rosas", "La Oreja de Van Gogh"], ["Salomé", "Chayanne"], ["Sarandonga", "Lolita"], ["Sin ti no soy nada", "Amaral"], ["Sobreviviré", "Mónica Naranjo"], ["Soldadito marinero", "Fito y Fitipaldis"], ["Suavemente", "Elvis Crespo"], ["Torero", "Chayanne"], ["Total Eclipse of the Heart", "Bonnie Tyler"], ["TQG", "Karol G y Shakira"], ["Venecia", "Hombres G"], ["Vivir así es morir de amor", "Camilo Sesto"], ["Waka Waka", "Shakira"], ["Wannabe", "Spice Girls"], ["YMCA", "Village People"], ["Zapatillas", "El Canto del Loco"], ["★ Completamente loca", "Alejandro Sanz"], ["★ Todos los besos", "Los Rebujitos"], ["★ Tú y yo volvemos al amor", "Mónica Naranjo"]];
var SIZE = 4;

/* ---------- utilidades ---------- */
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
function clone(o){ return JSON.parse(JSON.stringify(o)); }
function toArr(v){ if(!v) return []; if(Array.isArray(v)) return v.filter(function(x){return x!=null;}); return Object.keys(v).sort(function(a,b){return a-b;}).map(function(k){return v[k];}); }
function lsGet(k){ try { return JSON.parse(localStorage.getItem(k)||'null'); } catch(e){ return null; } }
function lsSet(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
function hash(s){ var h=1779033703^s.length; for(var i=0;i<s.length;i++){ h=Math.imul(h^s.charCodeAt(i),3432918353); h=h<<13|h>>>19; } return h>>>0; }
function rng(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function cardFor(code, round){
  var idx=POOL.map(function(_,i){return i;}), r=rng(hash(String(code).toUpperCase()+'#'+round));
  for (var i=idx.length-1;i>0;i--){ var j=Math.floor(r()*(i+1)); var t=idx[i]; idx[i]=idx[j]; idx[j]=t; }
  return idx.slice(0, SIZE*SIZE);
}
function score(card, on){
  var L=0,r,c,ok;
  for(r=0;r<SIZE;r++){ok=true;for(c=0;c<SIZE;c++) if(!on(card[r*SIZE+c])) ok=false; if(ok) L++;}
  for(c=0;c<SIZE;c++){ok=true;for(r=0;r<SIZE;r++) if(!on(card[r*SIZE+c])) ok=false; if(ok) L++;}
  return {lines:L, full:card.every(on)};
}

/* ---------- estado compartido ---------- */
function defGame(){ return {cur:0, scores:[0,0,0,0], rev:{}, bingo:{round:1, called:[]}, bingoOn:false, buzzOpen:false, buzzId:0, winner:-1, timerEnd:0, locked:true}; }
function normGame(v){
  var g = Object.assign(defGame(), v||{});
  g.scores = [0,1,2,3].map(function(i){ return +(toArr(v&&v.scores)[i])||0; });
  g.rev = g.rev || {};
  g.bingo = Object.assign({round:1, called:[]}, g.bingo||{});
  g.bingo.called = toArr(g.bingo.called);
  g.cur = Math.max(0, Math.min(ROUNDS.length, +g.cur||0));
  g.winner = (g.winner>=0 && g.winner<4) ? +g.winner : -1;
  return g;
}
function normNames(v){ return [0,1,2,3].map(function(i){ var n = v && v[i]; return (typeof n==='string' && n.trim()) ? n : DEFAULT_NAMES[i]; }); }

var St = { game:normGame(null), names:DEFAULT_NAMES.slice(), mode:'', online:false, uid:'', perm:true, ready:false, buzz:[] };
St.buzzPress = function(){ return Promise.reject(new Error('local')); };
St.buzzClear = function(){ return Promise.resolve(); };
/* Pulsador: primera pulsación de cada equipo, ordenadas por la hora del servidor de Firebase */
function buzzRank(){
  var seen={}, out=[];
  St.buzz.slice().sort(function(a,b){ return a.at-b.at; }).forEach(function(b){ if(seen[b.t]==null){ seen[b.t]=1; out.push(b); } });
  return out;
}
var subs = [];
function emit(){ subs.forEach(function(f){ f(); }); }

function cfg(){ var c=window.FIREBASE_CONFIG; return (c && c.apiKey && c.databaseURL && !/PEGA/.test(c.apiKey)) ? c : null; }

function startLocal(){
  St.mode='local'; St.ready=true;
  St.game = normGame(lsGet('furor40-game')); St.names = normNames(lsGet('furor40-names'));
  var bc = null; try { bc = new BroadcastChannel('furor40'); } catch(e){}
  function reload(){ St.game = normGame(lsGet('furor40-game')); St.names = normNames(lsGet('furor40-names')); emit(); }
  if (bc) bc.onmessage = reload;
  window.addEventListener('storage', reload);
  St.setGame = function(g){ lsSet('furor40-game', g); if(bc) bc.postMessage(1); return Promise.resolve(); };
  St.setName = function(i,n){ var a=St.names.slice(); a[i]=n; lsSet('furor40-names', a); if(bc) bc.postMessage(1); St.names=a; emit(); return Promise.resolve(); };
  emit();
}
function loadScript(src){ return new Promise(function(ok,ko){ var s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=ko; document.head.appendChild(s); }); }
function startFirebase(c){
  St.mode='firebase';
  var base='https://www.gstatic.com/firebasejs/'+FIREBASE_VER+'/';
  loadScript(base+'firebase-app-compat.js')
  .then(function(){ return Promise.all([loadScript(base+'firebase-auth-compat.js'), loadScript(base+'firebase-database-compat.js')]); })
  .then(function(){
    firebase.initializeApp(c);
    var db = firebase.database(), gotGame=false, rawNull=false, initTried=false;
    function maybeInit(){ if (!initTried && PAGE==='host' && St.uid && gotGame && rawNull){ initTried=true; rawNull=false; St.setGame(defGame()); } }
    db.ref('.info/connected').on('value', function(s){ St.online=!!s.val(); emit(); });
    db.ref('game').on('value', function(s){ var v=s.val(); gotGame=true; rawNull=(v==null); St.game=normGame(v); St.ready=true; emit(); maybeInit(); });
    db.ref('names').on('value', function(s){ St.names=normNames(s.val()); emit(); });
    firebase.auth().onAuthStateChanged(function(u){ if(u){ St.uid=u.uid; emit(); maybeInit(); } });
    firebase.auth().signInAnonymously().catch(function(e){ St.authErr = (e && e.code) || 'error'; emit(); });
    St.setGame = function(g){ return db.ref('game').set(g).then(function(){ if(!St.perm){ St.perm=true; emit(); } }, function(){ if(St.perm){ St.perm=false; emit(); } }); };
    St.setName = function(i,n){ return db.ref('names/'+i).set(n); };
    db.ref('buzz').on('value', function(s){ var v=s.val()||{}; St.buzz=Object.keys(v).map(function(k){ return {uid:k, t:+v[k].t, at:+v[k].at}; }).filter(function(b){ return b.t>=0 && b.t<4 && b.at>0; }); emit(); });
    St.buzzPress = function(team){ return db.ref('buzz/'+St.uid).set({t:team, at:firebase.database.ServerValue.TIMESTAMP}); };
    St.buzzClear = function(){ return db.ref('buzz').remove(); };
  })
  .catch(function(){ St.loadErr=true; startLocal(); });
}
function start(){ var c=cfg(); if (c) startFirebase(c); else startLocal(); }

function upd(fn){ var g=clone(St.game); fn(g); St.game=normGame(g); emit(); St.setGame(St.game); }

/* ---------- piezas comunes ---------- */
var bumpTeam = -1;
function leader(){ var s=St.game.scores, m=Math.max.apply(null,s); return (m>0 && s.filter(function(x){return x===m;}).length===1) ? s.indexOf(m) : -1; }
function scoresHtml(opts){
  opts = opts||{}; var L = opts.host ? leader() : -1;
  return '<section class="scores" aria-label="Marcador">'+St.names.map(function(n,i){
    return '<div class="team'+(i===L?' lead':'')+(i===opts.mine?' mine':'')+'" style="--tc:'+COLORS[i]+'">'+
      '<div class="name">'+esc(n)+(i===opts.mine?' · tú':'')+'</div>'+
      '<div class="pts'+(bumpTeam===i?' bump':'')+'">'+St.game.scores[i]+'</div>'+
      (opts.host ? '<div class="row">'+[1,2,3,5,-1].map(function(p){ return '<button data-add="'+i+'" data-p="'+p+'" aria-label="'+(p>0?'Sumar ':'Restar ')+Math.abs(p)+' a '+esc(n)+'">'+(p>0?'+'+p:'−1')+'</button>'; }).join('')+'</div>' : '')+
    '</div>';
  }).join('')+'</section>';
}
function shown(r, j){ return !r.hide || !!St.game.rev[St.game.cur+'-'+j]; }
function itemsHtml(r, host){
  if (!r.items.length) return '';
  return '<ul class="items">'+r.items.map(function(it,j){
    var vis = shown(r,j);
    var label = (host || vis) ? '<span class="s">'+esc(it[0])+'<small>'+esc(it[1])+'</small></span>' : '<span class="s hid">'+(r.items.length>1?'Canción '+(j+1)+' · ':'')+'? ? ?</span>';
    var btn = (host && r.hide) ? '<button data-rev="'+j+'" class="'+(vis?'on':'')+'">'+(vis?'Visible en pantalla':'Desvelar en pantalla')+'</button>' : '';
    return '<li>'+label+btn+'</li>';
  }).join('')+'</ul>';
}
function stepsHtml(a){ return a&&a.length ? '<ol class="steps">'+a.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('')+'</ol>' : ''; }
function kicker(r){ return '<div class="kicker"><span class="chip">Prueba '+(St.game.cur+1)+' de '+ROUNDS.length+'</span>'+(r.fav?'<span class="chip fav">★ Favorita de María Teresa</span>':'')+'<span>'+esc(r.pts)+'</span></div>'; }
function timerHtml(){
  if (!St.game.timerEnd) return '';
  var left = Math.ceil((St.game.timerEnd - Date.now())/1000);
  if (left < -4) return '';
  left = Math.max(0,left);
  return '<div class="timer'+(left===0?' end':'')+'" role="timer"><div class="num">'+left+'</div>'+(PAGE==='host'?'<button class="big" data-act="stoptimer">Cerrar cronómetro</button>':'')+'</div>';
}
function statusPill(){
  if (St.mode==='local') return '<span class="pill warn">'+(St.loadErr?'Sin internet: modo local':'Modo local (sin Firebase)')+'</span>';
  if (St.authErr) return '<span class="pill warn">Error al conectar ('+esc(St.authErr)+')</span>';
  if (!St.online) return '<span class="pill warn">Conectando…</span>';
  if (PAGE==='host' && !St.perm) return '<span class="pill warn">Sin permiso de presentador</span>';
  return '<span class="pill ok">Conectado</span>';
}
var app = document.getElementById('app');
function paint(html){
  var a = document.activeElement, id = a && a.id, val = a && a.value, ss = a && a.selectionStart;
  app.innerHTML = html;
  if (id){ var n=document.getElementById(id); if(n){ n.focus(); if(val!=null && n.value!==val){ n.value=val; } try{ if(ss!=null) n.setSelectionRange(ss,ss);}catch(e){} } }
  bumpTeam = -1;
}

/* ---------- PRESENTADOR ---------- */
var H = {tab:'concurso', chk:'', confirm:''};
function hostStage(){
  var r = ROUNDS[St.game.cur];
  if (!r) return '<section class="panel"><p class="title">¡Fin del concurso!</p><p class="how">La pantalla grande no dice quién ha ganado. Cuando quieras, anúncialo tú y pulsa el equipo ganador para que salga en grande.</p><div class="ctrl">'+St.names.map(function(n,i){ return '<button data-win="'+i+'" class="'+(St.game.winner===i?'on':'')+'" style="border-color:'+COLORS[i]+'">Gana '+esc(n)+'</button>'; }).join('')+'</div>'+(St.game.winner>=0?'<div class="ctrl"><button class="ghost" data-win="-1">Ocultar ganador</button></div>':'')+'<div class="ctrl"><button class="ghost" data-act="prev">← Volver a la última prueba</button><button class="on big" data-act="gobingo">Ir al bingo →</button></div></section>';
  var h = '<section class="panel">'+kicker(r)+'<p class="title">'+esc(r.title)+'</p><p class="how">'+esc(r.how)+'</p>'+
    (r.note?'<p class="note"><b>Para ti:</b> '+esc(r.note)+'</p>':'')+stepsHtml(r.steps)+itemsHtml(r,true);
  h += '<div class="ctrl"><button data-timer="15">15 s</button><button data-timer="30">30 s</button><button data-timer="60">60 s</button></div>'+
    '<div class="ctrl"><button class="ghost" data-act="prev"'+(St.game.cur===0?' disabled':'')+'>← Anterior</button><button class="on big" data-act="next">'+(St.game.cur===ROUNDS.length-1?'Terminar concurso':'Siguiente prueba →')+'</button></div></section>';
  return h;
}
function hostBingo(){
  var B=St.game.bingo, last=B.called[B.called.length-1], left=POOL.length-B.called.length;
  if (!St.game.bingoOn) return '<section class="panel"><div class="kicker"><span class="chip">Después del concurso</span></div><p class="title">Bingo musical</p><p class="how">'+esc(BINGO.how)+'</p><p class="note"><b>Para ti:</b> '+esc(BINGO.note)+'</p><p class="help">Al empezar, la pantalla grande y todos los móviles pasan al bingo. El marcador del concurso se guarda.</p><div class="ctrl"><button class="on big" data-act="bingoon">Empezar el bingo en todas las pantallas</button></div></section>';
  var h = '<section class="panel"><div class="kicker"><span class="chip">Bingo musical</span><span>Partida '+B.round+'</span><span>'+B.called.length+' de '+POOL.length+' sonadas</span></div><p class="note"><b>Para ti:</b> '+esc(BINGO.note)+'</p>';
  h += (last!=null) ? '<p class="help">Pídele al técnico:</p><p class="big-song">'+esc(POOL[last][0])+'</p><p class="help">'+esc(POOL[last][1])+'</p>' : '<p class="help">Pulsa «Sacar canción» y pídesela al técnico.</p>';
  h += '<div class="ctrl"><button class="on big" data-act="draw"'+(left?'':' disabled')+'>Sacar canción</button><button class="ghost" data-act="undo"'+(B.called.length?'':' disabled')+'>Deshacer la última</button></div>';
  h += '<h2>Comprobar un cartón</h2><div class="ctrl"><label style="flex:2 1 160px">Código del cartón<input id="chk" autocomplete="off" autocapitalize="characters" maxlength="6" value="'+esc(H.chk)+'"></label><button data-act="check" style="align-self:flex-end">Comprobar</button></div>';
  if (H.chk){
    var card=cardFor(H.chk,B.round), sc=score(card,function(i){return B.called.indexOf(i)>=0;});
    h += '<p class="verdict '+(sc.lines?'yes':'no')+'">'+(sc.full?'¡Bingo válido!':(sc.lines?'¡Línea válida!':'Todavía no tiene línea'))+'</p>'+
      '<div class="card check">'+card.map(function(i){ return '<div class="cell'+(B.called.indexOf(i)>=0?' ok':'')+'">'+esc(POOL[i][0])+'<small>'+esc(POOL[i][1])+'</small></div>'; }).join('')+'</div>';
  }
  if (B.called.length) h += '<p class="help">Ya han sonado:</p><ul class="called">'+B.called.slice().reverse().map(function(i){return '<li>'+esc(POOL[i][0])+'</li>';}).join('')+'</ul>';
  h += (H.confirm==='newgame') ? '<div class="ctrl"><button class="on" data-act="newgame">Sí, empezar partida '+(B.round+1)+'</button><button class="ghost" data-act="cancel">Cancelar</button></div>'
                               : '<div class="ctrl"><button class="ghost" data-act="ask-newgame">Nueva partida (cartones nuevos en todos los móviles)</button></div>';
  h += '<div class="ctrl"><button class="ghost" data-act="bingooff">Terminar el bingo y volver al marcador</button></div>';
  return h+'</section>';
}
function hostList(){
  return '<h2>Pruebas</h2><section class="list">'+ROUNDS.map(function(r,i){
    return '<div class="li'+(i===St.game.cur?' cur':'')+(i<St.game.cur?' done':'')+'"><span class="n">'+(i+1)+'</span><span class="t">'+esc(r.title)+'<small>'+(r.fav?'★ ':'')+esc(r.items.map(function(x){return x[0];}).join(' · '))+'</small></span><button class="ghost" data-go="'+i+'">Ir</button></div>';
  }).join('')+'</section>';
}
function hostBuzz(){
  if (St.mode!=='firebase') return '';
  var g=St.game, rank=buzzRank();
  var h='<section class="panel buzzpanel"><div class="kicker"><span class="chip'+(g.buzzOpen?' live':'')+'">Pulsador '+(g.buzzOpen?'abierto':'cerrado')+'</span><span>Úsalo en «¿Qué canción es?» o cuando quieras</span></div>';
  if (rank.length){
    h += '<ol class="rank">'+rank.map(function(b,i){ var d = i? ' <small>+'+((b.at-rank[0].at)/1000).toFixed(2)+' s</small>' : ' <small>¡el más rápido!</small>';
      return '<li style="--tc:'+COLORS[b.t]+'"><b>'+esc(St.names[b.t])+'</b>'+d+(i===0?'<button data-add="'+b.t+'" data-p="1">+1 a '+esc(St.names[b.t])+'</button>':'')+'</li>'; }).join('')+'</ol>';
  } else if (g.buzzOpen) h += '<p class="help">Esperando a que alguien pulse…</p>';
  h += '<div class="ctrl"><button class="on big" data-act="buzzopen">'+(rank.length||g.buzzOpen?'Nueva ronda de pulsador':'Abrir pulsador')+'</button>'+(g.buzzOpen?'<button class="ghost" data-act="buzzclose">Cerrar pulsador</button>':'')+'</div></section>';
  return h;
}
function hostSetup(){
  var rules = JSON.stringify({rules:{'.read':true,
    game:{'.write':"auth != null && auth.uid === '"+(St.uid||'TU_CODIGO')+"'"},
    names:{'$t':{'.write':"auth != null && (auth.uid === '"+(St.uid||'TU_CODIGO')+"' || root.child('game/locked').val() !== true)",'.validate':'newData.isString() && newData.val().length > 0 && newData.val().length <= 24'}},
    buzz:{'.write':"auth != null && auth.uid === '"+(St.uid||'TU_CODIGO')+"'",
      '$uid':{'.write':"auth != null && auth.uid === $uid && !data.exists() && root.child('game/buzzOpen').val() === true",
        '.validate':"newData.hasChildren(['t','at']) && newData.child('t').isNumber() && newData.child('t').val() >= 0 && newData.child('t').val() <= 3 && newData.child('at').val() === now"}}}}, null, 2);
  var h = '<section class="panel"><h2>Nombres de los equipos</h2><p class="help">Cada invitado elige en su móvil el accesorio que le ha tocado. Aquí puedes cambiar los nombres si hace falta.</p>'+
    St.names.map(function(n,i){ return '<label style="--tc:'+COLORS[i]+'">Equipo '+(i+1)+'<input id="nm-'+i+'" data-name="'+i+'" maxlength="24" value="'+esc(n)+'"></label>'; }).join('')+'</section>';
  h += '<section class="panel"><h2>Invitados</h2><div class="ctrl" style="align-items:center"><img class="qr" alt="QR de la página de los móviles" src="'+QR_SRC+'"><div style="flex:2 1 220px"><p class="help">Que escaneen el QR o abran:</p><p><b>'+esc(JOIN_URL.replace('https://',''))+'</b></p><p class="help">Para el monitor grande abre la pantalla en otra ventana, arrástrala a ese monitor y pulsa F11.</p></div></div><a class="btn" href="pantalla.html" target="_blank" rel="noopener">Abrir pantalla grande</a></section>';
  h += '<section class="panel"><h2>Reiniciar</h2><p class="help">Pone los marcadores a cero, vuelve a la prueba 1, devuelve los nombres Gafas, Collar, Corbatas y Pulseras y prepara cartones de bingo nuevos. Úsalo después del ensayo.</p>'+
    (H.confirm==='reset' ? '<div class="ctrl"><button class="on" data-act="reset">Sí, poner todo a cero</button><button class="ghost" data-act="cancel">Cancelar</button></div>' : '<div class="ctrl"><button data-act="ask-reset">Poner todo a cero</button></div>')+'</section>';
  h += '<section class="panel"><h2>Conexión</h2>'+statusPill()+
    (St.mode==='firebase' ? '<p class="help">Tu código de presentador (copia las reglas de abajo en Firebase → Realtime Database → Reglas → Publicar):</p><p><b>'+esc(St.uid||'…')+'</b></p><pre class="rules" id="rules">'+esc(rules)+'</pre><div class="ctrl"><button data-act="copyrules">Copiar reglas</button></div>'
                          : '<p class="help">Sin Firebase, esta página y la pantalla grande se sincronizan solo en este ordenador. Los móviles tendrán su cartón de bingo, pero no verán el marcador.</p>')+'</section>';
  return h;
}
function renderHost(){
  var h = '<div class="wrap"><header><div><h1>Presentador · <em>Los 40 de María Teresa</em></h1></div>'+statusPill()+'</header>'+
    '<nav class="tabs"><button data-tab="concurso" class="'+(H.tab==='concurso'?'on':'')+'">Concurso</button><button data-tab="bingo" class="'+(H.tab==='bingo'?'on':'')+'">Bingo'+(St.game.bingoOn?' ●':'')+'</button><button data-tab="ajustes" class="'+(H.tab==='ajustes'?'on':'')+'">Equipos y ajustes</button><a class="btn" href="pantalla.html" target="_blank" rel="noopener">Pantalla grande ↗</a></nav>';
  h += (H.tab==='concurso') ? (St.game.bingoOn?'<p class="note"><b>Ojo:</b> el bingo está en marcha en las pantallas. Termínalo en la pestaña Bingo para volver a mostrar el marcador.</p>':'') + scoresHtml({host:true}) + hostBuzz() + hostStage() + hostList() : (H.tab==='bingo' ? hostBingo() : hostSetup());
  paint(h+'</div>'+timerHtml());
}
var actx=null;
function beep(f,d){ try{ actx=actx||new (window.AudioContext||window.webkitAudioContext)(); var o=actx.createOscillator(),g=actx.createGain(); o.frequency.value=f; o.connect(g); g.connect(actx.destination); g.gain.setValueAtTime(.2,actx.currentTime); g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+d); o.start(); o.stop(actx.currentTime+d);}catch(e){} }
function hostClick(b){
  var d=b.dataset;
  if (d.tab){ H.tab=d.tab; H.confirm=''; render(); return; }
  if (d.add!=null){ var i=+d.add; bumpTeam=i; upd(function(g){ g.scores[i]=Math.max(0,g.scores[i]+(+d.p)); }); return; }
  if (d.rev!=null){ var k=St.game.cur+'-'+d.rev; upd(function(g){ if(g.rev[k]) delete g.rev[k]; else g.rev[k]=true; }); return; }
  if (d.go!=null){ St.buzzClear(); upd(function(g){ g.cur=+d.go; g.timerEnd=0; g.buzzOpen=false; }); window.scrollTo(0,0); return; }
  if (d.win!=null){ upd(function(g){ g.winner=+d.win; }); return; }
  if (d.timer){ beep(880,.1); upd(function(g){ g.timerEnd=Date.now()+(+d.timer)*1000; }); return; }
  switch(d.act){
    case 'next': St.buzzClear(); upd(function(g){ g.cur=Math.min(ROUNDS.length,g.cur+1); g.timerEnd=0; g.buzzOpen=false; }); window.scrollTo(0,0); break;
    case 'prev': St.buzzClear(); upd(function(g){ g.cur=Math.max(0,g.cur-1); g.timerEnd=0; g.buzzOpen=false; }); break;
    case 'stoptimer': upd(function(g){ g.timerEnd=0; }); break;
    case 'draw': upd(function(g){ var free=POOL.map(function(_,i){return i;}).filter(function(i){return g.bingo.called.indexOf(i)<0;}); if(free.length) g.bingo.called.push(free[Math.floor(Math.random()*free.length)]); }); break;
    case 'undo': upd(function(g){ g.bingo.called.pop(); }); break;
    case 'check': var c=document.getElementById('chk'); H.chk=(c?c.value:'').trim().toUpperCase(); render(); break;
    case 'ask-newgame': H.confirm='newgame'; render(); break;
    case 'ask-reset': H.confirm='reset'; render(); break;
    case 'cancel': H.confirm=''; render(); break;
    case 'newgame': H.confirm=''; H.chk=''; upd(function(g){ g.bingo.round++; g.bingo.called=[]; }); break;
    case 'reset': H.confirm=''; H.chk=''; H.tab='concurso'; upd(function(g){ var r=(g.bingo&&g.bingo.round||1)+1; Object.assign(g, defGame()); g.bingo.round=r; }); DEFAULT_NAMES.forEach(function(n,i){ St.setName(i,n); }); break;
    case 'gobingo': H.tab='bingo'; render(); window.scrollTo(0,0); break;
    case 'bingoon': upd(function(g){ g.bingoOn=true; g.timerEnd=0; g.buzzOpen=false; }); break;
    case 'buzzopen': St.buzzClear().then(function(){ upd(function(g){ g.buzzOpen=true; g.buzzId=(g.buzzId||0)+1; }); }); break;
    case 'buzzclose': upd(function(g){ g.buzzOpen=false; }); break;
    case 'bingooff': upd(function(g){ g.bingoOn=false; }); H.tab='concurso'; break;
    case 'copyrules': var t=document.getElementById('rules').textContent;
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function(){ b.textContent='Copiadas'; }, function(){ var r=document.createRange(); r.selectNodeContents(document.getElementById('rules')); var s=getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent='Seleccionadas: pulsa Ctrl+C'; });
      break;
  }
}
function hostChange(el){
  if (el.dataset.name!=null){ var i=+el.dataset.name, v=el.value.trim().slice(0,24)||DEFAULT_NAMES[i]; St.setName(i,v); }
  if (el.id==='chk'){ H.chk=el.value.trim().toUpperCase(); render(); }
}

/* ---------- PANTALLA GRANDE ---------- */
function screenBuzz(){
  var rank=buzzRank();
  if (rank.length) return '<p class="buzzwin" style="--tc:'+COLORS[rank[0].t]+'">¡'+esc(St.names[rank[0].t])+' ha pulsado primero!</p>';
  if (St.game.buzzOpen) return '<p class="buzzwin open">¡Pulsador abierto! Pulsad en el móvil</p>';
  return '';
}
function renderScreen(){
  var r = ROUNDS[St.game.cur], h = '<div class="screen"><header><h1>Furor · <em>Los 40 de María Teresa</em></h1>'+(St.mode==='firebase'&&St.online?'':statusPill())+'</header>'+scoresHtml({})+'<section class="stage">';
  if (St.game.bingoOn){
    h += '<div><div class="kicker"><span class="chip">Después del concurso</span></div><p class="title">Bingo musical · Partida '+St.game.bingo.round+'</p>'+stepsHtml(BINGO.steps)+'<p class="bigcount"><span class="bignum">'+St.game.bingo.called.length+'</span> canciones han sonado</p></div>';
  } else if (!r){
    var W=St.game.winner;
    h += W>=0 ? '<div><p class="kicker"><span class="chip">Fin del concurso</span></p><p class="title winner" style="color:'+COLORS[W]+'">¡Gana '+esc(St.names[W])+'!</p><p class="how">¡Enhorabuena! Y ahora… bingo musical.</p></div>'
              : '<div><p class="kicker"><span class="chip">Fin del concurso</span></p><p class="title">¿Quién ha ganado?</p><p class="how">Atentos: el presentador va a anunciar al equipo ganador…</p></div>';
  } else {
    h += '<div>'+screenBuzz()+kicker(r)+'<p class="title">'+esc(r.title)+'</p>'+stepsHtml(r.steps)+itemsHtml(r,false)+'</div>';
  }
  h += '<div class="join"><img class="qr" alt="QR para unirse" src="'+QR_SRC+'"><span>Escanea y elige el accesorio que te ha tocado</span><b>'+esc(JOIN_URL.replace('https://','').replace(/\/$/,''))+'</b></div></section></div>';
  paint(h+timerHtml());
}

/* ---------- MÓVIL DEL INVITADO ---------- */
var me = Object.assign({team:-1, code:'', marks:{}, round:1, view:''}, lsGet('furor40-me')||{});
if (!me.code){ var CH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; for (var k=0;k<4;k++) me.code+=CH[Math.floor(Math.random()*CH.length)]; }
function saveMe(){ lsSet('furor40-me', me); }
saveMe();
var G = {editing:false, seenCur:null, view:''};
function live(){ return St.mode==='firebase'; }
function guestRound(){ return live() ? St.game.bingo.round : me.round; }
function guestBingo(){
  var R=guestRound(), card=cardFor(me.code,R), mk=me.marks[R]||[];
  var sc=score(card,function(i){return mk.indexOf(i)>=0;});
  var msg = sc.full ? '¡Cartón completo! Grita «¡BINGO!»' : (sc.lines ? '¡Tienes línea! Grita «¡LÍNEA!»' : '');
  var h = '<section class="panel"><div class="kicker"><span class="chip">Bingo musical</span><span>Partida '+R+'</span></div>'+
    '<div class="ctrl" style="align-items:center"><span class="help" style="flex:0 1 auto">Tu cartón:</span><span class="code" style="flex:0 1 auto">'+esc(me.code)+'</span></div>';
  if (!live()){
    h += '<div class="ctrl">'; for (var p=1;p<=5;p++) h += '<button data-round="'+p+'" class="'+(p===R?'on':'')+'" style="flex:1 1 44px">'+p+'</button>'; h += '</div><p class="help">Toca la partida que anuncie el presentador.</p>';
  }
  h += (msg?'<p class="verdict yes" role="status">'+msg+'</p>':'')+
    '<div class="card">'+card.map(function(i){ var on=mk.indexOf(i)>=0; return '<button class="cell'+(on?' mk':'')+'" data-m="'+i+'" aria-pressed="'+on+'">'+esc(POOL[i][0])+'<small>'+esc(POOL[i][1])+'</small></button>'; }).join('')+'</div>'+
    '<p class="help">Cuando suene una canción de tu cartón, tócala. Si completas una fila o columna, grita «¡Línea!»; si completas todo, «¡Bingo!». Enseña tu código al presentador para que lo compruebe.</p>'+
    (live()?'<p class="help">Han sonado '+St.game.bingo.called.length+' canciones.</p>':'')+'</section>';
  return h;
}
function guestBuzz(){
  if (!live()) return '';
  var g=St.game, rank=buzzRank(), mine=St.buzz.filter(function(b){ return b.uid===St.uid; })[0];
  if (!g.buzzOpen && !rank.length) return '';
  var h='<section class="panel">';
  if (mine){
    var pos = rank.map(function(b){return b.t;}).indexOf(me.team);
    h += '<p class="title" style="color:'+COLORS[me.team]+'">'+(rank[0] && rank[0].t===me.team ? '¡Tu equipo ha sido el más rápido!' : (pos>=0 ? 'Tu equipo ha llegado '+(pos+1)+'º' : '¡Pulsado!'))+'</p>';
  } else if (rank.length && rank.some(function(b){return b.t===me.team;})){
    h += '<p class="title">Tu equipo ya ha pulsado</p>';
  } else if (g.buzzOpen){
    h += '<button class="buzz" data-act="buzz" style="--tc:'+COLORS[me.team]+'">¡PULSA!</button>';
  }
  if (rank.length) h += '<p class="help">Primero: <b>'+esc(St.names[rank[0].t])+'</b></p>';
  return h+'</section>';
}
function guestContest(){
  var r=ROUNDS[St.game.cur];
  var W=St.game.winner;
  var stage = !r ? '<section class="panel"><p class="title">'+(W>=0?'¡Gana '+esc(St.names[W])+'!':'¡Fin del concurso!')+'</p><p class="how">'+(W>=0?'¡Enhorabuena! Ahora, bingo musical.':'El presentador va a anunciar al equipo ganador…')+'</p></section>'
    : '<section class="panel">'+kicker(r)+'<p class="title">'+esc(r.title)+'</p>'+stepsHtml(r.steps)+itemsHtml(r,false)+'</section>';
  return guestBuzz() + scoresHtml({mine:me.team}) + stage;
}
function renderGuest(){
  var h = '<div class="wrap">';
  if (me.team<0){
    h += '<h1>Furor · <em>Los 40 de María Teresa</em></h1><h2>¿Qué accesorio te ha tocado?</h2><p class="help">Ese es tu equipo. Podrás cambiarlo luego si te equivocas.</p>'+
      '<div class="pick">'+St.names.map(function(n,i){ return '<button data-team="'+i+'" style="--tc:'+COLORS[i]+'">'+esc(n)+'</button>'; }).join('')+'</div>';
    paint(h+'</div>'); return;
  }
  h += '<section class="band" style="--tc:'+COLORS[me.team]+'"><span class="lab">Tu equipo</span>';
  if (G.editing){
    h += '<label style="color:var(--ink)">Nombre del equipo<input id="tname" maxlength="24" value="'+esc(St.names[me.team])+'"></label><div class="ctrl"><button data-act="savename">Guardar nombre</button><button data-act="noname">Cancelar</button></div>';
  } else {
    h += '<span class="nm">'+esc(St.names[me.team])+'</span><div class="ctrl">'+'<button data-act="switch">Cambiar de equipo</button></div>';
  }
  h += '</section>';
  if (!live()) h += '<p class="help">El marcador está en la pantalla grande.</p>';
  else if (!St.online) h += '<p class="pill warn">Conectando… revisa tus datos móviles</p>';
  var isBingo = !!St.game.bingoOn;
  if (isBingo!==G.seenCur){ G.seenCur=isBingo; G.view = isBingo ? 'bingo' : 'concurso'; }
  var view = live() ? G.view : 'bingo';
  if (live() && isBingo) h += '<nav class="tabs"><button data-view="concurso" class="'+(view==='concurso'?'on':'')+'">Marcador</button><button data-view="bingo" class="'+(view==='bingo'?'on':'')+'">Mi cartón de bingo</button></nav>';
  h += (view==='bingo') ? guestBingo() : guestContest();
  paint(h+'</div>');
}
function guestClick(b){
  var d=b.dataset;
  if (d.team!=null){ me.team=+d.team; saveMe(); render(); window.scrollTo(0,0); return; }
  if (d.view){ G.view=d.view; render(); return; }
  if (d.round){ me.round=+d.round; saveMe(); render(); return; }
  if (d.m!=null){ var R=guestRound(), mk=me.marks[R]||(me.marks[R]=[]), x=+d.m, at=mk.indexOf(x); if(at>=0) mk.splice(at,1); else mk.push(x); saveMe(); render(); return; }
  switch(d.act){
    case 'buzz': b.disabled=true; b.textContent='¡Enviado!'; if (navigator.vibrate) try{ navigator.vibrate(80); }catch(e){}
      St.buzzPress(me.team).catch(function(){ alertMsg('No ha llegado: el pulsador ya estaba cerrado.'); render(); }); break;
    case 'switch': me.team=-1; G.editing=false; saveMe(); render(); break;
    case 'editname': G.editing=true; render(); var t=document.getElementById('tname'); if(t) t.focus(); break;
    case 'noname': G.editing=false; render(); break;
    case 'savename': var v=(document.getElementById('tname').value||'').trim().slice(0,24); G.editing=false;
      if (v) St.setName(me.team, v).catch(function(){ alertMsg('No se pudo guardar: los nombres ya están bloqueados.'); });
      render(); break;
  }
}
function alertMsg(t){ var p=document.createElement('p'); p.className='pill warn'; p.textContent=t; p.setAttribute('role','status'); app.firstChild.insertBefore(p, app.firstChild.firstChild); setTimeout(function(){ p.remove(); }, 4000); }

/* ---------- arranque ---------- */
function render(){ if (PAGE==='host') renderHost(); else if (PAGE==='screen') renderScreen(); else renderGuest(); }
subs.push(render);
app.addEventListener('click', function(ev){ var b=ev.target.closest('button'); if(!b||b.disabled) return; if(PAGE==='host') hostClick(b); else if(PAGE==='guest') guestClick(b); });
app.addEventListener('change', function(ev){ if(PAGE==='host') hostChange(ev.target); });
app.addEventListener('keydown', function(ev){ if(ev.key==='Enter' && ev.target.id==='tname'){ var s=app.querySelector('[data-act="savename"]'); if(s) s.click(); } if(ev.key==='Enter' && ev.target.id==='chk'){ hostChange(ev.target); } });
var lastSec=null;
setInterval(function(){
  if (!St.game.timerEnd || PAGE==='guest') return;
  var left=Math.ceil((St.game.timerEnd-Date.now())/1000);
  if (left===lastSec) return; lastSec=left;
  if (PAGE==='host'){ if(left<=3&&left>0) beep(660,.15); if(left===0) beep(330,.8); }
  if (left >= -5) render();
}, 200);
render();
start();
})();
