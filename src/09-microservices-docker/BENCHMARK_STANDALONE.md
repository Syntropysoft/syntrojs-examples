# 🎯 Benchmark Standalone - Bun vs Node.js (Sin Ruido)

## 🎯 Objetivo

Comparar **directamente** el rendimiento de Bun vs Node.js **SIN** cuellos de botella:
- ❌ Sin NATS (broker)
- ❌ Sin database (todo en memoria)
- ❌ Sin microservicios
- ✅ Solo HTTP directo
- ✅ Test limpio de runtime

## 🚀 Cómo Ejecutar

### ⚡ Opción 1: Test Minimalista (RECOMENDADO - Latencia pura)

**Latencia mínima sin frameworks, sin overhead, solo HTTP puro**

```bash
# Terminal 1: Levantar con Bun
npm run benchmark:minimal:bun

# Terminal 2: Ejecutar Artillery
npm run benchmark:minimal:run

# Renombrar resultados
mv results-minimal.txt results-minimal-bun.txt

# Terminal 1: Ctrl+C, luego levantar con Node.js
npm run benchmark:minimal:node

# Terminal 2: Ejecutar Artillery
npm run benchmark:minimal:run

# Renombrar resultados
mv results-minimal.txt results-minimal-node.txt

# Comparar
diff results-minimal-bun.txt results-minimal-node.txt
```

**Ventajas:**
- ✅ Sin SintroJS, sin frameworks, sin overhead
- ✅ Latencia mínima pura
- ✅ Carga agresiva (hasta 1500 req/s)
- ✅ Endpoints simples: `/ping` y `/users`

---

### 📦 Opción 2: Con SintroJS (Test con framework)

**Latencia con SintroJS para ver overhead del framework**

```bash
# Terminal 1: Levantar con Bun
npm run benchmark:syntrojs:bun

# Terminal 2: Ejecutar Artillery
npm run benchmark:syntrojs:run

# Renombrar resultados
mv results-syntrojs.txt results-syntrojs-bun.txt

# Terminal 1: Ctrl+C, luego levantar con Node.js
npm run benchmark:syntrojs:node

# Terminal 2: Ejecutar Artillery
npm run benchmark:syntrojs:run

# Renombrar resultados
mv results-syntrojs.txt results-syntrojs-node.txt
```

**Mide:**
- ✅ Latencia con SintroJS (ambos runtimes)
- ✅ Overhead del framework
- ✅ Routing con parámetros
- ✅ Comparación Bun vs Node.js con SintroJS

---

## 📊 Comparación de Resultados

### Test 1: HTTP Puro (Minimal)
```bash
results-minimal-bun.txt    # Bun sin framework
results-minimal-node.txt   # Node sin framework
```

### Test 2: Con SintroJS (Bun y Node.js funcionando ✅)
```bash
results-syntrojs-bun.txt   # Bun con framework
results-syntrojs-node.txt  # Node con framework
```

### ¿Qué comparar?

**1. Latencia mínima (runtime):**
- `results-minimal-bun.txt` vs `results-minimal-node.txt`
- Mide: Diferencia pura entre Bun y Node.js

**2. Overhead del framework:**
- `results-minimal-bun.txt` vs `results-syntrojs-bun.txt`
- Mide: Cuánto cuesta SintroJS en Bun

**3. Framework en cada runtime:**
- `results-syntrojs-bun.txt` vs `results-syntrojs-node.txt`
- Mide: Diferencia entre runtimes con SintroJS

---

## 🎯 Resultados Esperados

### Latencia Mínima (HTTP Puro)
- **Bun**: 0.1-0.5ms
- **Node.js**: 0.5-2ms
- **Diferencia**: Bun 2-4x más rápido

### Con SintroJS (Bun y Node.js funcionando ✅)
- **Bun**: 1-3ms
- **Node.js**: 2-5ms
- **Overhead SintroJS**: +0.5-1ms

### Overhead del Framework
- SintroJS agrega ~1ms de latencia
- Bun sigue siendo más rápido que Node.js
- Diferencia se mantiene incluso con framework

---

## 📝 Notas Originales (standalone)

### Paso 1: Levantar el servicio con Bun

```bash
# Terminal 1
npm run benchmark:standalone:bun
```

**NOTA:** Si aparece un error de SintroJS con Bun, usa solo Node.js por ahora.

### Paso 2: Ejecutar Artillery

```bash
# Terminal 2
npm run benchmark:run
```

Los resultados se guardan automáticamente en `results-standalone.txt`.
Espera ~5 minutos mientras Artillery ejecuta las pruebas.

### Paso 3: Detener el servicio

