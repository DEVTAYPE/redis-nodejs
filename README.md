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
