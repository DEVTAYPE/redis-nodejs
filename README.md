## OPCIONES SET:

- NX -> solo crea si no hay clave
- XX -> solo si ya existe
- EX -> expiración en segundos
- PX -> expiración en milisegundos
- GET -> obtiene el valor anterior y sobreescribe

## HASHES

- Crear uno nuevo -> HSET user_1 name "juan" lastname "taype" fullname "juan taype"
- Leer campo de un usuario -> HGET user_1 name
- Leer todos los campos -> HGETALL user_1
- eliminar campo -> HDEL user_1 fullname
- verificar si existe campo -> HEXISTS user_1 name
- Contar cuantos campos tiene -> HLEN user_1
- Incrementar valor de un campo -> HINCRYBY user_1 age 3
- Incremento float de un campo -> HINCRBYFLOAT user_1 balance 10.75

## LISTAS

- agregar un elemento al final -> RPUSH lista "elemento1"
- agregar un elemento al inicio -> LPUSH lista "elemento2"
- consultar elemento por indice -> LINDEX lista 0
- obtener elementos por rango -> LRANGE lista 0 -1
- actualizar un elemento de una lista -> LSET lista 0 "elementocambiado"
- eliminar elementos de una lista desde el inicio -> LPOP lista
- eliminar elemento de una lista desde el final -> RPOP lista

## SETS

- Agregar elementos -> SADD categorias "categoria 1" "categoria 2"
- Leer elementos de un seet -> SMEMBERS ctegorias
- verificar si existe un elemento SISMEMBER categorias "categoria 1"
- intersecciones entre sets -> SINTER categorias en_venta
- uniones entre sets -> SUNION categorias en_venta
- diferenciaentre sets -> SDIFF categorias en_venta
- eliminar elementos en sets -> SEM categorias "categoria 1"
- eliminar un elemento aleatoria de un sets -> SPOP categorias

## SORTED SETS

- Agregar elementos a un s-set -> ZADD leaderboard 100 "Alice" 200 "maria" 300 "Lucios"
- obtener elemtno de un s-set -> ZRANGE leaderboard 0 -1
- obtener elemento de un s-set con orde ascendente -> ZRANGE leaderboard 0 -1 WITHSCORES
- obtener elemento de un s-set con orde descendente -> ZREVRANGE leaderboard 0 -1 WITHSCORES
- incrementar puntaje de un s-set -> SINCRBY leaderboard lucio
- eliminar mienbro de un s-set => ZREM leaderboard "Alice"

## PUBLISHER REDIS

- Suscriberse a un canal -> SUBSCRIBE noticias
- publicar una noticiar -> PUBLISH noticias "Noticia 1"
- desuscribirse de un canal -> UNSUBSCRIBE noticias -> ctrl + C
- suscriberse a varios canales -> PSUBSCRIBE noticias\* (patron)
- desuscriberse de varios canales -> PUNSUBSCRIBE noticias\* (patron)