```bash
# Terminal 1 - Presiona Ctrl+C
```

### Paso 4: Repetir con Node.js

```bash
# Terminal 1
npm run benchmark:standalone:node

# Terminal 2
npm run benchmark:run
```

**NOTA:** Los resultados se sobrescriben. Renombra `results-standalone.txt` antes de correr la siguiente prueba.

### Paso 5: Comparar resultados

```bash
# Ver resultados
cat results-standalone-bun.txt
cat results-standalone-node.txt
```

## 📊 Lo que medimos

### Operaciones CRUD
- ✅ GET `/users` - Listar todos los usuarios
- ✅ GET `/users/:id` - Obtener usuario por ID
- ✅ POST `/users` - Crear nuevo usuario
- ✅ PUT `/users/:id` - Actualizar usuario
- ✅ DELETE `/users/:id` - Eliminar usuario

### Fases de carga
1. **Warm up**: 30s @ 10 req/s
2. **Moderate load**: 60s @ 50 req/s
3. **High load**: 60s @ 100 req/s
4. **Sustained load**: 120s @ 150 req/s
5. **Peak load**: 60s @ 200 req/s
6. **Stress test**: 30s @ 300 req/s

## 📈 Qué esperar

### Ventajas esperadas de Bun:
- ⚡ Latencia más baja (HTTP parsing más rápido)
- ⚡ Throughput más alto (mayor capacidad de requests/sec)
- ⚡ P95/P99 más consistentes
- ⚡ Memoria más baja

### Ventajas esperadas de Node.js:
- ⚡ Puede ser más estable en casos extremos
- ⚡ Mejor garbage collection en picos de carga
- ⚡ Más maduro bajo estrés

## 🔍 Métricas clave a comparar

| Métrica | Qué mide | Importancia |
|---------|----------|-------------|
| **Mean latency** | Latencia promedio | Performance general |
| **P95 latency** | 95% de requests más rápidos | Consistencia |
| **P99 latency** | 99% de requests más rápidos | Casos extremos |
| **Max latency** | Peor caso | Estabilidad |
| **Requests/sec** | Throughput | Capacidad |
| **Error rate** | Errores | Confiabilidad |

## 🎯 Interpretación de Resultados

### Si Bun gana claramente:
✅ Bun es más rápido para Sintro`JS
✅ Sintro`JS se beneficia de las optimizaciones de Bun
✅ Fetch de Bun es superior
✅ Considerar usar Bun en producción

### Si Node.js gana claramente:
✅ Node.js se adapta mejor a Sintro`JS
✅ Node.js es más estable bajo carga
✅ Sintro`JS funciona mejor con Node.js
✅ Considerar usar Node.js en producción

### Si están emparejados:
✅ Sintro`JS se porta bien en ambos runtimes
✅ Elegir basado en preferencias personales
✅ Bun para desarrollo (startup más rápido)
✅ Node.js para producción (más maduro)

## 📝 Resultados Esperados

Basado en benchmarks de Sintro`JS:

### Bun (esperado)
- Mean: 1-3ms
- P95: 5-10ms
- P99: 10-20ms
- Throughput: 5K-10K req/s

### Node.js (esperado)
- Mean: 2-5ms
- P95: 8-15ms
- P99: 20-50ms
- Throughput: 3K-7K req/s

**Diferencia esperada**: Bun 20-50% más rápido en promedio

## 🚨 Troubleshooting

### El servicio no inicia
```bash
# Verificar que el puerto 3001 está libre
lsof -i :3001

# Si está ocupado, matar el proceso
kill -9 <PID>
```

### Artillery no se conecta
```bash
# Verificar que el servicio está corriendo
curl http://localhost:3001/users

# Debería devolver JSON
```

### Resultados muy parejos
- ✅ Esto puede ser normal si Sintro`JS es el cuello de botella
- ✅ Verificar que el servicio está corriendo en el runtime correcto
- ✅ Revisar que no hay otros procesos consumiendo recursos

## 🎯 Próximos Pasos

Después de obtener los resultados:

1. **Comparar** `results-standalone-bun.txt` vs `results-standalone-node.txt`
2. **Actualizar** `BENCHMARKS.md` con los nuevos resultados
3. **Crear visualizaciones** de las diferencias
4. **Documentar conclusiones** sobre qué runtime usar

## 📚 Archivos Relacionados

- `user-service-standalone.ts` - Servicio standalone
- `artillery-standalone.yml` - Configuración de Artillery
- `BENCHMARKS.md` - Resultados completos
- `FASTER_ALTERNATIVES.md` - Alternativas a NATS

---

**¡Vamos a ver quién gana!** 🏆
